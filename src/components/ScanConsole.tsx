import React, { useState, useEffect } from "react";
import { Search, Globe, CheckCircle, Play, Loader2, Info, Lock } from "lucide-react";
import { SubscriptionStatus } from "../types";
import { useToast } from "./ToastContext";

interface ScanConsoleProps {
  onTriggerScan: (url: string, standard: string, email: string) => Promise<void>;
  isScanning: boolean;
  subscription: SubscriptionStatus;
  onUpgradeClick: () => void;
  userEmail: string;
  setUserEmail: (email: string) => void;
}

const COMPLIANCE_STANDARDS = [
  { id: "GDPR", name: "GDPR Compliance", desc: "European General Data Protection Regulation Article 32, cookie permissions and consent structures." },
  { id: "CCPA", name: "CCPA / CPRA", desc: "California Consumer Privacy Act, explicit data protection logs, opt-out toggles." },
  { id: "HIPAA", name: "HIPAA Privacy", desc: "Health Insurance Portability and Accountability Act patient data security safeguards." },
  { id: "WCAG", name: "WCAG 2.2", desc: "Web Content Accessibility Guidelines contrast ratios, screen-reader compatibility." },
  { id: "SOC2", name: "SOC 2 Type II", desc: "Security and confidentiality controls, modern HTTPS encryption, transport-layer security." },
  { id: "COPPA", name: "COPPA Children", desc: "Children's Online Privacy Protection Act age-verification and parental consent audits." },
];

export default function ScanConsole({
  onTriggerScan,
  isScanning,
  subscription,
  onUpgradeClick,
  userEmail,
  setUserEmail,
}: ScanConsoleProps) {
  const { successToast, infoToast } = useToast();
  const [url, setUrl] = useState("");
  const [standard, setStandard] = useState("GDPR");
  const [logIndex, setLogIndex] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [prevScanning, setPrevScanning] = useState(false);

  useEffect(() => {
    if (prevScanning && !isScanning) {
      successToast("Compliance Audit Successful", `Analysis report for ${url || "requested domain"} has been compiled.`);
    }
    setPrevScanning(isScanning);
  }, [isScanning, prevScanning, url, successToast]);

  // Professional compliance checkpoints for executive feedback
  const simulationLogs = [
    "Establishing secure pipeline connection to the website address...",
    "Validating secure cryptographic handshake (SSL/TLS verification)...",
    "Auditing cookie consent banner configurations and pre-consent tracking scripts...",
    "Inspecting registration and contact forms for explicit privacy consent checkboxes...",
    "Checking document accessibility compliance (contrast, headings, and alt labels)...",
    "Running AI compliance evaluation against active legal frameworks and databases...",
    "Formulating non-technical executive briefing and risk score calculations...",
    "Compiling secure code remediation guidelines for your engineering team...",
    "Finalizing audited compliance report and dispatching secure delivery nodes...",
  ];

  useEffect(() => {
    let interval: any;
    if (isScanning) {
      setLogIndex(0);
      setLogs([simulationLogs[0]]);
      interval = setInterval(() => {
        setLogIndex((prev) => {
          const next = prev + 1;
          if (next < simulationLogs.length) {
            setLogs((currentLogs) => [...currentLogs, simulationLogs[next]]);
            return next;
          } else {
            clearInterval(interval);
            return prev;
          }
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isScanning, url, standard]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    let targetUrl = url.trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = "https://" + targetUrl;
    }

    infoToast("Audit Engine Dispatched", `Analyzing web rules & TLS standing for ${targetUrl}`);
    onTriggerScan(targetUrl, standard, userEmail);
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-[0_8px_30px_rgba(15,23,42,0.04)] relative overflow-hidden">
      {/* Background overlay */}
      <div className="absolute right-0 top-0 h-56 w-56 bg-gradient-to-bl from-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <h2 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2.5">
        <Globe className="h-4.5 w-4.5 text-indigo-600" />
        New Compliance Scanner Request
      </h2>
      <p className="text-xs text-slate-500 mb-6 leading-relaxed">
        Verify compliance against international regulations. Enter your domain, select a standard, and review the risk analysis instantly.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Form Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Website Address URL Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Website Address
            </label>
            <div className="relative">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="example.com or https://company.com"
                disabled={isScanning}
                required
                className="w-full bg-slate-50/40 border border-slate-200 focus:bg-white rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 transition-all duration-200 shadow-inner"
              />
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
            </div>
          </div>

          {/* Delivery Email Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 flex items-center justify-between">
              <span>Report Delivery Email</span>
              <span className="text-[10px] text-indigo-600 font-medium font-sans">(Secure Delivery Route)</span>
            </label>
            <input
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="management@company.com"
              disabled={isScanning}
              required
              className="w-full bg-slate-50/40 border border-slate-200 focus:bg-white rounded-xl py-2.5 px-4 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 transition-all duration-200 shadow-inner"
            />
          </div>
        </div>

        {/* Audit Standard Selection */}
        <div className="space-y-2.5">
          <label className="block text-xs font-semibold text-slate-700">
            Compliance Standard
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {COMPLIANCE_STANDARDS.map((std) => {
              const isLocked = std.id !== "GDPR" && subscription.tier === "free";
              const isSelected = standard === std.id && !isLocked;
              return (
                <div
                  key={std.id}
                  onClick={() => {
                    if (isScanning) return;
                    if (isLocked) {
                      onUpgradeClick();
                    } else {
                      setStandard(std.id);
                    }
                  }}
                  className={`group relative border rounded-xl p-4 cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? "bg-gradient-to-b from-indigo-500/5 to-indigo-500/[0.01] border-indigo-600 shadow-[0_4px_20px_rgba(79,70,229,0.05)]"
                      : "bg-[#fcfdfd] border-slate-200/80 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-bold transition-colors ${
                        isSelected ? "text-indigo-700" : "text-slate-700 group-hover:text-slate-950"
                      }`}>
                        {std.name}
                      </span>
                      {isLocked ? (
                        <span className="text-[8px] font-bold bg-amber-500/10 text-amber-700 border border-amber-500/15 px-2 py-0.5 rounded-md font-mono flex items-center gap-1">
                          <Lock className="h-2.5 w-2.5 text-amber-600" />
                          <span className="tracking-wide uppercase">Unlock</span>
                        </span>
                      ) : (
                        isSelected && (
                          <div className="bg-indigo-600 p-0.5 rounded-full text-white">
                            <CheckCircle className="h-3.5 w-3.5 text-white" />
                          </div>
                        )
                      )}
                    </div>
                    <p className={`text-[11px] leading-relaxed font-light ${
                      isSelected ? "text-indigo-950/80" : "text-slate-500 group-hover:text-slate-600"
                    }`}>
                      {std.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Free Plan Limits */}
        {subscription.tier === "free" && (
          <div className="flex items-start gap-3 bg-indigo-50/30 border border-indigo-100 rounded-xl p-4 text-[11px] text-slate-600 shadow-[0_2px_10px_-4px_rgba(99,102,241,0.05)]">
            <Info className="h-4.5 w-4.5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-indigo-950 font-bold text-xs">Standard Plan Limitations</p>
              <p className="leading-relaxed mt-0.5 text-slate-600">
                Standard accounts have full access to GDPR Compliance scans. <button type="button" onClick={onUpgradeClick} className="text-indigo-600 font-semibold underline hover:text-indigo-700 cursor-pointer">Upgrade to Pro</button> to unlock CCPA, HIPAA, SOC 2, and WCAG standards, enable active monitoring schedulers, and get PDF reports.
              </p>
            </div>
          </div>
        )}

        {/* Start Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isScanning || !url}
            id="start-scan-btn"
            className={`w-full py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2.5 shadow-sm ${
              isScanning
                ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                : "bg-slate-900 hover:bg-slate-800 text-white hover:shadow hover:shadow-slate-900/10 cursor-pointer"
            }`}
          >
            {isScanning ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                Auditing website posture...
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                Initialize Compliance Scan
              </>
            )}
          </button>
        </div>
      </form>

      {/* Progress display during scan */}
      {isScanning && (
        <div className="mt-6 border border-slate-200 bg-slate-50/50 rounded-xl overflow-hidden animate-fade-in shadow-sm">
          <div className="bg-slate-100 px-4.5 py-2.5 border-b border-slate-200 flex items-center justify-between">
            <span className="text-[10px] text-slate-700 font-semibold uppercase tracking-wider flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-ping" />
              Scan Progress
            </span>
            <span className="text-[9px] text-slate-400 font-mono">SECURE POSTURE AUDIT</span>
          </div>
          <div className="p-4 text-[11px] text-slate-700 space-y-2 max-h-48 overflow-y-auto">
            {logs.map((log, idx) => (
              <div key={idx} className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-emerald-600 shrink-0 mt-0.5">✓</span>
                <span className={idx === logs.length - 1 ? "text-indigo-900 font-semibold" : "text-slate-500 font-light"}>{log}</span>
              </div>
            ))}
            {logIndex < simulationLogs.length - 1 && (
              <div className="flex items-center gap-2 text-indigo-600/60 animate-pulse pl-5">
                <span>&gt;</span>
                <span className="font-light">Executing subsequent validation checkpoint...</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
