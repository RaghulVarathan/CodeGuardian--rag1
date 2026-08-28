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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const client_1 = require("./api/client");
const incidentTree_1 = require("./views/incidentTree");
const repairLabTree_1 = require("./views/repairLabTree");
const immunizationTree_1 = require("./views/immunizationTree");
const investigateCommand_1 = require("./commands/investigateCommand");
const capsuleCommand_1 = require("./commands/capsuleCommand");
function activate(context) {
    const config = vscode.workspace.getConfiguration('codeguardian');
    const client = new client_1.CodeGuardianApiClient();
    // Register Tree Views in CodeGuardian Activity Bar
    const incidentTree = new incidentTree_1.IncidentTreeProvider(client);
    const repairLabTree = new repairLabTree_1.RepairLabTreeProvider(client);
    const immunizationTree = new immunizationTree_1.ImmunizationTreeProvider(client);
    vscode.window.registerTreeDataProvider('codeguardian.incidentsView', incidentTree);
    vscode.window.registerTreeDataProvider('codeguardian.repairLabView', repairLabTree);
    vscode.window.registerTreeDataProvider('codeguardian.immunizationView', immunizationTree);
    // Register Commands
    context.subscriptions.push(vscode.commands.registerCommand('codeguardian.investigateSelection', () => (0, investigateCommand_1.investigateSelectionCommand)()), vscode.commands.registerCommand('codeguardian.loadCapsule', () => (0, capsuleCommand_1.loadCapsuleCommand)(client)), vscode.commands.registerCommand('codeguardian.refreshIncidents', () => {
        incidentTree.refresh();
        repairLabTree.refresh();
        immunizationTree.refresh();
        vscode.window.showInformationMessage('CodeGuardian: Telemetry refreshed.');
    }), vscode.commands.registerCommand('codeguardian.openDashboard', (runOrIncidentId) => {
        const dashboardUrl = config.get('dashboardUrl') || 'http://localhost:5173';
        const targetUrl = runOrIncidentId ? `${dashboardUrl}/runs/${runOrIncidentId}` : dashboardUrl;
        vscode.env.openExternal(vscode.Uri.parse(targetUrl));
    }));
}
function deactivate() { }
//# sourceMappingURL=extension.js.map