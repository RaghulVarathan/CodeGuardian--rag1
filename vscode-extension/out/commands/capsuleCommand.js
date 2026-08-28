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
exports.loadCapsuleCommand = loadCapsuleCommand;
const vscode = __importStar(require("vscode"));
const fs = __importStar(require("fs"));
async function loadCapsuleCommand(client) {
    const uris = await vscode.window.showOpenDialog({
        canSelectFiles: true,
        canSelectMany: false,
        filters: {
            'Failure Capsules (*.zip)': ['zip'],
        },
        openLabel: 'Import Failure Capsule',
    });
    if (!uris || uris.length === 0)
        return;
    const fileUri = uris[0];
    try {
        const fileBytes = fs.readFileSync(fileUri.fsPath);
        vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: 'CodeGuardian: Validating sealed Failure Capsule...',
        }, async (progress) => {
            progress.report({ increment: 40, message: 'Verifying path traversal safety and secret redactions...' });
            const res = await client.uploadCapsule(fileBytes);
            progress.report({ increment: 100, message: 'Verified!' });
            vscode.window.showInformationMessage(`Failure Capsule Verified: ${res.title || 'Imported Incident'} (${res.files_count} files, Fingerprint: ${res.fingerprint}).`, 'Open in IDE');
        });
    }
    catch (err) {
        vscode.window.showErrorMessage(`Failed to import Failure Capsule: ${err?.message || err}`);
    }
}
//# sourceMappingURL=capsuleCommand.js.map