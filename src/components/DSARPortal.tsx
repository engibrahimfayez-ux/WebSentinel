import React, { useState } from "react";
import { UserMinus, Download, Search, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { useToast } from "./ToastContext";

interface DSARRequest {
  id: string;
  userEmail: string;
  type: "access" | "deletion" | "correction" | "export";
  status: "pending" | "processing" | "completed" | "rejected";
  dueDate: string;
}

const MOCK_REQUESTS: DSARRequest[] = [
  { id: "REQ-9942", userEmail: "customer.alpha@example.com", type: "deletion", status: "pending", dueDate: "2026-08-10T00:00:00Z" },
  { id: "REQ-9943", userEmail: "data.subject@example.com", type: "export", status: "processing", dueDate: "2026-08-12T00:00:00Z" },
  { id: "REQ-9921", userEmail: "old.user@example.com", type: "access", status: "completed", dueDate: "2026-07-01T00:00:00Z" }
];

export default function DSARPortal() {
  const { successToast } = useToast();
  const [requests, setRequests] = useState<DSARRequest[]>(MOCK_REQUESTS);

  const getStatusColor = (status: string) => {
    switch(status) {
      case "pending": return "text-rose-600 bg-rose-50 border-rose-200";
      case "processing": return "text-amber-600 bg-amber-50 border-amber-200";
      case "completed": return "text-emerald-600 bg-emerald-50 border-emerald-200";
      case "rejected": return "text-slate-600 bg-slate-100 border-slate-300";
      default: return "text-slate-600 bg-slate-50 border-slate-200";
    }
  };

  const handleProcess = (id: string) => {
    successToast("Processing Started", `Data compilation for request ${id} initiated automatically.`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-fuchsia-50 border border-fuchsia-100 rounded-xl text-fuchsia-600 shrink-0">
            <UserMinus className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">DSAR / Subject Rights Manager</h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed max-w-2xl">
              Process incoming Data Subject Access Requests (DSAR). GDPR mandates that consumer requests for data deletion ("Right to be Forgotten") or data export be fulfilled within 30 days.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-[0_8px_30px_rgba(15,23,42,0.02)] overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by email or request ID..." 
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
          </div>
          <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg transition-colors">
            Configure Intake Form
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Request ID</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">User Identity</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Request Type</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Deadline</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((req) => {
                const daysUntilDue = Math.ceil((new Date(req.dueDate).getTime() - Date.now()) / (1000 * 3600 * 24));
                const isUrgent = daysUntilDue > 0 && daysUntilDue <= 7;
                const isOverdue = daysUntilDue <= 0;

                return (
                  <tr key={req.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-mono text-xs font-semibold text-slate-700">{req.id}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-sm text-slate-800">{req.userEmail}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                        {req.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`flex items-center gap-1.5 text-xs font-medium ${isOverdue ? "text-rose-600" : isUrgent ? "text-amber-600" : "text-slate-600"}`}>
                        <Clock className="h-3.5 w-3.5" />
                        {new Date(req.dueDate).toLocaleDateString()}
                        {isOverdue && req.status !== "completed" && <AlertCircle className="h-3.5 w-3.5 ml-1" />}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider border ${getStatusColor(req.status)}`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {req.status === "pending" && (
                        <button onClick={() => handleProcess(req.id)} className="text-indigo-600 hover:text-indigo-800 text-xs font-bold transition-colors">
                          Fulfill Request →
                        </button>
                      )}
                      {req.status === "processing" && (
                        <button className="text-amber-600 hover:text-amber-800 text-xs font-bold transition-colors">
                          Review Data...
                        </button>
                      )}
                      {req.status === "completed" && (
                        <span className="text-slate-400 text-xs flex items-center gap-1">
                          <CheckCircle className="h-3.5 w-3.5" /> Closed
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
