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
exports.IncidentTreeProvider = void 0;
const vscode = __importStar(require("vscode"));
class IncidentTreeProvider {
    client;
    _onDidChangeTreeData = new vscode.EventEmitter();
    onDidChangeTreeData = this._onDidChangeTreeData.event;
    constructor(client) {
        this.client = client;
    }
    refresh() {
        this._onDidChangeTreeData.fire();
    }
    getTreeItem(element) {
        return element;
    }
    async getChildren(element) {
        if (element) {
            return [];
        }
        try {
            const incidents = await this.client.getIncidents();
            if (incidents.length === 0) {
                const item = new vscode.TreeItem('No active engineering incidents detected');
                item.iconPath = new vscode.ThemeIcon('check');
                return [item];
            }
            return incidents.map((inc) => {
                const item = new vscode.TreeItem(`#${inc.incident_number}: ${inc.title}`, vscode.TreeItemCollapsibleState.None);
                item.description = `${inc.http_method || 'POST'} ${inc.endpoint || ''} [${inc.fingerprint || 'NULL_OBJECT_ACCESS'}]`;
                item.tooltip = `Failure DNA: ${inc.fingerprint}\nStatus: ${inc.status}\nObserved HTTP: ${inc.observed_status_code}`;
                item.iconPath = new vscode.ThemeIcon('error', new vscode.ThemeColor('errorForeground'));
                item.command = {
                    command: 'codeguardian.openDashboard',
                    title: 'Open in CodeGuardian Dashboard',
                    arguments: [inc.id],
                };
                return item;
            });
        }
        catch {
            const item = new vscode.TreeItem('Error fetching incidents from CodeGuardian backend');
            item.iconPath = new vscode.ThemeIcon('warning');
            return [item];
        }
    }
}
exports.IncidentTreeProvider = IncidentTreeProvider;
//# sourceMappingURL=incidentTree.js.map