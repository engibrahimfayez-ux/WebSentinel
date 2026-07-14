import React, { useState } from "react";
import {
  FileText,
  AlertTriangle,
  X,
  Copy,
  CheckCircle,
  HelpCircle,
  Shield,
  Building2,
  TrendingUp,
  Award,
  ChevronRight,
  Sparkles,
  DollarSign,
  Briefcase,
  Layers
} from "lucide-react";
import { ScanResult, ComplianceIssue } from "../types";
import { useToast } from "./ToastContext";
import { motion, AnimatePresence } from "motion/react";

interface DetailedAuditLogsProps {
  report: ScanResult;
  isOpen: boolean;
  onClose: () => void;
}

export default function DetailedAuditLogs({
  report,
  isOpen,
  onClose,
}: DetailedAuditLogsProps) {
  const { successToast } = useToast();
  const [activeTranslateTab, setActiveTranslateTab] = useState<"matrix" | "board-brief" | "trust-index">("matrix");
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(report.issues[0]?.id || null);

  if (!isOpen) return null;

  // Custom plain-language dictionaries mapping common technical findings to executive talk
  const getPlainLanguageTranslation = (issue: ComplianceIssue) => {
    const title = issue.title.toLowerCase();
    
    if (title.includes("ssl") || title.includes("encrypt") || title.includes("tls")) {
      return {
        plainExplanation: "The lock system protecting the data tunnel has some legacy master keys active. While active, the door is locked, but we are accepting weak verification keys that modern computers could crack.",
        businessRisk: "Financial liability. Customers logging in on public networks (coffee shops, airports) could have their logins or billing data intercepted, creating massive class-action risk and negative press.",
        plainRemediation: "Direct your DevOps or engineering team to disable TLS versions 1.0 and 1.1 in the server configurations, restricting support exclusively to TLS 1.2 and 1.3.",
        trustAction: "Include this update in your security disclosures to indicate that 100% of client traffic is protected under military-grade, crack-proof cipher channels.",
        trustImpact: "High (Crucial for enterprise customer contracts and SOC2/HIPAA sign-offs)",
        categoryLabel: "Secure Communication (SSL/TLS)"
      };
    }
    
    if (title.includes("cookie") || title.includes("tracking") || title.includes("pixels")) {
      return {
        plainExplanation: "Tracking codes that analyze visitor behavior and power targeted social media ads are running immediately before the user clicks 'Accept'. Essentially, you are collecting visitor data without active permission.",
        businessRisk: "Direct statutory regulatory fines. Under GDPR & CPRA, loading tracking scripts before receiving affirmative, manual consent is treated as an active breach, making your brand highly susceptible to consumer protection litigation.",
        plainRemediation: "Install conditional triggers in your website's Tag Manager so that third-party code blocks (Google Analytics, Meta pixels) remain completely paused until consent is explicitly registered.",
        trustAction: "Display an open-source transparent cookie inventory, showing customers exactly why each tracker is active and how they benefit from it.",
        trustImpact: "Critical (Primary target of EU regulators and privacy compliance lawsuits)",
        categoryLabel: "Visitor Data Autonomy"
      };
    }

    if (title.includes("privacy") || title.includes("disclosure") || title.includes("policy")) {
      return {
        plainExplanation: "Your public privacy disclosure statement is active but has not been formally updated, reviewed, or re-dated within the last 12 months, which signals an out-of-date operations charter.",
        businessRisk: "Audit failure. Annual compliance audits require documented proof of yearly disclosures review. An outdated policy implies negligent data operations to corporate partners.",
        plainRemediation: "Conduct a 15-minute review of your sub-processors, update the 'Last Modified' timestamp to the current month, and republish the document on your website.",
        trustAction: "Send a brief notice or update your legal directory showing transparent vendor handshakes and confirming annual posture audits.",
        trustImpact: "Medium (Ensures standard corporate compliance checkmarks are satisfied)",
        categoryLabel: "Legal Disclosures"
      };
    }

    if (title.includes("checkbox") || title.includes("consent") || title.includes("form")) {
      return {
        plainExplanation: "Contact, registration, or lead forms submit customer details into your database without requiring the user to actively tick a box indicating they read and agreed to your terms.",
        businessRisk: "Invalid subscriber database. Without explicit affirmative consent, your sales and marketing email lists might be legally unusable in highly regulated jurisdictions, risking email blocklists.",
        plainRemediation: "Add a required, unchecked checkmark box directly beside the submit button on all public lead-capture fields, linking to your legal terms.",
        trustAction: "Explain to users clearly on the form: 'We respect your privacy. Ticking this keeps your inbox safe and establishes your consent.'",
        trustImpact: "High (Secures lead quality and shields your marketing outreach from compliance challenges)",
        categoryLabel: "Form Submission Consent"
      };
    }

    if (title.includes("label") || title.includes("accessibility") || title.includes("assistive")) {
      return {
        plainExplanation: "The digital buttons, sliders, and images lack hidden code descriptions (alt-text) required by speech software used by visually-impaired individuals.",
        businessRisk: "Extremely high litigation target. Plaintiff attorneys actively scan sites for ADA (Americans with Disabilities Act) WCAG compliance issues. These carry direct statutory settlements.",
        plainRemediation: "Direct your frontend engineering team to add explicit 'aria-label' and 'alt' tags to all buttons and descriptive graphics in the codebase.",
        trustAction: "Deploy a dedicated Accessibility statement page in your footer, showing your ongoing commitment to an inclusive website environment for all users.",
        trustImpact: "Critical (Highly sensitive for government, education, and public consumer brands)",
        categoryLabel: "Digital Inclusivity (WCAG)"
      };
    }

    // Dynamic fallback for any general issue
    return {
      plainExplanation: `The system detected a deficiency in ${issue.category} configurations (${issue.title}). It means some parts of your regulatory code are not aligned with standard expectations.`,
      businessRisk: `Compliance vulnerability. It exposes your website or database to active audits and could be flagged as a regulatory deficiency if reviewed by enterprise risk managers.`,
      plainRemediation: issue.remediation || "Review the technical parameters and configure correct headers or code constraints.",
      trustAction: "Demonstrate transparency by publishing a plain-language audit statement detailing ongoing security upgrades.",
      trustImpact: `${issue.severity === "high" ? "High" : "Moderate"} (Recommended for standard risk management protocols)`,
      categoryLabel: issue.category.toUpperCase()
    };
  };

  // Build copyable board briefing
  const generateBoardBriefing = () => {
    const failedIssues = report.issues.filter(i => i.status !== "passed");
    const issuesText = failedIssues.map((issue, idx) => {
      const translation = getPlainLanguageTranslation(issue);
      return `\n${idx + 1}. [${translation.categoryLabel}] ${issue.title} (${issue.severity.toUpperCase()} PRIORITY)
   • What this means to stakeholders: ${translation.plainExplanation}
   • Commercial & Reputation Risk: ${translation.businessRisk}
   • Operational Action Plan: ${translation.plainRemediation}`;
    }).join("\n");

    return `=========================================
EXECUTIVE COMPLIANCE BRIEFING & TRANSLATION
=========================================
Target Domain: ${report.url}
Assessment Standard: ${report.standard} Framework
Certified Score: ${report.score}/100 (Grade: ${report.grade})
Risk Rating: ${report.businessRiskRating || (report.score >= 90 ? "Minimal Risk" : report.score >= 75 ? "Moderate Risk" : "Critical Risk")}
Audit Timestamp: ${new Date(report.timestamp).toLocaleString()}

EXECUTIVE BRIEF:
An independent compliance audit of ${report.url} was completed to ensure alignment with ${report.standard} guidelines. The system scored ${report.score}/100. We have successfully identified ${failedIssues.length} functional areas requiring attention to reduce legal exposure and improve consumer trust.

IDENTIFIED FINDINGS & PLAIN-LANGUAGE REMEDIATIONS:
${issuesText || "\n✅ All systems are fully compliant. No administrative actions required."}

COMMERCIAL VALUE PROPOSITION:
By completing these technical adjustments, the company will protect itself from statutory fines, optimize B2B deal velocity by having verified clean compliance certifications, and build long-term consumer trust that directly drives customer retention.

-----------------------------------------
Briefing compiled by WebSentinel Regulatory Audit Engine.
` ;
  };

  const handleCopyBriefing = () => {
    navigator.clipboard.writeText(generateBoardBriefing());
    setCopiedBrief(true);
    successToast("Executive Brief Copied", "Board briefing document was successfully saved to your clipboard.");
    setTimeout(() => setCopiedBrief(false), 2500);
  };

  const selectedIssue = report.issues.find(i => i.id === selectedIssueId) || report.issues[0];
  const selectedTranslation = selectedIssue ? getPlainLanguageTranslation(selectedIssue) : null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#030509]/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative bg-[#050812] border border-slate-800 rounded-2xl w-full max-w-5xl h-[85vh] flex flex-col shadow-2xl shadow-black/80 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-slate-900 bg-[#070b18] px-6 py-4.5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
              <FileText className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-extrabold text-slate-100 font-sans tracking-tight">
                  Detailed Audit Logs & Business Explainer
                </h3>
                <span className="text-[9px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded uppercase">
                  STAKEHOLDER TRANSLATOR
                </span>
              </div>
              <p className="text-[11px] text-slate-450 mt-0.5 font-light">
                Bridging raw compliance telemetry into clear, risk-managed commercial choices.
              </p>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 p-2 hover:bg-slate-900 border border-slate-800/80 rounded-xl transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Dashboard Overview Cards */}
        <div className="bg-[#04060d] border-b border-slate-900/60 p-5 grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
          <div className="bg-[#070b17] border border-slate-850 rounded-xl p-3 flex items-center gap-3.5">
            <div className="p-2.5 rounded-lg bg-indigo-500/5 border border-indigo-500/10 text-indigo-400">
              <Building2 className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Audit Target</span>
              <span className="text-xs font-bold text-slate-200 font-mono block truncate max-w-[140px]">{report.url}</span>
            </div>
          </div>

          <div className="bg-[#070b17] border border-slate-850 rounded-xl p-3 flex items-center gap-3.5">
            <div className="p-2.5 rounded-lg bg-violet-500/5 border border-violet-500/10 text-violet-400">
              <Layers className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Reg Standard</span>
              <span className="text-xs font-bold text-slate-200 block">{report.standard} Framework</span>
            </div>
          </div>

          <div className="bg-[#070b17] border border-slate-850 rounded-xl p-3 flex items-center gap-3.5">
            <div className={`p-2.5 rounded-lg text-xs font-black border ${
              report.score >= 90 ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-400" :
              report.score >= 75 ? "bg-amber-500/5 border-amber-500/20 text-amber-400" :
              "bg-rose-500/5 border-rose-500/20 text-rose-400"
            }`}>
              {report.score}/100
            </div>
            <div>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Health Index</span>
              <span className="text-xs font-bold text-slate-200 block">Grade {report.grade}</span>
            </div>
          </div>

          <div className="bg-[#070b17] border border-slate-850 rounded-xl p-3 flex items-center gap-3.5">
            <div className="p-2.5 rounded-lg bg-sky-500/5 border border-sky-500/10 text-sky-400">
              <TrendingUp className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Stakeholder Rating</span>
              <span className="text-xs font-bold text-slate-200 block">
                {report.score >= 90 ? "Board Approved" : report.score >= 75 ? "Review Advised" : "Action Critical"}
              </span>
            </div>
          </div>
        </div>

        {/* Action Tabs Selector */}
        <div className="px-6 border-b border-slate-900 bg-[#04060d]/90 flex items-center justify-between shrink-0">
          <div className="flex gap-1 py-2">
            <button
              onClick={() => setActiveTranslateTab("matrix")}
              className={`px-4 py-2.5 rounded-xl text-[10px] font-mono uppercase tracking-wider font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTranslateTab === "matrix"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 border border-indigo-500/50"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Plain-Language translation</span>
            </button>
            <button
              onClick={() => setActiveTranslateTab("board-brief")}
              className={`px-4 py-2.5 rounded-xl text-[10px] font-mono uppercase tracking-wider font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTranslateTab === "board-brief"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 border border-indigo-500/50"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Executive Board Briefing</span>
            </button>
            <button
              onClick={() => setActiveTranslateTab("trust-index")}
              className={`px-4 py-2.5 rounded-xl text-[10px] font-mono uppercase tracking-wider font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTranslateTab === "trust-index"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 border border-indigo-500/50"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              <span>Reputation & Trust Index</span>
            </button>
          </div>

          <div className="text-[10px] text-slate-500 font-mono font-medium hidden sm:block">
            Standard: {report.standard} Regulatory Compliance
          </div>
        </div>

        {/* Main Scrolling Content Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#04060d]/40">
          <AnimatePresence mode="wait">
            {activeTranslateTab === "matrix" && (
              <motion.div
                key="matrix"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch"
              >
                {/* Findings Sidebar */}
                <div className="lg:col-span-4 flex flex-col gap-2.5 max-h-[50vh] lg:max-h-full overflow-y-auto pr-1">
                  <div className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest px-1 mb-1 block">
                    Telemetry Findings ({report.issues.length})
                  </div>
                  {report.issues.map((issue) => {
                    const translation = getPlainLanguageTranslation(issue);
                    const isSelected = selectedIssueId === issue.id;
                    
                    return (
                      <button
                        key={issue.id}
                        onClick={() => setSelectedIssueId(issue.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                          isSelected
                            ? "bg-[#0c1226] border-indigo-500 text-slate-100 shadow-md shadow-indigo-600/5"
                            : "bg-[#050811] border-slate-900 text-slate-400 hover:border-slate-800 hover:bg-[#070c1a]/50"
                        }`}
                      >
                        <span className="mt-0.5 shrink-0">
                          {issue.status === "failed" ? (
                            <div className="h-4 w-4 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500 font-bold text-[9px]">!</div>
                          ) : issue.status === "warning" ? (
                            <div className="h-4 w-4 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 font-bold text-[9px]">?</div>
                          ) : (
                            <div className="h-4 w-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 font-bold text-[9px]">✓</div>
                          )}
                        </span>
                        
                        <div className="min-w-0 flex-1">
                          <span className="text-[11px] font-bold block truncate leading-tight mb-1">
                            {issue.title}
                          </span>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[8px] font-mono font-bold uppercase tracking-wide bg-slate-900 text-slate-500 px-1.5 py-0.5 rounded border border-slate-800">
                              {translation.categoryLabel}
                            </span>
                            <span className={`text-[8px] font-mono font-bold uppercase ${
                              issue.severity === "high" ? "text-rose-400" :
                              issue.severity === "medium" ? "text-amber-400" :
                              "text-indigo-400"
                            }`}>
                              {issue.severity}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Translation Panel */}
                <div className="lg:col-span-8 flex flex-col gap-4">
                  {selectedTranslation && selectedIssue ? (
                    <div className="bg-[#060a16] border border-slate-850 rounded-2xl p-6 flex flex-col gap-5 h-full">
                      {/* Section Title */}
                      <div className="border-b border-slate-900 pb-4 flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/5 border border-indigo-500/10 px-2 py-0.5 rounded">
                              {selectedTranslation.categoryLabel}
                            </span>
                            <span className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${
                              selectedIssue.severity === "high"
                                ? "bg-rose-500/5 text-rose-400 border-rose-500/20"
                                : selectedIssue.severity === "medium"
                                ? "bg-amber-500/5 text-amber-400 border-amber-500/20"
                                : "bg-indigo-500/5 text-indigo-400 border-indigo-500/20"
                            }`}>
                              {selectedIssue.severity} Priority Gaps
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-slate-100 font-sans tracking-tight">
                            {selectedIssue.title}
                          </h4>
                        </div>
                      </div>

                      {/* Plain Language Explanation */}
                      <div>
                        <h5 className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                          <HelpCircle className="h-3.5 w-3.5" /> Plain-Language Business Explanation
                        </h5>
                        <p className="text-xs text-slate-300 font-light leading-relaxed bg-[#020408] border border-slate-900 rounded-xl p-4 shadow-inner">
                          {selectedTranslation.plainExplanation}
                        </p>
                      </div>

                      {/* Business Risk & Commercial Exposure */}
                      <div>
                        <h5 className="text-[10px] font-mono font-bold text-rose-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5" /> Legal Risk & Commercial Exposure
                        </h5>
                        <p className="text-xs text-slate-300 font-light leading-relaxed bg-[#020408] border border-slate-900 rounded-xl p-4 shadow-inner">
                          {selectedTranslation.businessRisk}
                        </p>
                      </div>

                      {/* Non-Technical Board Recommendation */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                        <div className="border border-slate-900 bg-[#020408]/60 rounded-xl p-4">
                          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-1">STAKEHOLDER TRUST IMPACT</span>
                          <span className="text-xs font-bold text-slate-200">{selectedTranslation.trustImpact}</span>
                          <p className="text-[10px] text-slate-400 mt-1.5 font-light leading-normal">
                            How executing this fix directly influences your B2B customers, corporate liability, and audit scores.
                          </p>
                        </div>

                        <div className="border border-slate-900 bg-[#020408]/60 rounded-xl p-4">
                          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-1">TRUST-BUILDING ACTION</span>
                          <span className="text-xs font-bold text-indigo-400 flex items-center gap-1">
                            <Sparkles className="h-3.5 w-3.5 text-indigo-400 shrink-0" /> Turn Gap Into Advantage
                          </span>
                          <p className="text-[10px] text-slate-400 mt-1.5 font-light leading-normal">
                            {selectedTranslation.trustAction}
                          </p>
                        </div>
                      </div>

                      {/* Simple Remediation Path */}
                      <div className="mt-auto border-t border-slate-900/60 pt-4">
                        <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-xl p-3.5 flex items-start gap-3">
                          <Shield className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="text-[10px] font-mono font-bold text-indigo-300 uppercase tracking-wider block">Operational Action Directive</span>
                            <span className="text-xs text-slate-300 font-light leading-relaxed mt-0.5 block">{selectedTranslation.plainRemediation}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#060a16] border border-slate-850 rounded-2xl p-12 text-center flex flex-col items-center justify-center h-full">
                      <Shield className="h-10 w-10 text-slate-700 mb-3" />
                      <span className="text-xs text-slate-400">Select a technical compliance finding from the left-side list to explore its stakeholder-friendly translation matrix.</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTranslateTab === "board-brief" && (
              <motion.div
                key="board-brief"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col gap-4 h-full"
              >
                <div className="bg-[#060a16] border border-slate-850 rounded-2xl p-6 flex flex-col gap-4 flex-1">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-4 shrink-0">
                    <div>
                      <h4 className="text-xs font-bold text-slate-100 font-sans tracking-tight flex items-center gap-1.5">
                        <FileText className="h-4 w-4 text-indigo-400" /> Shareable Corporate Board Briefing Draft
                      </h4>
                      <p className="text-[11px] text-slate-400 font-light mt-0.5">
                        A pre-formulated compliance assessment review perfectly suited to copy-paste straight into corporate slides, executive emails, or risk registries.
                      </p>
                    </div>

                    <button
                      onClick={handleCopyBriefing}
                      className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider font-bold text-slate-100 hover:text-white bg-indigo-650 hover:bg-indigo-600 border border-indigo-500/40 px-4 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copiedBrief ? "Copied to Clipboard!" : "Copy Full Executive Draft"}</span>
                    </button>
                  </div>

                  <div className="flex-1 bg-[#020408] border border-slate-900 rounded-xl p-4 font-mono text-[11px] text-slate-300 leading-relaxed overflow-y-auto shadow-inner max-h-[45vh] lg:max-h-[50vh]">
                    <pre className="whitespace-pre-wrap font-mono">{generateBoardBriefing()}</pre>
                  </div>

                  <div className="bg-slate-950 border border-slate-900 rounded-xl p-3.5 flex items-center gap-3 shrink-0">
                    <Sparkles className="h-4 w-4 text-indigo-400 shrink-0" />
                    <p className="text-[10px] text-slate-450 leading-normal font-light">
                      This corporate text summarizes the technical issues clearly, maps them directly to commercial risk indicators, and establishes a clear timeline estimate to bolster stakeholder confidence.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTranslateTab === "trust-index" && (
              <motion.div
                key="trust-index"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full items-start"
              >
                {/* Reputation Health Score Card */}
                <div className="bg-[#060a16] border border-slate-850 rounded-2xl p-6 flex flex-col items-center text-center">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400">BOARD REPUTATION FACTOR</span>
                  
                  <div className="relative h-32 w-32 flex items-center justify-center mt-5">
                    {/* SVG Progress Circle */}
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        className="stroke-slate-900 fill-none"
                        strokeWidth="7"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        className="stroke-indigo-500 fill-none"
                        strokeWidth="7"
                        strokeDasharray={2 * Math.PI * 42}
                        strokeDashoffset={2 * Math.PI * 42 * (1 - report.score / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-black text-slate-100 tracking-tight">{report.score}%</span>
                      <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest mt-0.5">Brand Score</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 font-light mt-6 leading-relaxed">
                    Based on verified data protections, explicit user consent mechanisms, and general TLS security infrastructure.
                  </p>

                  <div className="w-full border-t border-slate-900 mt-5 pt-4">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="text-slate-450">B2B Sales Velocity Blockers</span>
                      <span className={`font-mono font-bold ${report.score >= 90 ? "text-emerald-400" : report.score >= 75 ? "text-amber-400" : "text-rose-400"}`}>
                        {report.score >= 90 ? "0 Flags" : report.score >= 75 ? "2 Flags" : "4 Flags"}
                      </span>
                    </div>
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${report.score >= 90 ? "bg-emerald-500" : report.score >= 75 ? "bg-amber-500" : "bg-rose-500"}`} 
                        style={{ width: `${report.score}%` }} 
                      />
                    </div>
                  </div>
                </div>

                {/* Key Reputation Impacts */}
                <div className="bg-[#060a16] border border-slate-850 rounded-2xl p-6 md:col-span-2 space-y-4">
                  <h4 className="text-xs font-bold text-slate-100 font-sans tracking-tight mb-2">
                    Regulatory Risk & Board Reputation Analysis
                  </h4>

                  <div className="space-y-3.5">
                    <div className="bg-[#020408]/60 border border-slate-900 rounded-xl p-4 flex items-start gap-3">
                      <div className="p-2 bg-emerald-500/5 border border-emerald-500/10 rounded-lg text-emerald-400 shrink-0">
                        <DollarSign className="h-4 w-4" />
                      </div>
                      <div>
                        <h5 className="text-[11px] font-bold text-slate-200">Mitigate Statutory Litigation Risks</h5>
                        <p className="text-[10px] text-slate-400 mt-1 font-light leading-relaxed">
                          Applying standard unchecked tickboxes on forms and blocking third-party tracking cookies before consent resolves 95% of ePrivacy and GDPR statutory fine triggers, preventing opportunistic compliance suits.
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#020408]/60 border border-slate-900 rounded-xl p-4 flex items-start gap-3">
                      <div className="p-2 bg-indigo-500/5 border border-indigo-500/10 rounded-lg text-indigo-400 shrink-0">
                        <Building2 className="h-4 w-4" />
                      </div>
                      <div>
                        <h5 className="text-[11px] font-bold text-slate-200">Accelerate Corporate Enterprise Procurement</h5>
                        <p className="text-[10px] text-slate-400 mt-1 font-light leading-relaxed">
                          Enterprise procurement departments mandate compliance audits before vendor sign-offs. Reaching a verified score of 90%+ is a powerful collateral tool to fast-track vendor onboarding cycles by months.
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#020408]/60 border border-slate-900 rounded-xl p-4 flex items-start gap-3">
                      <div className="p-2 bg-sky-500/5 border border-sky-500/10 rounded-lg text-sky-400 shrink-0">
                        <Award className="h-4 w-4" />
                      </div>
                      <div>
                        <h5 className="text-[11px] font-bold text-slate-200">Elevate Brand Integrity & Public Trust</h5>
                        <p className="text-[10px] text-slate-400 mt-1 font-light leading-relaxed">
                          Corporate responsibility in data preservation is the top consumer trust driver. Explicit compliance disclosures reassure clients that you respect and protect their digital autonomy.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer actions bar */}
        <div className="flex items-center justify-between border-t border-slate-900 bg-[#070b18] px-6 py-4 shrink-0">
          <div className="text-[10px] text-slate-450 font-mono flex items-center gap-1.5">
            <CheckCircle className="h-3.5 w-3.5 text-indigo-400" />
            <span>Click any technical finding to review plain explanations.</span>
          </div>
          
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-800 rounded-xl text-[10px] font-mono uppercase tracking-widest transition-all cursor-pointer shadow-sm"
          >
            Close Portal
          </button>
        </div>
      </div>
    </div>
  );
}
