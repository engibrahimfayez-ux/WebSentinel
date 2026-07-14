import React, { useState } from "react";
import { Shield, Code, CheckCircle, Copy, Check, Globe, Layout, Smartphone } from "lucide-react";
import { useToast } from "./ToastContext";

export default function ConsentManager() {
  const { successToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [bannerStyle, setBannerStyle] = useState<"bottom" | "modal" | "top">("bottom");
  const [primaryColor, setPrimaryColor] = useState("#4f46e5"); // indigo-600

  const generateSnippet = () => {
    return `<script>
  window.WebSentinelConsent = {
    position: "${bannerStyle}",
    theme: "${primaryColor}",
    cookiePolicyUrl: "/privacy",
    onConsent: function(preferences) {
      console.log("Consent recorded:", preferences);
      // Load your tracking scripts here
    }
  };
</script>
<script src="https://cdn.websentinel.app/consent.js" async></script>`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateSnippet());
    setCopied(true);
    successToast("Snippet Copied", "Consent banner snippet copied to clipboard.");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-600 shrink-0">
            <Globe className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Universal Consent Manager</h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed max-w-2xl">
              Generate a GDPR & CCPA compliant cookie consent banner. Embed this lightweight script into the <code>&lt;head&gt;</code> of your website to automatically collect user consent before firing tracking pixels.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Banner Customization Settings */}
        <div className="lg:col-span-1 bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_8px_30px_rgba(15,23,42,0.02)] space-y-6">
          <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest border-b border-slate-100 pb-3">Banner Settings</h3>
          
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 block">Banner Position</label>
            <div className="grid grid-cols-3 gap-2">
              {(["bottom", "top", "modal"] as const).map((style) => (
                <button
                  key={style}
                  onClick={() => setBannerStyle(style)}
                  className={`py-2 px-3 rounded-lg border text-xs font-semibold capitalize transition-all ${
                    bannerStyle === style ? "bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 block">Primary Brand Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="h-10 w-16 p-1 bg-white border border-slate-200 rounded-lg cursor-pointer"
              />
              <span className="text-xs font-mono text-slate-500">{primaryColor.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* Preview & Code snippet */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-0 shadow-[0_8px_30px_rgba(15,23,42,0.02)] overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-100 px-5 py-3 flex items-center justify-between">
              <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Code className="h-4 w-4" /> Integration Snippet
              </h3>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy Code"}
              </button>
            </div>
            <div className="p-5 bg-slate-900 overflow-x-auto">
              <pre className="text-xs font-mono text-slate-300">
                <code>{generateSnippet()}</code>
              </pre>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-2xl p-5">
             <div className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Automated Consent Ledger</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Once installed, our global Edge network will automatically capture and cryptographically log consent choices for each unique visitor, shielding you from CPRA and GDPR auditing requests.
                  </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
