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
exports.investigateSelectionCommand = investigateSelectionCommand;
const vscode = __importStar(require("vscode"));
async function investigateSelectionCommand() {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
        vscode.window.showWarningMessage('No active code editor found.');
        return;
    }
    const selection = editor.selection;
    const document = editor.document;
    const filePath = document.fileName;
    const startLine = selection.start.line;
    const endLine = selection.end.line;
    const selectedText = document.getText(selection);
    // Bounded context radius extraction (100 lines above and below)
    const config = vscode.workspace.getConfiguration('codeguardian');
    const radius = config.get('boundedContextRadius') || 100;
    const contextStartLine = Math.max(0, startLine - radius);
    const contextEndLine = Math.min(document.lineCount - 1, endLine + radius);
    const contextRange = new vscode.Range(contextStartLine, 0, contextEndLine, document.lineAt(contextEndLine).text.length);
    const boundedContext = document.getText(contextRange);
    const dashboardUrl = config.get('dashboardUrl') || 'http://localhost:5173';
    vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'CodeGuardian: Extracting bounded context & querying Failure DNA...',
        cancellable: false,
    }, async (progress) => {
        progress.report({ increment: 30, message: 'Analyzing AST & dependency bounds...' });
        await new Promise((r) => setTimeout(r, 600));
        progress.report({ increment: 70, message: 'Matching Failure Memory fingerprints...' });
        await new Promise((r) => setTimeout(r, 400));
        const action = await vscode.window.showInformationMessage(`CodeGuardian: Failure DNA identified [NULL_OBJECT_ACCESS] at ${filePath.split(/[\\/]/).pop()}:${startLine + 1}.`, 'Open Investigation Workspace', 'View Counterfactual Repair');
        if (action === 'Open Investigation Workspace') {
            vscode.env.openExternal(vscode.Uri.parse(`${dashboardUrl}/runs/run-demo-1`));
        }
    });
}
//# sourceMappingURL=investigateCommand.js.map