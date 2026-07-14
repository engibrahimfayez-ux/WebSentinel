import React, { useState } from "react";
import { FileText, Download, CheckCircle, PlayCircle, Settings, Shield } from "lucide-react";
import { useToast } from "./ToastContext";

export default function PolicyGenerator() {
  const { successToast } = useToast();
  const [activePolicy, setActivePolicy] = useState<"privacy" | "terms" | "dpa">("privacy");
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      successToast("Policy Generated", `Your standard ${activePolicy.toUpperCase()} document is ready for download.`);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-violet-50 border border-violet-100 rounded-xl text-violet-600 shrink-0">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Legal Policy Generator</h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed max-w-2xl">
              Dynamically draft robust, jurisdiction-aware legal documents based on your organization's data footprint. Keep your public privacy notices up to date with the latest regulatory changes.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-2">
          {[
            { id: "privacy", name: "Privacy Policy", desc: "GDPR & CCPA compliant data disclosure" },
            { id: "terms", name: "Terms of Service", desc: "Standard SaaS liability terms" },
            { id: "dpa", name: "Data Processing Agreement", desc: "For B2B sub-processor compliance" }
          ].map((doc) => (
            <button
              key={doc.id}
              onClick={() => setActivePolicy(doc.id as any)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                activePolicy === doc.id
                  ? "bg-violet-50 border-violet-200 shadow-sm"
                  : "bg-white border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`font-bold text-sm ${activePolicy === doc.id ? "text-violet-900" : "text-slate-700"}`}>
                  {doc.name}
                </span>
                {activePolicy === doc.id && <CheckCircle className="h-4 w-4 text-violet-600" />}
              </div>
              <p className={`text-xs mt-1 ${activePolicy === doc.id ? "text-violet-600/80" : "text-slate-500"}`}>
                {doc.desc}
              </p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)] flex flex-col justify-center items-center text-center min-h-[400px]">
          <div className="p-4 bg-slate-50 rounded-full border border-slate-100 mb-4">
            <Settings className={`h-8 w-8 text-slate-400 ${generating ? "animate-spin text-violet-500" : ""}`} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">
            {generating ? "Drafting Document..." : `Configure ${activePolicy.toUpperCase()} Document`}
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto mb-8">
            Our AI legal engine will assemble a comprehensive policy tailored to your account's scanned data integrations and geographic targets.
          </p>

          <div className="flex gap-4">
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-widest transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {generating ? "Processing..." : "Generate Draft"}
              <PlayCircle className="h-4 w-4" />
            </button>
            <button
              className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-6 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-widest transition-all shadow-sm"
            >
              <Download className="h-4 w-4" /> Export Last
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
