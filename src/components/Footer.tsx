import React from "react";
import { Scale, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-100 px-6 py-8 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-2.5">
            <Scale className="h-4 w-4 text-slate-500" />
            <h3 className="text-xs font-bold text-slate-700 tracking-wider uppercase font-mono">
              Legal Guardrail & Disclaimers
            </h3>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            WebSentinel provides automated compliance scanning for informational purposes only and does not constitute formal legal counsel. Compliance statuses and suggestions reflect technical guidelines (e.g., GDPR Article 32, CCPA Section 1798) and are not certified legal counsels. No attorney-client relationships are established. Always conduct full code reviews and consult certified regulatory legal advisors before implementing security remediation protocols. Users are responsible for all regulatory filings.
          </p>
        </div>

        <div className="flex flex-col gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-indigo-600" />
            <span className="text-xs font-semibold text-slate-700 font-mono">WebSentinel Audit Node ACTIVE</span>
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            © {new Date().getFullYear()} WebSentinel Inc. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
