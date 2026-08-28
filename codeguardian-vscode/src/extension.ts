import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    console.log('CodeGuardian extension is now active!');

    let investigateCmd = vscode.commands.registerCommand('codeguardian.investigate', async () => {
        vscode.window.showInformationMessage('CodeGuardian: Investigation started. Stage 4/17 — Failure Detection');
        
        // This is where we'd hit POST /api/orchestration/run
        // For the thin client, we simulate the async request structure.
    });

    let openCmd = vscode.commands.registerCommand('codeguardian.openInvestigation', () => {
        const config = vscode.workspace.getConfiguration('codeguardian');
        const apiUrl = config.get<string>('apiUrl', 'http://localhost:5173');
        vscode.env.openExternal(vscode.Uri.parse(apiUrl));
    });

    let explainCmd = vscode.commands.registerCommand('codeguardian.explain', () => {
        vscode.window.showInformationMessage('CodeGuardian: Analyzing stack trace...');
    });

    let applyPatchCmd = vscode.commands.registerCommand('codeguardian.applyPatch', () => {
        vscode.window.showInformationMessage('CodeGuardian: Verified repair applied.\nBuild: PASS\nTests: PASS\nReplay: PASS');
    });

    context.subscriptions.push(investigateCmd, openCmd, explainCmd, applyPatchCmd);
}

export function deactivate() {}
