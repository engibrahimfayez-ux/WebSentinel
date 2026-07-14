import React, { useState } from "react";
import { AlertTriangle, Plus, ShieldAlert, FileText, CheckCircle, Clock } from "lucide-react";
import { useToast } from "./ToastContext";

interface Incident {
  id: string;
  title: string;
  date: string;
  severity: "critical" | "high" | "medium" | "low";
  status: "open" | "investigating" | "reported" | "closed";
  description: string;
}

const MOCK_INCIDENTS: Incident[] = [
  {
    id: "INC-2026-001",
    title: "Unauthorized S3 Bucket Access",
    date: "2026-07-10T14:30:00Z",
    severity: "high",
    status: "investigating",
    description: "Detected unusual download activity from an external IP address accessing the legacy backups bucket.",
  },
  {
    id: "INC-2026-002",
    title: "Third-party Marketing API Key Exposure",
    date: "2026-06-15T09:15:00Z",
    severity: "critical",
    status: "reported",
    description: "API key found in public GitHub repository. Key revoked within 2 hours. Notification sent to supervisory authority.",
  }
];

export default function IncidentRegister() {
  const { successToast } = useToast();
  const [incidents, setIncidents] = useState<Incident[]>(MOCK_INCIDENTS);
  
  const handleReportNew = () => {
    successToast("Draft Created", "A new incident report draft has been initialized.");
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-rose-100 text-rose-800 border-rose-200";
      case "high": return "bg-orange-100 text-orange-800 border-orange-200";
      case "medium": return "bg-amber-100 text-amber-800 border-amber-200";
      default: return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open": return "bg-rose-50 text-rose-600 border-rose-200";
      case "investigating": return "bg-amber-50 text-amber-600 border-amber-200";
      case "reported": return "bg-indigo-50 text-indigo-600 border-indigo-200";
      case "closed": return "bg-emerald-50 text-emerald-600 border-emerald-200";
      default: return "bg-slate-50 text-slate-600 border-slate-200";
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 shrink-0">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Data Breach & Incident Register</h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed max-w-2xl">
              Log, track, and manage security incidents. GDPR Article 33 requires data controllers to notify the supervisory authority of a personal data breach within 72 hours of becoming aware of it.
            </p>
          </div>
        </div>
        <button
          onClick={handleReportNew}
          className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-widest transition-all shadow-sm shrink-0"
        >
          <Plus className="h-4 w-4" /> Log Incident
        </button>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-[0_8px_30px_rgba(15,23,42,0.02)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Incident ID</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Date Detected</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Title / Description</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Severity</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {incidents.map((incident) => (
                <tr key={incident.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-mono text-xs font-semibold text-slate-700">{incident.id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {new Date(incident.date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <div className="font-bold text-sm text-slate-800 truncate">{incident.title}</div>
                    <div className="text-xs text-slate-500 truncate mt-0.5">{incident.description}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ${getSeverityBadge(incident.severity)}`}>
                      {incident.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ${getStatusBadge(incident.status)}`}>
                      {incident.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="text-indigo-600 hover:text-indigo-800 text-xs font-bold transition-colors">
                      Manage →
                    </button>
                  </td>
                </tr>
              ))}
              {incidents.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500 text-sm">
                    <CheckCircle className="h-8 w-8 text-emerald-400 mx-auto mb-2" />
                    No security incidents logged.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
