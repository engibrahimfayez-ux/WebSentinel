import React from "react";
import { History, Trash2, ArrowRight, Shield, BadgeCheck } from "lucide-react";
import { ScanResult } from "../types";

interface HistoryListProps {
  scans: ScanResult[];
  activeScanId: string | null;
  onSelectScan: (scan: ScanResult) => void;
  onDeleteScan: (id: string) => Promise<void>;
}

export default function HistoryList({
  scans,
  activeScanId,
  onSelectScan,
  onDeleteScan,
}: HistoryListProps) {
  // Get score color
  const getScoreBadge = (score: number) => {
    if (score >= 90) return "bg-emerald-500/10 text-emerald-800 border-emerald-500/15";
    if (score >= 75) return "bg-amber-500/10 text-amber-800 border-amber-500/15";
    return "bg-rose-500/10 text-rose-800 border-rose-500/15";
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 md:p-6 shadow-[0_8px_30px_rgba(15,23,42,0.03)] h-full flex flex-col" id="history-console-sidebar">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
          <History className="h-4 w-4 text-indigo-600 animate-none" />
          Audit Vault Archives
        </h2>
        <span className="text-[9px] font-mono text-slate-200 font-bold bg-slate-900 px-2.5 py-0.5 rounded-md border border-slate-850">
          {scans.length} Node Logs
        </span>
      </div>

      <div className="space-y-3 overflow-y-auto max-h-[500px] md:max-h-[600px] flex-1 pr-1">
        {scans.length === 0 ? (
          <div className="text-center py-12 text-xs text-slate-400 font-mono flex flex-col items-center justify-center gap-2.5">
            <Shield className="h-9 w-9 text-slate-350" />
            <span className="font-light text-slate-500">Compliance archives empty</span>
          </div>
        ) : (
          scans.map((scan) => {
            const isActive = scan.id === activeScanId;
            return (
              <div
                key={scan.id}
                className={`group border rounded-xl p-3.5 transition-all duration-200 relative overflow-hidden ${
                  isActive
                    ? "bg-gradient-to-r from-slate-50 to-white border-indigo-600/60 shadow-sm"
                    : "bg-[#fcfdfd] border-slate-200/80 hover:border-slate-300 hover:bg-white"
                }`}
              >
                {/* Score bar indicator */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 ${
                    scan.score >= 90 ? "bg-emerald-500" : scan.score >= 75 ? "bg-amber-500" : "bg-rose-500"
                  }`}
                />

                <div className="flex items-start justify-between gap-2.5 pl-2">
                  <div
                    onClick={() => onSelectScan(scan)}
                    className="flex-1 cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="text-[11px] font-mono font-extrabold text-slate-850 hover:text-indigo-650 truncate max-w-[145px] block" title={scan.url}>
                        {scan.url.replace(/^https?:\/\//i, "")}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                        {scan.standard}
                      </span>
                      <span className={`text-[9px] font-mono font-extrabold px-2 py-0.5 rounded-md border ${getScoreBadge(scan.score)}`}>
                        {scan.score}/100
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => onSelectScan(scan)}
                      className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50/50 rounded-lg transition-colors cursor-pointer"
                      title="View Report"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteScan(scan.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50/50 rounded-lg transition-colors cursor-pointer"
                      title="Delete log"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="pl-2 mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400 font-mono">
                  <span>{new Date(scan.timestamp).toLocaleDateString()}</span>
                  <span className="flex items-center gap-0.5 text-indigo-600 font-bold uppercase tracking-wider text-[8px]">
                    <BadgeCheck className="h-3 w-3 text-indigo-500" />
                    Synchronized
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
