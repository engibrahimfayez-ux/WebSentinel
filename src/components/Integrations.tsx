import React, { useState } from "react";
import { Plug, Zap, Lock, RefreshCw, CheckCircle, ExternalLink } from "lucide-react";
import { useToast } from "./ToastContext";

interface Integration {
  id: string;
  name: string;
  category: string;
  connected: boolean;
  icon: string;
  description: string;
}

const INTEGRATIONS: Integration[] = [
  { id: "jira", name: "Jira Software", category: "Ticketing & Remediation", connected: true, icon: "J", description: "Automatically create Jira tickets for high and critical vulnerabilities." },
  { id: "slack", name: "Slack", category: "Alerts & Monitoring", connected: false, icon: "S", description: "Send real-time notifications to a Slack channel when a scan fails." },
  { id: "vanta", name: "Vanta", category: "Compliance Automation", connected: false, icon: "V", description: "Sync WebSentinel scan results directly to your Vanta dashboard." },
  { id: "aws", name: "AWS Security Hub", category: "Cloud Security", connected: false, icon: "A", description: "Push compliance findings into AWS Security Hub." },
  { id: "github", name: "GitHub Actions", category: "CI/CD Pipeline", connected: true, icon: "G", description: "Block builds if WebSentinel detects regulatory drift." }
];

export default function Integrations() {
  const { successToast } = useToast();
  const [integrations, setIntegrations] = useState(INTEGRATIONS);
  const [processingId, setProcessingId] = useState<string | null>(null);

  const toggleConnection = (id: string) => {
    setProcessingId(id);
    setTimeout(() => {
      setIntegrations(prev => prev.map(i => i.id === id ? { ...i, connected: !i.connected } : i));
      setProcessingId(null);
      const isConnecting = !integrations.find(i => i.id === id)?.connected;
      successToast(isConnecting ? "Connected" : "Disconnected", `Integration status updated successfully.`);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-600 shrink-0">
            <Plug className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Ecosystem Integrations</h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed max-w-2xl">
              Connect WebSentinel to your existing engineering and compliance toolchain. Automate ticket creation, alerting, and CI/CD blocking when policy violations are detected.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration) => (
          <div key={integration.id} className={`bg-white border rounded-2xl p-5 shadow-sm transition-all ${integration.connected ? 'border-emerald-200 shadow-emerald-500/5 ring-1 ring-emerald-500/10' : 'border-slate-200/80 hover:shadow-md'}`}>
            <div className="flex justify-between items-start mb-4">
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center text-xl font-bold ${
                integration.connected ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-50 text-slate-600 border border-slate-100'
              }`}>
                {integration.icon}
              </div>
              <div className="text-right">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider ${
                  integration.connected ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'
                }`}>
                  {integration.connected ? <><CheckCircle className="h-3 w-3" /> Connected</> : 'Disconnected'}
                </span>
              </div>
            </div>
            
            <h3 className="font-bold text-slate-900 mb-1">{integration.name}</h3>
            <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-3">{integration.category}</div>
            
            <p className="text-xs text-slate-500 leading-relaxed mb-6 min-h-[40px]">
              {integration.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              {integration.connected ? (
                <button className="text-xs font-semibold text-slate-500 hover:text-slate-700 flex items-center gap-1 transition-colors">
                  <ExternalLink className="h-3.5 w-3.5" /> Configure
                </button>
              ) : (
                <div />
              )}
              <button 
                onClick={() => toggleConnection(integration.id)}
                disabled={processingId === integration.id}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center gap-2 ${
                  integration.connected 
                    ? 'bg-white border border-slate-200 text-rose-600 hover:bg-rose-50 hover:border-rose-200' 
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {processingId === integration.id ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                ) : integration.connected ? (
                  'Disconnect'
                ) : (
                  <><Zap className="h-3.5 w-3.5" /> Connect</>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
