import React, { useState, useEffect } from "react";
import { Search, Globe, CheckCircle, Play, Loader2, Info, Lock, Zap } from "lucide-react";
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
  { id: "GDPR",  name: "GDPR",        full: "EU General Data Protection Regulation",         desc: "Cookie consent, data subject rights, privacy policy, lawful processing basis." },
  { id: "CCPA",  name: "CCPA / CPRA", full: "California Consumer Privacy Act",               desc: "Opt-out toggles, 'Do Not Sell' link, consumer data request flows." },
  { id: "HIPAA", name: "HIPAA",       full: "Health Insurance Portability Act",              desc: "PHI safeguards, access controls, breach notification readiness." },
  { id: "WCAG",  name: "WCAG 2.2",    full: "Web Content Accessibility Guidelines",         desc: "Color contrast, screen-reader labels, keyboard navigation, alt text." },
  { id: "SOC2",  name: "SOC 2 Type II",full: "Security & Availability Controls",            desc: "HTTPS enforcement, TLS configuration, session security, logging." },
  { id: "COPPA", name: "COPPA",       full: "Children's Online Privacy Protection Act",     desc: "Age verification, parental consent, no targeted ads to minors." },
];

const SCAN_STEPS = [
  { pct: 10, msg: "Establishing secure pipeline connection to target domain…"             },
  { pct: 22, msg: "Validating SSL/TLS certificate chain and expiry date…"                 },
  { pct: 35, msg: "Auditing cookie consent banner and pre-consent tracking scripts…"      },
  { pct: 48, msg: "Inspecting forms and sign-up flows for explicit consent checkboxes…"  },
  { pct: 60, msg: "Checking document accessibility — contrast, headings, alt labels…"    },
  { pct: 72, msg: "Running AI compliance evaluation against selected legal framework…"    },
  { pct: 83, msg: "Computing executive risk score and business impact estimates…"         },
  { pct: 93, msg: "Compiling remediation code guides for your engineering team…"          },
  { pct: 98, msg: "Finalizing audit report and dispatching secure delivery…"              },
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
  const [url, setUrl]             = useState("");
  const [standard, setStandard]   = useState("GDPR");
  const [stepIndex, setStepIndex] = useState(0);
  const [prevScanning, setPrevScanning] = useState(false);

  const isPro        = subscription.tier === "pro" || subscription.tier === "enterprise";
  const isEnterprise = subscription.tier === "enterprise";

  useEffect(() => {
    if (prevScanning && !isScanning) {
      successToast("Compliance Audit Complete", `Report for ${url || "requested domain"} has been compiled.`);
      setStepIndex(0);
    }
    setPrevScanning(isScanning);
  }, [isScanning]);

  useEffect(() => {
    let interval: any;
    if (isScanning) {
      setStepIndex(0);
      interval = setInterval(() => {
        setStepIndex((prev) => {
          const next = prev + 1;
          return next < SCAN_STEPS.length ? next : prev;
        });
      }, 1100);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  const currentStep = SCAN_STEPS[Math.min(stepIndex, SCAN_STEPS.length - 1)];
  const progress    = isScanning ? currentStep.pct : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    let targetUrl = url.trim();
    if (!/^https?:\/\//i.test(targetUrl)) targetUrl = "https://" + targetUrl;
    infoToast("Audit Engine Dispatched", `Analyzing ${targetUrl} for ${standard} compliance`);
    onTriggerScan(targetUrl, standard, userEmail);
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-[0_8px_30px_rgba(15,23,42,0.04)] relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute right-0 top-0 h-64 w-64 bg-gradient-to-bl from-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Globe className="h-4.5 w-4.5 text-indigo-600" />
            New Compliance Scan
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
            Enter a domain, choose a standard, and get an AI-powered risk report instantly.
          </p>
        </div>
        {isEnterprise && (
          <span className="text-[9px] font-mono font-bold bg-violet-600 text-white px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-sm">
            <Zap className="h-3 w-3" /> Priority Scan Queue
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* URL + Email row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">Target Domain</label>
            <div className="relative">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="example.com or https://company.com"
                disabled={isScanning}
                required
                className="w-full bg-slate-50/40 border border-slate-200 focus:bg-white rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 transition-all shadow-inner"
              />
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 flex items-center justify-between">
              <span>Report Delivery Email</span>
              <span className="text-[10px] text-indigo-500 font-medium">Encrypted Delivery</span>
            </label>
            <input
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="compliance@company.com"
              disabled={isScanning}
              required
              className="w-full bg-slate-50/40 border border-slate-200 focus:bg-white rounded-xl py-2.5 px-4 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 transition-all shadow-inner"
            />
          </div>
        </div>

        {/* Standard Selection */}
        <div className="space-y-2.5">
          <label className="block text-xs font-semibold text-slate-700">Compliance Framework</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {COMPLIANCE_STANDARDS.map((std) => {
              const isLocked   = std.id !== "GDPR" && !isPro;
              const isSelected = standard === std.id && !isLocked;
              return (
                <div
                  key={std.id}
                  onClick={() => {
                    if (isScanning) return;
                    if (isLocked) { onUpgradeClick(); return; }
                    setStandard(std.id);
                  }}
                  className={`group relative border rounded-xl p-3.5 cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? "bg-gradient-to-b from-indigo-50 to-indigo-50/30 border-indigo-500 shadow-[0_4px_20px_rgba(79,70,229,0.08)]"
                      : isLocked
                      ? "bg-slate-50/60 border-slate-200/70 opacity-75"
                      : "bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-1.5">
                    <div>
                      <span className={`text-[11px] font-bold block ${isSelected ? "text-indigo-700" : "text-slate-800"}`}>
                        {std.name}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono">{std.full}</span>
                    </div>
                    {isLocked ? (
                      <span className="text-[8px] font-bold bg-amber-500/10 text-amber-700 border border-amber-500/15 px-1.5 py-0.5 rounded-md flex items-center gap-1 shrink-0">
                        <Lock className="h-2.5 w-2.5" /> Pro
                      </span>
                    ) : isSelected ? (
                      <div className="bg-indigo-600 p-0.5 rounded-full shrink-0">
                        <CheckCircle className="h-3.5 w-3.5 text-white" />
                      </div>
                    ) : null}
                  </div>
                  <p className={`text-[10px] leading-relaxed ${isSelected ? "text-indigo-800/70" : "text-slate-500"}`}>
                    {std.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Free Plan Info Banner */}
        {!isPro && (
          <div className="flex items-start gap-3 bg-indigo-50/40 border border-indigo-100 rounded-xl p-3.5 text-[11px] text-slate-600">
            <Info className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-indigo-900 font-semibold text-xs mb-0.5">Free Plan — GDPR only</p>
              <p className="leading-relaxed text-slate-600">
                <button type="button" onClick={onUpgradeClick} className="text-indigo-600 font-bold underline underline-offset-2 hover:text-indigo-700 cursor-pointer">Upgrade to Pro</button>
                {" "}to unlock CCPA, HIPAA, SOC 2, WCAG & COPPA — plus PDF exports and scheduled monitoring.
              </p>
            </div>
          </div>
        )}

        {/* Scan Button */}
        <div className="pt-1">
          <button
            type="submit"
            disabled={isScanning || !url}
            id="start-scan-btn"
            className={`w-full py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2.5 ${
              isScanning
                ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                : "bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 cursor-pointer"
            }`}
          >
            {isScanning ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                Auditing domain posture…
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                Run Compliance Audit
              </>
            )}
          </button>
        </div>
      </form>

      {/* Live scan progress */}
      {isScanning && (
        <div className="mt-6 border border-slate-200 bg-slate-50/60 rounded-xl overflow-hidden animate-fade-in shadow-sm">
          {/* Header row */}
          <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between">
            <span className="text-[10px] text-slate-700 font-semibold uppercase tracking-wider flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-ping" />
              Scanning — {standard} Framework
            </span>
            <span className="text-[10px] text-indigo-600 font-mono font-bold">{progress}%</span>
          </div>

          {/* Progress bar */}
          <div className="px-4 pt-3 pb-1">
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-700 ease-out progress-bar-shine relative overflow-hidden"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Log stream */}
          <div className="p-4 text-[11px] text-slate-700 space-y-2 max-h-44 overflow-y-auto">
            {SCAN_STEPS.slice(0, stepIndex + 1).map((step, idx) => (
              <div key={idx} className="flex items-start gap-2.5 leading-relaxed">
                {idx < stepIndex ? (
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <Loader2 className="h-3.5 w-3.5 text-indigo-500 shrink-0 mt-0.5 animate-spin" />
                )}
                <span className={idx < stepIndex ? "text-slate-500 font-light" : "text-indigo-900 font-semibold"}>
                  {step.msg}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
