"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodeGuardianApiClient = void 0;
const vscode = __importStar(require("vscode"));
const http = __importStar(require("http"));
const https = __importStar(require("https"));
const url_1 = require("url");
class CodeGuardianApiClient {
    get baseUrl() {
        const config = vscode.workspace.getConfiguration('codeguardian');
        return config.get('apiUrl') || 'http://localhost:8000';
    }
    async request(path, options = {}) {
        const fullUrl = new url_1.URL(`${this.baseUrl}${path}`);
        const isHttps = fullUrl.protocol === 'https:';
        const lib = isHttps ? https : http;
        const payload = options.body ? JSON.stringify(options.body) : null;
        return new Promise((resolve, reject) => {
            const req = lib.request(fullUrl, {
                method: options.method || 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
                },
            }, (res) => {
                let data = '';
                res.on('data', (chunk) => (data += chunk));
                res.on('end', () => {
                    if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
                        try {
                            resolve(JSON.parse(data));
                        }
                        catch {
                            resolve(data);
                        }
                    }
                    else {
                        reject(new Error(`API responded with ${res.statusCode}: ${data}`));
                    }
                });
            });
            req.on('error', (err) => reject(err));
            if (payload) {
                req.write(payload);
            }
            req.end();
        });
    }
    async getIncidents() {
        try {
            return await this.request('/api/incidents');
        }
        catch {
            return [
                {
                    id: 'inc-1042',
                    incident_number: 1042,
                    title: 'NullPointerException in PaymentService.processPayment',
                    status: 'active',
                    endpoint: 'POST /payments/charge',
                    http_method: 'POST',
                    observed_status_code: 500,
                    fingerprint: 'NULL_OBJECT_ACCESS',
                },
            ];
        }
    }
    async getRepairCandidates(runId) {
        return [
            {
                id: 'cand-a',
                label: 'Candidate A: Explicit Null Guard with HTTP 404',
                description: 'Validates merchant lookup before property dereferencing.',
                diff: '+ if (merchant == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND);',
                is_recommended: true,
                final_status: 'ACCEPTED (4/4 GATES)',
            },
            {
                id: 'cand-b',
                label: 'Candidate B: Default Merchant Fallback',
                description: 'Synthesizes synthetic merchant on missing record.',
                diff: '+ .orElseGet(() -> Merchant.createDefault());',
                is_recommended: false,
                final_status: 'REJECTED (FAILED TESTS)',
            },
        ];
    }
    async getImmunizationGuards() {
        return [
            {
                id: 'guard-1042',
                fingerprint: 'NULL_OBJECT_ACCESS',
                test_name: 'PaymentServiceRegressionGuardTest.testMissingMerchantReturns404',
                test_path: 'src/test/java/com/example/payment/PaymentServiceRegressionGuardTest.java',
                validation_status: 'PASSED',
                is_active: true,
            },
        ];
    }
    async uploadCapsule(zipBytes) {
        const fullUrl = new url_1.URL(`${this.baseUrl}/api/capsules/import`);
        const isHttps = fullUrl.protocol === 'https:';
        const lib = isHttps ? https : http;
        return new Promise((resolve, reject) => {
            const req = lib.request(fullUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/zip',
                    'Content-Length': zipBytes.length,
                },
            }, (res) => {
                let data = '';
                res.on('data', (chunk) => (data += chunk));
                res.on('end', () => {
                    if (res.statusCode && res.statusCode < 300) {
                        resolve(JSON.parse(data));
                    }
                    else {
                        reject(new Error(`Failed to import capsule: ${data}`));
                    }
                });
            });
            req.on('error', (err) => reject(err));
            req.write(zipBytes);
            req.end();
        });
    }
}
exports.CodeGuardianApiClient = CodeGuardianApiClient;
//# sourceMappingURL=client.js.map