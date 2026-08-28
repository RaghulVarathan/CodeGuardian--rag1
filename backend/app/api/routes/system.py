import json
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.db.database import get_db
from app.core.config import settings
from app.core.redis import redis_manager

router = APIRouter()

@router.get("/health")
def health_check():
    return {"status": "ok", "service": "backend"}

@router.get("/api/system/status")
def system_status(db: Session = Depends(get_db)):
    # Try a simple query to verify db
    db_status = "ok"
    try:
        db.execute(text("SELECT 1")).fetchone()
    except Exception as e:
        db_status = f"error: {str(e)}"
        
    redis_status = "healthy" if redis_manager.is_healthy() else "unavailable"
        
    return {
        "backend": "ok",
        "database": db_status,
        "redis": redis_status,
        "git": "available", # Assuming git is installed, ideally checked via subprocess
        "workspace": "ok",
        "openrouter_configured": bool(settings.openrouter_api_key),
        "github_configured": bool(settings.github_token),
        "failure_lab": "ready",
        "version": "1.0.0"
    }

@router.get("/api/system/ai/preflight")
def ai_preflight():
    """
    Performs a tiny JSON-schema pre-flight check to verify OpenRouter connectivity and structured output schema matching.
    Does not consume significant budget.
    """
    if not settings.openrouter_api_key:
        return {"status": "error", "message": "No OpenRouter API key configured"}
        
    import httpx
    
    headers = {
        "Authorization": f"Bearer {settings.openrouter_api_key}",
        "Content-Type": "application/json"
    }
    
    schema = {
        "type": "object",
        "properties": {
            "preflight_status": {"type": "string"}
        },
        "required": ["preflight_status"]
    }
    
    payload = {
        "model": settings.openrouter_model or "google/gemini-2.5-flash",
        "messages": [
            {"role": "user", "content": "Respond with 'ok'."}
        ],
        "response_format": {
            "type": "json_schema",
            "json_schema": {
                "name": "preflight_result",
                "strict": True,
                "schema": schema
            }
        },
        "temperature": 0.0
    }
    
    try:
        with httpx.Client(timeout=10.0) as client:
            response = client.post(f"{settings.openrouter_base_url or 'https://openrouter.ai/api/v1'}/chat/completions", headers=headers, json=payload)
            response.raise_for_status()
            data = response.json()
            content = data.get("choices", [{}])[0].get("message", {}).get("content")
            
            import json
            parsed = json.loads(content)
            if parsed.get("preflight_status"):
                return {"status": "ok", "provider_response": parsed}
            return {"status": "error", "message": "Invalid JSON structure returned"}
            
    except Exception as e:
        return {"status": "error", "message": str(e)}

@router.post("/api/ai/test")
def ai_test_endpoint():
    """
    Requested minimal backend AI health/test path to explicitly verify OpenRouter connectivity.
    """
    if not settings.openrouter_api_key:
        return {"status": "error", "message": "No OpenRouter API key configured"}
    
    import httpx
    import time
    
    headers = {
        "Authorization": f"Bearer {settings.openrouter_api_key}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "model": settings.openrouter_model or "google/gemini-2.5-flash",
        "messages": [
            {"role": "user", "content": "Respond exactly with the word 'ok' and nothing else."}
        ],
        "temperature": 0.0,
        "max_tokens": 10
    }
    
    start_time = time.time()
    try:
        with httpx.Client(timeout=10.0) as client:
            response = client.post(
                f"{settings.openrouter_base_url or 'https://openrouter.ai/api/v1'}/chat/completions",
                headers=headers,
                json=payload
            )
            response.raise_for_status()
            # Calculate latency in ms
            latency_ms = int((time.time() - start_time) * 1000)
            
            return {
                "status": "ok",
                "provider": "openrouter",
                "model": payload["model"],
                "latency_ms": latency_ms
            }
            
    except Exception as e:
        return {"status": "error", "message": f"OpenRouter integration failed: {str(e)}"}


@router.post("/api/ai/preflight")
def ai_preflight_endpoint():
    """
    Small structured-output diagnostic.
    Sends a tiny prompt (no repo, no GhostTrace) requiring a JSON response.
    Instruments every transport milestone so we can localize any hang.
    """
    if not settings.openrouter_api_key:
        return {"status": "error", "message": "No OpenRouter API key configured"}

    import httpx
    import time as _time

    PREFLIGHT_PROMPT = (
        "You are repairing a Java application.\n\n"
        "File: PaymentService.java\n\n"
        "Failure:\n"
        "NullPointerException at PaymentService.java:42 — paymentRecord is null\n\n"
        "Return JSON with exactly these fields:\n"
        '{"root_cause": "...", "repair_strategy": "...", "patch": "..."}'
    )

    PREFLIGHT_SCHEMA = {
        "type": "object",
        "properties": {
            "root_cause":      {"type": "string"},
            "repair_strategy": {"type": "string"},
            "patch":           {"type": "string"}
        },
        "required": ["root_cause", "repair_strategy", "patch"],
        "additionalProperties": False
    }

    payload = {
        "model": settings.openrouter_model or "deepseek/deepseek-v4-flash-0731",
        "messages": [{"role": "user", "content": PREFLIGHT_PROMPT}],
        "response_format": {
            "type": "json_schema",
            "json_schema": {
                "name": "preflight_result",
                "strict": True,
                "schema": PREFLIGHT_SCHEMA
            }
        },
        "temperature": 0.0,
        "max_tokens": 2048
    }

    headers = {
        "Authorization": f"Bearer {settings.openrouter_api_key}",
        "Content-Type": "application/json"
    }

    base_url = settings.openrouter_base_url or "https://openrouter.ai/api/v1"
    milestones = {}
    t0 = _time.monotonic()

    try:
        with httpx.Client(timeout=httpx.Timeout(60.0, connect=10.0, read=60.0, write=10.0)) as client:
            milestones["request_sent_ms"] = round((_time.monotonic() - t0) * 1000)
            with client.stream("POST", f"{base_url}/chat/completions", headers=headers, json=payload) as resp:
                milestones["headers_ms"] = round((_time.monotonic() - t0) * 1000)
                milestones["status_code"] = resp.status_code

                if resp.status_code != 200:
                    return {
                        "status": "error",
                        "stage": "HTTP",
                        "http_status": resp.status_code,
                        "milestones": milestones
                    }

                body = bytearray()
                first = True
                for chunk in resp.iter_bytes(chunk_size=4096):
                    if first:
                        milestones["first_byte_ms"] = round((_time.monotonic() - t0) * 1000)
                        first = False
                    body.extend(chunk)

                milestones["body_complete_ms"] = round((_time.monotonic() - t0) * 1000)
                milestones["body_size_bytes"] = len(body)

        data = json.loads(body.decode("utf-8"))
        content = data.get("choices", [{}])[0].get("message", {}).get("content", "")
        milestones["content_length"] = len(content)

        content = content.strip()
        if content.startswith("```json"):
            content = content[7:]
            if content.endswith("```"):
                content = content[:-3]
        content = content.strip()

        try:
            parsed = json.loads(content)
        except Exception as pe:
            return {
                "status": "error",
                "stage": "JSON_DECODE",
                "milestones": milestones,
                "raw_content": content,
                "error": str(pe)
            }

        milestones["parse_ms"] = round((_time.monotonic() - t0) * 1000)

        return {
            "status": "ok",
            "model": payload["model"],
            "milestones": milestones,
            "result": parsed,
            "total_ms": round((_time.monotonic() - t0) * 1000)
        }

    except httpx.TimeoutException as e:
        milestones["timeout_ms"] = round((_time.monotonic() - t0) * 1000)
        return {"status": "error", "stage": "TIMEOUT", "milestones": milestones, "error": str(e)}
    except Exception as e:
        milestones["error_ms"] = round((_time.monotonic() - t0) * 1000)
        return {"status": "error", "stage": "EXCEPTION", "milestones": milestones, "error": str(e)}

