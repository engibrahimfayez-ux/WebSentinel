import React, { useState } from "react";
import {
  Download,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Code,
  Copy,
  ChevronDown,
  ChevronUp,
  Filter,
  ShieldCheck,
  Calendar,
  Lock,
  FileText,
  AlertCircle,
  TrendingUp,
  CheckSquare,
  Square,
  HelpCircle,
  Briefcase,
  Shield,
} from "lucide-react";
import { ScanResult, SubscriptionStatus, ComplianceIssue } from "../types";
import DetailedAuditLogs from "./DetailedAuditLogs";

interface ReportViewerProps {
  report: ScanResult;
  subscription: SubscriptionStatus;
  onUpgradeClick: () => void;
}

export default function ReportViewer({
  report,
  subscription,
  onUpgradeClick,
}: ReportViewerProps) {
  const [filterSeverity, setFilterSeverity] = useState<"all" | "high" | "medium" | "low">("all");
  const [expandedIssues, setExpandedIssues] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeIssueTab, setActiveIssueTab] = useState<Record<string, "business" | "technical">>({});
  const [isAuditLogsOpen, setIsAuditLogsOpen] = useState<boolean>(false);

  const toggleExpand = (id: string) => {
    setExpandedIssues((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyRemediation = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const [pdfLoading, setPdfLoading] = useState(false);

  const handleDownloadPDF = async () => {
    if (subscription.tier !== "pro") {
      onUpgradeClick();
      return;
    }
    setPdfLoading(true);
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const margin = 18;
      const cw = pageW - margin * 2;
      let y = 0;

      const checkPage = (need: number) => {
        if (y + need > pageH - 14) { doc.addPage(); y = margin; }
      };

      // ── Dark header band ─────────────────────────────────────────────
      doc.setFillColor(13, 21, 37);
      doc.rect(0, 0, pageW, 36, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(16); doc.setFont("helvetica", "bold");
      doc.text("WebSentinel", margin, 16);
      doc.setFontSize(7); doc.setFont("helvetica", "normal");
      doc.setTextColor(148, 163, 184);
      doc.text("COMPLIANCE INTELLIGENCE PLATFORM", margin, 23);
      doc.setTextColor(200, 210, 230);
      doc.setFontSize(8);
      doc.text(`Audit Report — ${report.url}`, pageW - margin, 14, { align: "right" });
      doc.text(new Date(report.timestamp).toLocaleString(), pageW - margin, 22, { align: "right" });
      y = 44;

      // ── Score card ───────────────────────────────────────────────────
      const sc = report.score;
      const scoreRgb: [number,number,number] = sc >= 80 ? [16,185,129] : sc >= 60 ? [245,158,11] : [239,68,68];
      doc.setFillColor(248, 250, 252); doc.setDrawColor(226, 232, 240);
      doc.roundedRect(margin, y, cw, 30, 2, 2, "FD");
      doc.setFontSize(28); doc.setFont("helvetica", "bold");
      doc.setTextColor(...scoreRgb);
      doc.text(`${sc}`, margin + 10, y + 20);
      doc.setFontSize(10); doc.setTextColor(148,163,184);
      doc.text("/100", margin + 26, y + 20);
      doc.setTextColor(15, 23, 42); doc.setFontSize(9); doc.setFont("helvetica", "bold");
      doc.text(`Standard: ${report.standard}`, margin + 55, y + 10);
      doc.text(`Grade: ${report.grade}`, margin + 55, y + 18);
      doc.text(`Risk: ${report.businessRiskRating || "Moderate Risk"}`, margin + 55, y + 26);
      const issueTotal = report.issues?.length || 0;
      const critCount  = report.issues?.filter(i => i.severity === "high").length || 0;
      doc.text(`Issues: ${issueTotal}`, margin + 120, y + 10);
      doc.text(`Critical: ${critCount}`, margin + 120, y + 18);
      doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(100,116,139);
      doc.text(`Scanned: ${new Date(report.timestamp).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}`, margin + 120, y + 26);
      y += 38;

      // ── Section title ────────────────────────────────────────────────
      doc.setFontSize(11); doc.setFont("helvetica","bold"); doc.setTextColor(15,23,42);
      doc.text("Compliance Issues & Remediation Plan", margin, y);
      y += 3;
      doc.setLineWidth(0.4); doc.setDrawColor(226,232,240);
      doc.line(margin, y, pageW - margin, y);
      y += 6;

      // ── Issue rows ───────────────────────────────────────────────────
      (report.issues || []).forEach((issue, idx) => {
        const titleLines = doc.splitTextToSize(issue.title, cw - 24);
        const descLines  = doc.splitTextToSize(issue.description || "", cw - 10);
        const remText    = (issue.remediation || "").substring(0, 260);
        const remLines   = doc.splitTextToSize(remText, cw - 10);
        const blockH     = 7 + titleLines.length * 4.5 + descLines.length * 3.8 + remLines.length * 3.8 + 12;
        checkPage(blockH);

        // Severity pill
        const sevRgb: [number,number,number] = issue.severity === "high" ? [239,68,68] : issue.severity === "medium" ? [245,158,11] : [100,116,139];
        doc.setFillColor(...sevRgb);
        doc.roundedRect(margin, y, 16, 4.5, 1, 1, "F");
        doc.setTextColor(255,255,255); doc.setFontSize(6); doc.setFont("helvetica","bold");
        doc.text(issue.severity.toUpperCase(), margin + 8, y + 3.2, { align:"center" });

        // Category
        doc.setTextColor(99,102,241); doc.setFontSize(6.5);
        doc.text((issue.category || "").toUpperCase(), pageW - margin, y + 3.2, { align:"right" });

        y += 7;
        doc.setTextColor(15,23,42); doc.setFontSize(8.5); doc.setFont("helvetica","bold");
        doc.text(titleLines, margin, y);
        y += titleLines.length * 4.5 + 1;

        doc.setTextColor(71,85,105); doc.setFontSize(7.5); doc.setFont("helvetica","normal");
        doc.text(descLines, margin, y);
        y += descLines.length * 3.8 + 2;

        doc.setTextColor(16,185,129); doc.setFontSize(6.5); doc.setFont("helvetica","bold");
        doc.text("REMEDIATION:", margin, y);
        y += 4;
        doc.setTextColor(71,85,105); doc.setFontSize(7); doc.setFont("helvetica","normal");
        doc.text(remLines, margin, y);
        y += remLines.length * 3.8 + 5;

        if (idx < (report.issues?.length || 0) - 1) {
          doc.setLineWidth(0.2); doc.setDrawColor(241,245,249);
          doc.line(margin, y - 2, pageW - margin, y - 2);
        }
      });

      // ── Footer on every page ─────────────────────────────────────────
      const totalPages = (doc as any).getNumberOfPages?.() ?? 1;
      for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p);
        doc.setFillColor(248,250,252);
        doc.rect(0, pageH - 11, pageW, 11, "F");
        doc.setLineWidth(0.3); doc.setDrawColor(226,232,240);
        doc.line(0, pageH - 11, pageW, pageH - 11);
        doc.setTextColor(148,163,184); doc.setFontSize(6.5); doc.setFont("helvetica","normal");
        doc.text("WebSentinel — Automated Compliance Intelligence. Not legal counsel.", margin, pageH - 5);
        doc.text(`Page ${p} of ${totalPages}`, pageW - margin, pageH - 5, { align:"right" });
      }

      const hostname = (() => { try { return new URL(report.url).hostname; } catch { return report.url; } })();
      doc.save(`websentinel-${hostname}-${report.standard}.pdf`);
    } catch (err) {
      console.error("PDF generation error:", err);
    } finally {
      setPdfLoading(false);
    }
  };

  const filteredIssues = report.issues.filter((issue) => {
    if (filterSeverity === "all") return true;
    return issue.severity === filterSeverity;
  });

  // Calculate score colors for executive presentation
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-900 border-emerald-200 bg-emerald-50/30";
    if (score >= 75) return "text-amber-900 border-amber-200 bg-amber-50/30";
    return "text-rose-900 border-rose-200 bg-rose-50/30";
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case "Minimal Risk":
        return "bg-emerald-50 text-emerald-800 border-emerald-200/60";
      case "Moderate Risk":
        return "bg-amber-50 text-amber-800 border-amber-200/60";
      default:
        return "bg-rose-50 text-rose-800 border-rose-200/60";
    }
  };

  // Generate dynamic executive details for backwards compatibility
  const businessRiskRating = report.businessRiskRating || (report.score >= 90 ? "Minimal Risk" : report.score >= 75 ? "Moderate Risk" : "Critical Risk");
  
  const executiveSummary = report.executiveSummary || 
    `An independent security and compliance assessment of ${report.url} was completed against the ${report.standard} framework. The portal received a compliance health score of ${report.score}/100, which correlates to a status of ${businessRiskRating}. Key areas have been scanned, revealing outstanding items regarding privacy policy freshness, explicit form consent, and cookie compliance that require prompt resolution to protect client data and prevent legal liability.`;

  // Filter issues that failed or caused warnings to build actionable items for executives
  const executiveActions = report.issues.filter(issue => issue.status !== "passed");

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-[0_12px_40px_-10px_rgba(15,23,42,0.03)] relative animate-fade-in" id="printable-compliance-report">
      {/* Printable CSS */}
      <style>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          #root > div {
            background: white !important;
          }
          #printable-compliance-report {
            border: none !important;
            box-shadow: none !important;
            background: white !important;
            color: black !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .no-print, header, footer, #history-console-sidebar, #start-scan-btn, .action-tabs {
            display: none !important;
          }
          .text-slate-450, .text-slate-500, .text-slate-400 {
            color: #4b5563 !important;
          }
          .bg-slate-950, .bg-slate-900 {
            background-color: #f3f4f6 !important;
            border-color: #e5e7eb !important;
          }
          .text-white {
            color: black !important;
          }
        }
      `}</style>

      {/* Print-Only Header */}
      <div className="hidden print:flex items-center justify-between border-b-2 border-slate-900 pb-6 mb-8">
        <div className="flex items-center gap-3">
          <Shield className="h-8 w-8 text-slate-900" />
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 uppercase">WebSentinel</h1>
            <p className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase mt-1">Certified Regulatory Audit</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-mono font-bold text-slate-700 uppercase">Confidential Document</p>
          <p className="text-[10px] font-mono text-slate-500 mt-1">Prepared on {new Date(report.timestamp).toLocaleString()}</p>
        </div>
      </div>

      {/* Print-Only Target Info */}
      <div className="hidden print:block mb-8">
        <h2 className="text-xl font-black tracking-tight text-slate-900">
          Executive Compliance Briefing: <span className="font-mono text-slate-800 text-lg">{report.url}</span>
        </h2>
        <p className="text-sm text-slate-700 mt-2">
          Security and compliance evaluation mapped to the <strong>{report.standard} Framework</strong>. This report outlines critical regulatory vulnerabilities, technical audit logs, and strategic remediation steps.
        </p>
      </div>

      {/* Report Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border-b border-slate-100 pb-6 mb-6 no-print">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100/80 shadow-sm">
              REGULATORY AUDIT VERIFIED
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
              <Calendar className="h-3 w-3" />
              {new Date(report.timestamp).toLocaleString()}
            </span>
          </div>
          <h2 className="text-xl font-black tracking-tight text-slate-900">
            Compliance Report: <span className="font-mono text-indigo-650 text-lg font-bold">{report.url}</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Certified compliance and security evaluation mapped to the <strong className="text-slate-700 font-semibold">{report.standard} Framework</strong>.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="no-print flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => setIsAuditLogsOpen(true)}
            id="open-audit-logs-btn"
            className="flex items-center gap-2 bg-indigo-700 hover:bg-indigo-600 text-white text-xs font-mono uppercase tracking-widest font-bold px-4 py-2.5 rounded-xl border border-indigo-600 transition-all duration-200 shrink-0 cursor-pointer shadow-sm hover:shadow-md hover:shadow-indigo-500/20"
          >
            <TrendingUp className="h-3.5 w-3.5 text-indigo-200" />
            <span>Detailed Audit Logs</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={pdfLoading}
            id="download-pdf-btn"
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 disabled:cursor-wait text-slate-100 hover:text-white text-xs font-mono uppercase tracking-widest font-bold px-4 py-2.5 rounded-xl border border-slate-700 transition-all duration-200 shrink-0 cursor-pointer shadow-sm"
          >
            {subscription.tier !== "pro" ? (
              <>
                <Lock className="h-3.5 w-3.5 text-amber-500" />
                <span>PDF Audit Export (Pro)</span>
              </>
            ) : pdfLoading ? (
              <>
                <svg className="h-3.5 w-3.5 animate-spin text-slate-300" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                <span>Generating PDF…</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>Export Compliance PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Executive Posture Briefing Section */}
      <div className="mb-8 bg-gradient-to-tr from-slate-50 to-indigo-50/20 border border-slate-200/80 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5 border-b border-slate-200/50 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-600 shrink-0" />
            <h3 className="text-sm font-bold text-slate-950 uppercase tracking-wide">
              Executive Posture Briefing
            </h3>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getRiskBadgeColor(businessRiskRating)}`}>
            <AlertCircle className="h-3.5 w-3.5" />
            <span>Risk Status: {businessRiskRating}</span>
          </div>
        </div>

        <p className="text-xs text-slate-700 leading-relaxed font-light mb-5">
          {executiveSummary}
        </p>

        {/* Priority Action Checklists for non-technical stakeholders */}
        <div>
          <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
            <CheckSquare className="h-4 w-4 text-indigo-500" /> Immediate Corporate Action Items ({executiveActions.length})
          </h4>
          
          {executiveActions.length === 0 ? (
            <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50/50 border border-emerald-100 rounded-xl p-3 text-xs">
              <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Your system meets all monitored criteria for the {report.standard} framework. No remediation is required.</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {executiveActions.map((issue) => (
                <div 
                  key={issue.id} 
                  onClick={() => toggleExpand(issue.id)}
                  className="bg-white border border-slate-200/60 rounded-xl p-3 hover:border-indigo-400 transition-all duration-200 cursor-pointer flex items-start gap-2.5 shadow-sm hover:shadow"
                >
                  <span className="mt-0.5 shrink-0">
                    {issue.severity === "high" ? (
                      <XCircle className="h-4 w-4 text-rose-500" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                    )}
                  </span>
                  <div>
                    <span className="text-[11px] font-bold text-slate-800 hover:text-indigo-600 transition-colors block">
                      {issue.title}
                    </span>
                    <span className="text-[9px] font-mono uppercase font-bold text-slate-400 tracking-wide">
                      {issue.severity} Priority
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Plain Language Stakeholder Explainer Quick Launcher */}
        <div className="mt-5 no-print flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5 bg-white/65 p-4 rounded-xl border border-indigo-100/50 shadow-sm">
          <div className="flex items-start sm:items-center gap-3">
            <span className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100/60 text-indigo-650 shrink-0">
              <Briefcase className="h-4.5 w-4.5" />
            </span>
            <div>
              <h5 className="text-[11px] font-black text-slate-900 tracking-tight">Presenting to Non-Technical Stakeholders?</h5>
              <p className="text-[10px] text-slate-500 font-light mt-0.5 leading-normal">
                Translate raw compliance telemetry into clear risk-managed board recommendation matrices and shareable briefings.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAuditLogsOpen(true)}
            className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 hover:bg-indigo-100/80 px-4 py-2.5 rounded-lg border border-indigo-100/60 transition-all duration-150 cursor-pointer whitespace-nowrap shadow-sm"
          >
            Open Stakeholder Explainer →
          </button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Score Card */}
        <div className={`border rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-inner ${getScoreColor(report.score)}`}>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">Compliance Health Score</span>
          <div className="text-5xl font-black tracking-tighter mt-1.5 text-slate-900">{report.score}</div>
          <div className="text-[10px] font-mono font-bold mt-2 uppercase bg-slate-950 text-slate-100 px-3 py-1 rounded-md border border-slate-800 shadow-sm">
            Standard Grade: {report.grade}
          </div>
          <div className="w-full bg-slate-200/70 h-1.5 rounded-full mt-5 overflow-hidden">
            <div
              className={`h-full ${
                report.score >= 90 ? "bg-emerald-500" : report.score >= 75 ? "bg-amber-500" : "bg-rose-500"
              }`}
              style={{ width: `${report.score}%` }}
            />
          </div>
        </div>

        {/* Checked Standards Metrics Checklist */}
        <div className="bg-[#fbfcfd] border border-slate-200/80 rounded-2xl p-6 md:col-span-2 flex flex-col justify-between">
          <div>
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 mb-4">
              Validated Portal Health Vectors
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {/* SSL */}
              <div className="flex items-center justify-between border-b border-slate-150 pb-2">
                <span className="text-xs text-slate-500">Secure Web Encryption (SSL)</span>
                <span className="text-xs font-mono font-bold text-slate-800 flex items-center gap-1.5">
                  {report.meta.sslValid ? (
                    <>
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-600" /> Active
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3.5 w-3.5 text-rose-500" /> Insecure
                    </>
                  )}
                </span>
              </div>

              {/* Cookie banner */}
              <div className="flex items-center justify-between border-b border-slate-150 pb-2">
                <span className="text-xs text-slate-500">Cookie Permission Banner</span>
                <span className="text-xs font-mono font-bold text-slate-800 flex items-center gap-1.5">
                  {report.meta.cookieBannerDetected ? (
                    <>
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-600" /> Discovered
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-500" /> Missing
                    </>
                  )}
                </span>
              </div>

              {/* Privacy policy */}
              <div className="flex items-center justify-between border-b border-slate-150 pb-2">
                <span className="text-xs text-slate-500">Legal Disclosures (Privacy)</span>
                <span className="text-xs font-mono font-bold text-slate-800 flex items-center gap-1.5">
                  {report.meta.privacyPolicyUrl ? (
                    <>
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-600" /> Validated
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3.5 w-3.5 text-rose-500" /> Missing
                    </>
                  )}
                </span>
              </div>

              {/* Form Explicit Consent */}
              <div className="flex items-center justify-between border-b border-slate-150 pb-2">
                <span className="text-xs text-slate-500">Explicit Form Consent Checks</span>
                <span className="text-xs font-mono font-bold text-slate-800 flex items-center gap-1.5">
                  {report.meta.formConsentValid ? (
                    <>
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-600" /> Compliant
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-500" /> Deficient
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200/60 shadow-sm">
            <ShieldCheck className="h-4.5 w-4.5 text-indigo-600 shrink-0" />
            <span className="text-[10px] text-slate-500 font-mono leading-relaxed">
              Assessment completed and certified under regulatory hashing guidelines.
              {report.meta.emailSent && " A copy of this audit has been dispatched to your administration team."}
            </span>
          </div>
        </div>
      </div>

      {/* Issues List Header & Filter */}
      <div className="no-print flex items-center justify-between gap-4 border-b border-slate-150 pb-4 mb-5">
        <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
          Compliance Findings & Gaps Breakdown ({filteredIssues.length})
        </h3>

        <div className="flex items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-slate-400" />
          <select
            value={filterSeverity}
            onChange={(e: any) => setFilterSeverity(e.target.value)}
            className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-indigo-650 font-mono shadow-sm cursor-pointer"
          >
            <option value="all">All Severities</option>
            <option value="high">High Severity</option>
            <option value="medium">Medium Severity</option>
            <option value="low">Low Severity</option>
          </select>
        </div>
      </div>

      {/* Print-only Header of Issues */}
      <h3 className="hidden print:block text-sm font-bold text-black border-b border-slate-200 pb-2 mb-4">
        Audited Findings & Gaps Breakdown
      </h3>

      {/* Issues List */}
      <div className="space-y-5">
        {filteredIssues.length === 0 ? (
          <div className="text-center py-12 text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
            All audits successfully validated. No compliance breaches found.
          </div>
        ) : (
          filteredIssues.map((issue) => {
            const isExpanded = !!expandedIssues[issue.id];
            const issueTab = activeIssueTab[issue.id] || "business";

            // Fallbacks for business properties if old data objects are scanned
            const bImpact = issue.businessImpact || 
              (issue.severity === "high" 
                ? "High Corporate Risk. This violation breaches strict compliance requirements and could trigger active legal reviews, administrative disputes, or consumer churn due to visible trust failures."
                : "Moderate Business Risk. While not immediately critical, this failure signals weak compliance posture and degrades corporate trust indexes during external security audits.");

            const eSummary = issue.executiveSummary || 
              "Conduct an immediate evaluation of this page layout or backend script. Add explicit user acceptance tags and re-deploy to clear this vulnerability.";

            return (
              <div
                key={issue.id}
                className={`border rounded-xl transition-all duration-250 overflow-hidden ${
                  issue.status === "failed"
                    ? "bg-rose-50/[0.12] border-rose-200/80 hover:shadow-[0_4px_15px_rgba(244,63,94,0.02)]"
                    : issue.status === "warning"
                    ? "bg-amber-50/[0.12] border-amber-200/80 hover:shadow-[0_4px_15px_rgba(245,158,11,0.02)]"
                    : "bg-emerald-50/[0.08] border-emerald-200/80 hover:shadow-[0_4px_15px_rgba(16,185,129,0.02)]"
                }`}
              >
                {/* Accordion Header */}
                <div
                  onClick={() => toggleExpand(issue.id)}
                  className="px-5 py-4 flex items-start justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-start gap-4">
                    {/* Status icon with color matching posture */}
                    <span className="mt-0.5 shrink-0">
                      {issue.status === "failed" ? (
                        <XCircle className="h-5 w-5 text-rose-500" />
                      ) : issue.status === "warning" ? (
                        <AlertTriangle className="h-5 w-5 text-amber-500" />
                      ) : (
                        <CheckCircle className="h-5 w-5 text-emerald-500" />
                      )}
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-bold text-slate-850 font-sans print:text-black">
                          {issue.title}
                        </h4>
                        <span className={`text-[8px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${
                          issue.severity === "high"
                            ? "bg-rose-50 text-rose-700 border-rose-200/60"
                            : issue.severity === "medium"
                            ? "bg-amber-50 text-amber-700 border-amber-200/60"
                            : "bg-indigo-50 text-indigo-700 border-indigo-200/60"
                        }`}>
                          {issue.severity} priority
                        </span>
                        <span className="text-[9px] font-mono text-slate-450 uppercase font-bold tracking-wider">
                          {issue.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed font-light print:text-black">
                        {issue.description}
                      </p>
                    </div>
                  </div>

                  <span className="no-print text-slate-450 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors shrink-0">
                    {isExpanded ? <ChevronUp className="h-4.5 w-4.5" /> : <ChevronDown className="h-4.5 w-4.5" />}
                  </span>
                </div>

                {/* Expanded Section */}
                {(isExpanded || window.matchMedia("print").matches) && (
                  <div className="px-5 pb-5 border-t border-slate-100/80 bg-slate-50/20 pt-4">
                    {/* Selector Tabs (Business vs Tech) */}
                    <div className="no-print action-tabs flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIssueTab(prev => ({ ...prev, [issue.id]: "business" }));
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-bold transition-all ${
                          issueTab === "business"
                            ? "bg-indigo-600 text-white shadow-sm"
                            : "text-slate-500 hover:text-slate-800 bg-white border border-slate-200/80 hover:bg-slate-100"
                        }`}
                      >
                        💼 Executive Brief
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIssueTab(prev => ({ ...prev, [issue.id]: "technical" }));
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-bold transition-all ${
                          issueTab === "technical"
                            ? "bg-slate-900 text-white shadow-sm"
                            : "text-slate-500 hover:text-slate-800 bg-white border border-slate-200/80 hover:bg-slate-100"
                        }`}
                      >
                        💻 Tech Action Protocol
                      </button>
                    </div>

                    {/* Content panels based on selected tab */}
                    <div className={`space-y-3 animate-fade-in ${issueTab === "business" ? "block print:block" : "hidden print:block"}`}>
                      {/* Business Impact Box */}
                      <div className="bg-amber-50/20 border border-amber-200/40 rounded-xl p-4 text-xs">
                        <h5 className="font-mono font-bold text-[10px] uppercase text-amber-800 tracking-wider mb-1">
                          Legal & Commercial Risk Exposure
                        </h5>
                        <p className="text-slate-700 font-light leading-relaxed">
                          {bImpact}
                        </p>
                      </div>
                      {/* Executive Summary of Fix */}
                      <div className="bg-white border border-slate-200/60 rounded-xl p-4 text-xs">
                        <h5 className="font-mono font-bold text-[10px] uppercase text-indigo-700 tracking-wider mb-1">
                          Executive Resolution Summary
                        </h5>
                        <p className="text-slate-700 font-light leading-relaxed">
                          {eSummary}
                        </p>
                        <p className="text-[10px] text-slate-400 font-mono italic mt-2.5">
                          *Resolution can be completed by your development team in approximately 15-30 minutes using the technical guides.
                        </p>
                      </div>
                    </div>

                    <div className={`space-y-3 animate-fade-in ${issueTab === "technical" ? "block print:block mt-0 print:mt-4" : "hidden print:block print:mt-4"}`}>
                      <div className="flex items-center justify-between">
                        <h5 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                          <Code className="h-4 w-4 text-indigo-600" /> Secure Code Remediations
                        </h5>
                        <button
                          onClick={() => copyRemediation(issue.id, issue.remediation)}
                          className="no-print flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider font-bold text-slate-600 hover:text-indigo-600 bg-white hover:bg-indigo-50/30 border border-slate-200 px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer shadow-sm"
                        >
                          <Copy className="h-3 w-3" />
                          <span>{copiedId === issue.id ? "Copied!" : "Copy Code"}</span>
                        </button>
                      </div>

                      <pre className="w-full bg-[#06080d] border border-slate-900 rounded-xl p-4 text-[10px] text-emerald-400 font-mono overflow-x-auto leading-relaxed border-l-2 border-indigo-600 shadow-inner">
                        <code>{issue.remediation}</code>
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <DetailedAuditLogs
        report={report}
        isOpen={isAuditLogsOpen}
        onClose={() => setIsAuditLogsOpen(false)}
      />
    </div>
  );
}
