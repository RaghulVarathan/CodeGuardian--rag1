from app.db import models
from app.schemas.memory import MemorySearchResponse
from typing import List, Optional

class InvestigationPromptBuilder:
    @staticmethod
    def build_prompt(
        incident: models.Incident,
        evidence: list[models.EvidenceEvent],
        trace: models.FailureTrace,
        memory_response: MemorySearchResponse,
        source_files: list[models.RepositoryFile],
        architecture: dict | None = None,
        prior_failure_evidence: Optional[List[dict]] = None
    ) -> str:
        prompt = []
        
        # 1. System Role and Instructions
        prompt.append("=== SYSTEM ROLE ===")
        prompt.append("You are CodeGuardian's source-level investigation engine.")
        prompt.append("OBJECTIVE: Investigate the supplied failure using evidence, reconstructed failure chain, historical memory, and current source code.")
        prompt.append("CONSTRAINTS:")
        prompt.append("- You are repairing the EXACT repository snapshot supplied in this request.")
        prompt.append("- Do NOT use assumptions from documentation.")
        prompt.append("- Do NOT invent files, classes, methods, variables, or line numbers.")
        prompt.append("- Do NOT modify unrelated code.")
        prompt.append("- Only modify files that are explicitly supplied as SOURCE or TEST files.")
        prompt.append("- Do not assume a historical patch applies automatically. It is merely a historical reference.")
        prompt.append("- Produce a patch candidate only when sufficient source context exists.")
        prompt.append("- When handling NullPointerExceptions on an object dereference (e.g. object.method()), guard the dereference with a null check (if (object == null) { throw new IllegalArgumentException(\"...\"); }) right before the dereference.")
        
        if architecture:
            lang = (architecture.get("language") or "unknown").upper()
            prompt.append(f"\nCRITICAL ARCHITECTURE CONSTRAINT: Repository language is {lang}.")
            prompt.append(f"Your patch MUST use {lang}. Do not generate code in any other language.")
            prompt.append(f"Only modify files that exist in the supplied repository context.")
            prompt.append(f"The patch remains UNVALIDATED until CodeGuardian Replay, Build, Tests and Validation succeed.")
            
        # Strict patch format rules
        prompt.append("\n=== PATCH FORMAT REQUIREMENTS (MANDATORY) ===")
        prompt.append("The patch MUST be a valid unified diff. Failure to comply will cause PATCH_APPLY_FAILED.")
        prompt.append("REQUIRED format:")
        prompt.append("  --- a/path/to/file.java")
        prompt.append("  +++ b/path/to/file.java")
        prompt.append("  @@ -START,COUNT +START,COUNT @@")
        prompt.append("  [space]context line (unchanged)")
        prompt.append("  -deleted line")
        prompt.append("  +added line")
        prompt.append("  [space]context line (unchanged)")
        prompt.append("RULES:")
        prompt.append("- Every hunk MUST have a header: @@ -N,N +N,N @@ (exact numbers, no placeholders)")
        prompt.append("- Context lines MUST start with a single space character.")
        prompt.append("- Deleted lines MUST start with - (minus, no space after).")
        prompt.append("- Added lines MUST start with + (plus, no space after).")
        prompt.append("- Every context line MUST be contiguous with the actual source — do NOT skip lines.")
        prompt.append("- Do NOT write '// existing code...' or '// ... rest of method' to skip lines.")
        prompt.append("- Do NOT use ``` fenced code blocks around the diff.")
        prompt.append("- Do NOT include explanatory prose inside the diff.")
        prompt.append("- Provide exactly 3 context lines above and below each change.")
        prompt.append("- All file paths must be relative to the repository root.")

        # Prior failure evidence — shown prominently if present
        if prior_failure_evidence:
            prompt.append("\n=== PREVIOUS REPAIR ATTEMPTS (FAILED) ===")
            prompt.append("Your previous patch(es) failed. Do NOT generate the same patch.")
            prompt.append("Study the EXACT failure reason and fix the specific problem:")
            for pf in prior_failure_evidence:
                attempt_num = pf.get("attempt", "?")
                stage = pf.get("stage", "unknown")
                error = pf.get("error", "")
                prompt.append(f"\n--- Attempt {attempt_num} failed at stage: {stage} ---")
                prompt.append(error)
            prompt.append("\nGenerate a NEW patch that addresses the exact failure described above.")
        
        # 2. Engineering Data
        prompt.append("\n=== ENGINEERING DATA ===")
        if architecture:
            prompt.append("\n[Architecture]")
            prompt.append(f"Language: {architecture.get('language')}")
            prompt.append(f"Framework: {architecture.get('framework')}")
            prompt.append(f"Build System: {architecture.get('build_system')}")
            prompt.append(f"Test Framework: {architecture.get('test_framework')}")
        
        prompt.append("\n[Incident]")
        prompt.append(f"Title: {incident.title}")
        prompt.append(f"Description: {incident.description}")
        prompt.append(f"Status: {incident.status}")
        
        prompt.append("\n[Evidence]")
        for e in evidence:
            prompt.append(f"- [{e.service_name}] {e.event_type} {e.http_method} {e.endpoint} -> {e.status_code} ({e.error_code}): {e.error_message}")
            if e.stack_trace:
                prompt.append(f"  StackTrace: {e.stack_trace}")
                
        prompt.append("\n[GhostTrace]")
        prompt.append(f"Symptom Service: {trace.symptom_service}")
        prompt.append(f"Root Cause Candidate: {trace.root_cause_candidate}")
        prompt.append(f"Reasoning Summary: {trace.reasoning_summary}")
        
        prompt.append("\n[Memory]")
        if memory_response.match_status == "match_found" and memory_response.matches:
            best_match = memory_response.matches[0]
            prompt.append(f"HISTORICAL ENGINEERING KNOWLEDGE FOUND (Match Score: {best_match.similarity_score})")
            prompt.append(f"Previous Error Pattern: {best_match.memory.error_pattern}")
            prompt.append(f"Previous Root Cause: {best_match.memory.root_cause}")
            prompt.append(f"Previous Code Change: {best_match.memory.code_change}")
            prompt.append("Instruction: Use this historical incident as a REFERENCE ONLY. Determine whether it applies to the current source code. Do NOT blindly copy this patch.")
        else:
            prompt.append("No relevant historical memory found.")
            
        # Source files — classified and ordered by authority
        prompt.append("\n=== SOURCE FILES (AUTHORITATIVE) ===")
        prompt.append("These are the EXACT current source files. Generate patches ONLY against these.")
        
        source_only = [sf for sf in source_files if (sf.file_role or "SOURCE") in ("SOURCE", "TEST")]
        config_files = [sf for sf in source_files if (sf.file_role or "") == "CONFIGURATION"]
        doc_files = [sf for sf in source_files if (sf.file_role or "") == "DOCUMENTATION"]
        other_files = [sf for sf in source_files if sf not in source_only and sf not in config_files and sf not in doc_files]
        
        # Emit SOURCE and TEST files first (authoritative)
        for sf in (source_only + other_files + config_files):
            role = sf.file_role or "SOURCE"
            prompt.append(f"\n--- [{role}] File: {sf.file_path} ---")
            prompt.append(sf.source_snapshot or "Empty file")
            prompt.append("-" * 50)
        
        # Emit DOCUMENTATION files last, with explicit non-authoritative warning
        if doc_files:
            prompt.append("\n=== DOCUMENTATION FILES (NON-AUTHORITATIVE — MAY BE STALE) ===")
            prompt.append("WARNING: These files are documentation only. They may contain outdated code examples.")
            prompt.append("NEVER generate a patch targeting code that exists only in documentation.")
            prompt.append("If documentation contradicts SOURCE files, trust the SOURCE files.")
            for sf in doc_files:
                prompt.append(f"\n--- [DOCUMENTATION - NON-AUTHORITATIVE] File: {sf.file_path} ---")
                prompt.append(sf.source_snapshot or "Empty file")
                prompt.append("-" * 50)
                
        # 3. Task
        prompt.append("\n=== TASK ===")
        prompt.append("1. Explain the likely root cause using ONLY the supplied evidence and source files.")
        prompt.append("2. Identify the affected source location (exact file path, class, method, line range).")
        prompt.append("3. Explain the causal relationship.")
        prompt.append("4. Compare historical fix if available. Rate applicability (HIGH, MEDIUM, LOW, or REFERENCE_ONLY).")
        prompt.append("5. Propose a repair plan with specific steps, risk assessment, and expected behavior.")
        prompt.append("6. Produce a structured patch candidate.")
        prompt.append("   - If your fix changes the expected behavior, also patch the corresponding test.")
        prompt.append("   - Before generating the patch, verify: does every target symbol exist in the supplied source?")
        prompt.append("7. State assumptions.")
        prompt.append("8. State what must be verified later.")
        
        prompt.append("\n=== STRICT GUIDELINES ===")
        prompt.append("- NO CHAIN OF THOUGHT: Provide only concise, evidence-backed engineering conclusions.")
        prompt.append("- EXACT SCHEMA: Return a strict JSON object matching the schema below exactly:")
        prompt.append("""
{
  "status": "completed",
  "root_cause": {
    "service": "string",
    "summary": "string",
    "affected_file": "string",
    "location": "string",
    "confidence": 1.0,
    "failure_mechanism": "string"
  },
  "historical_reference": {
    "found": true,
    "memory_status": "string",
    "applicability": "string"
  },
  "repair_plan": {
    "steps": [{"action": "string", "description": "string"}],
    "risk": "string",
    "expected_behavior": "string"
  },
  "patch_candidate": {
    "status": "unvalidated",
    "files_changed": ["string"],
    "diff": "string",
    "explanation": "string"
  },
  "verification_requirements": ["string"],
  "assumptions": ["string"],
  "evidence_used": ["string"]
}
""")
        
        return "\n".join(prompt)
