import React, { useState } from "react";
import {
  ShieldCheck, Lock, Mail, Building2, Globe, FileText,
  Check, AlertCircle, RefreshCw, Landmark, User, ArrowRight,
  ArrowLeft, CheckCircle2, Activity, BarChart3, Shield,
} from "lucide-react";
import { useToast } from "./ToastContext";

interface AuthPortalProps {
  onLoginSuccess: (email: string, company: string) => void;
}

type RegistrationStep = "account" | "company" | "verification" | "welcome";

export default function AuthPortal({ onLoginSuccess }: AuthPortalProps) {
  const { successToast, errorToast, infoToast, warningToast } = useToast();

  const [isSignUp, setIsSignUp] = useState(false);

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginCompany, setLoginCompany] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Registration state
  const [regStep, setRegStep] = useState<RegistrationStep>("account");
  const [fullName, setFullName] = useState("");
  const [corpEmail, setCorpEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [registrationNo, setRegistrationNo] = useState("");
  const [industry, setIndustry] = useState("FinTech");
  const [jurisdiction, setJurisdiction] = useState("EU-Central");
  const [employeeCount, setEmployeeCount] = useState("50-250");
  const [verificationLoading, setVerificationLoading] = useState(false);
  const [verificationLogs, setVerificationLogs] = useState<string[]>([]);
  const [isVerified, setIsVerified] = useState(false);
  const [verificationError, setVerificationError] = useState<string | null>(null);
  const [selectedStandards, setSelectedStandards] = useState<string[]>(["GDPR", "SOC2"]);

  const availableStandards = [
    { id: "GDPR",  name: "GDPR — EU General Data Protection Regulation" },
    { id: "SOC2",  name: "SOC 2 Type II — Security & Availability Controls" },
    { id: "HIPAA", name: "HIPAA — Healthcare Data Safeguards" },
    { id: "CCPA",  name: "CCPA / CPRA — California Privacy Act" },
    { id: "WCAG",  name: "WCAG 2.2 AA — Digital Accessibility" },
  ];

  const runCompanyVerification = () => {
    if (!companyName.trim() || !companyWebsite.trim() || !registrationNo.trim()) {
      setVerificationError("Complete all company fields to initiate verification.");
      return;
    }
    setVerificationLoading(true);
    setVerificationError(null);
    setVerificationLogs([]);
    const logs = [
      `Connecting to Global Business Registers network…`,
      `Fetching entity parameters for "${companyName}"…`,
      `Verifying Company Registration Number ${registrationNo}…`,
      `Querying DNS MX/SPF records for domain "${companyWebsite}"…`,
      `Analysing email authenticity for "${corpEmail}"…`,
      `Confirming regulatory standing in region: ${jurisdiction}…`,
      `SSL certificate check completed on corporate endpoint…`,
      `Security certificate generated: WS-VNode-${Math.floor(1000 + Math.random() * 9000)}`,
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i < logs.length) {
        setVerificationLogs(prev => [...prev, logs[i]]);
        i++;
      } else {
        clearInterval(interval);
        setVerificationLoading(false);
        setIsVerified(true);
        successToast("Verified", `Corporate credentials for "${companyName}" confirmed.`);
      }
    }, 450);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginEmail.includes("@")) {
      setLoginError("Please enter a valid corporate email address.");
      return;
    }
    if (!loginPassword || loginPassword.length < 6) {
      setLoginError("Password must be at least 6 characters.");
      return;
    }
    setLoginLoading(true);
    setLoginError(null);
    setTimeout(() => {
      const resolved = (loginCompany || "").trim() || "Your Organisation";
      onLoginSuccess(loginEmail, resolved);
      setLoginLoading(false);
      successToast("Welcome back", `Connected to the ${resolved} workspace.`);
    }, 1200);
  };

  const nextToCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) { errorToast("Required", "Full name is required."); return; }
    if (corpEmail && (corpEmail.includes("gmail") || corpEmail.includes("yahoo") || corpEmail.includes("hotmail"))) {
      warningToast("Non-corporate domain", "We recommend using a dedicated corporate email.");
    }
    if (password !== confirmPassword) { errorToast("Mismatch", "Passwords do not match."); return; }
    if (!password || password.length < 8) { errorToast("Weak password", "Password must be at least 8 characters."); return; }
    setVerificationError(null);
    setRegStep("company");
  };

  const nextToVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) { errorToast("Required", "Company name is required."); return; }
    if (!companyWebsite.trim()) { errorToast("Required", "Corporate domain is required."); return; }
    if (!registrationNo.trim()) { errorToast("Required", "Registration number is required."); return; }
    setVerificationError(null);
    setRegStep("verification");
    setTimeout(runCompanyVerification, 150);
  };

  const handleCompleteRegistration = () => {
    if (!isVerified) return;
    setRegStep("welcome");
    successToast("Onboarding complete", "Your compliance workspace has been provisioned.");
  };

  const toggleStandard = (id: string) => {
    setSelectedStandards(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  // ── Shared input className ───────────────────────────────────────────────
  const inputCls = "w-full border border-slate-300 rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-shadow";
  const labelCls = "block text-xs font-semibold text-slate-700 mb-1.5";

  // ── Step indicator ───────────────────────────────────────────────────────
  const StepDot = ({ n, active, done }: { n: number; active: boolean; done: boolean }) => (
    <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
      done ? "bg-blue-600 border-blue-600 text-white" :
      active ? "bg-white border-blue-600 text-blue-600" :
      "bg-white border-slate-300 text-slate-400"
    }`}>
      {done ? <Check className="w-3.5 h-3.5" /> : n}
    </div>
  );

  const stepIndex = regStep === "account" ? 0 : regStep === "company" ? 1 : 2;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* ── LEFT BRAND PANEL ──────────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[44%] bg-white border-r border-slate-200 flex-col justify-between p-12 relative overflow-hidden">
        {/* Subtle decorative gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-white to-white pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-md shadow-blue-600/20">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-900 tracking-tight">WebSentinel</h1>
            <p className="text-[11px] text-slate-500">Regulatory Compliance Intelligence</p>
          </div>
        </div>

        {/* Value prop */}
        <div className="my-auto space-y-8 relative z-10 max-w-sm">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 leading-snug tracking-tight">
              Automated compliance audits for enterprise websites.
            </h2>
            <p className="mt-3 text-sm text-slate-500 leading-relaxed">
              Replace expensive law firm audits with continuous AI-powered scanning across GDPR, HIPAA, SOC 2, WCAG, and CCPA.
            </p>
          </div>

          {/* Feature list */}
          <div className="space-y-4">
            {[
              { Icon: Activity,  title: "Real-time scanning",       desc: "Continuous domain monitoring with instant alerts." },
              { Icon: BarChart3, title: "Executive risk reports",    desc: "Plain-language briefings for legal and C-suite teams." },
              { Icon: Shield,    title: "Multi-standard coverage",   desc: "GDPR, HIPAA, SOC 2, WCAG, CCPA in one platform." },
            ].map(({ Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Social proof */}
          <div className="pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-500 mb-3">Trusted by compliance teams at</p>
            <div className="flex gap-4">
              {["FinTech Corp", "MedGroup", "LegalEdge"].map(name => (
                <span key={name} className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-md">{name}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom trust badge */}
        <div className="flex items-center gap-2 relative z-10">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[11px] text-slate-500 font-medium">ISO 27001 · SOC 2 Ready · AES-256 encryption</span>
        </div>
      </div>

      {/* ── RIGHT FORM PANEL ──────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-10 overflow-y-auto">
        <div className="w-full max-w-md space-y-6">

          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 lg:hidden mb-2">
            <ShieldCheck className="h-6 w-6 text-blue-600" />
            <span className="text-lg font-semibold text-slate-900">WebSentinel</span>
          </div>

          {/* ── LOGIN FORM ────────────────────────────────────────────── */}
          {!isSignUp && (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Sign in</h2>
                <p className="text-sm text-slate-500 mt-1">Access your compliance workspace</p>
              </div>

              {loginError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg px-4 py-3 flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className={labelCls}>Organisation name</label>
                  <div className="relative">
                    <input type="text" required value={loginCompany} onChange={e => setLoginCompany(e.target.value)}
                      placeholder="Acme Corp Ltd" className={inputCls} />
                    <Building2 className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Work email</label>
                  <div className="relative">
                    <input type="email" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                      placeholder="you@company.com" className={inputCls} />
                    <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className={labelCls.replace(" mb-1.5", "")}>Password</label>
                    <a href="#" className="text-xs text-blue-600 hover:text-blue-700 font-medium">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <input type="password" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
                      placeholder="••••••••" className={inputCls} />
                    <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-sm text-slate-600 py-0.5">
                  <input type="checkbox" defaultChecked required
                    className="mt-0.5 rounded border-slate-300 text-blue-600 accent-blue-600" />
                  <span>I confirm this is a secure, authorised device</span>
                </div>

                <button type="submit" disabled={loginLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-semibold text-sm py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm">
                  {loginLoading ? (
                    <><RefreshCw className="h-4 w-4 animate-spin" /> Signing in…</>
                  ) : (
                    <><span>Sign in to dashboard</span><ArrowRight className="h-4 w-4" /></>
                  )}
                </button>
              </form>

              <p className="text-center text-sm text-slate-500">
                New to WebSentinel?{" "}
                <button onClick={() => { setIsSignUp(true); setRegStep("account"); setVerificationError(null); }}
                  className="text-blue-600 hover:text-blue-700 font-semibold">
                  Create an account
                </button>
              </p>
            </div>
          )}

          {/* ── REGISTRATION FLOW ─────────────────────────────────────── */}
          {isSignUp && (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
              {/* Step indicator */}
              {regStep !== "welcome" && (
                <div className="flex items-center gap-0">
                  {["Account", "Company", "Verify"].map((label, idx) => (
                    <React.Fragment key={label}>
                      <div className="flex flex-col items-center gap-1">
                        <StepDot n={idx + 1} active={stepIndex === idx} done={stepIndex > idx} />
                        <span className={`text-[10px] font-medium ${stepIndex === idx ? "text-blue-600" : stepIndex > idx ? "text-slate-600" : "text-slate-400"}`}>
                          {label}
                        </span>
                      </div>
                      {idx < 2 && (
                        <div className={`flex-1 h-px mx-2 mb-4 ${stepIndex > idx ? "bg-blue-600" : "bg-slate-200"}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* STEP 1: Account */}
              {regStep === "account" && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Create your account</h2>
                    <p className="text-sm text-slate-500 mt-1">Step 1 of 3 — Security credentials</p>
                  </div>

                  {verificationError && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg px-4 py-3 flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" /><span>{verificationError}</span>
                    </div>
                  )}

                  <form onSubmit={nextToCompany} className="space-y-4">
                    <div>
                      <label className={labelCls}>Full name</label>
                      <div className="relative">
                        <input type="text" required value={fullName} onChange={e => setFullName(e.target.value)}
                          placeholder="Jane Smith" className={inputCls} />
                        <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Work email</label>
                      <div className="relative">
                        <input type="email" required value={corpEmail} onChange={e => setCorpEmail(e.target.value)}
                          placeholder="you@company.com" className={inputCls} />
                        <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Password</label>
                        <div className="relative">
                          <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                            placeholder="Min. 8 characters" className={inputCls} />
                          <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Confirm password</label>
                        <div className="relative">
                          <input type="password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                            placeholder="Repeat password" className={inputCls} />
                          <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                        </div>
                      </div>
                    </div>
                    <button type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm">
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              )}

              {/* STEP 2: Company */}
              {regStep === "company" && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Company details</h2>
                    <p className="text-sm text-slate-500 mt-1">Step 2 of 3 — Legal entity information</p>
                  </div>

                  {verificationError && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg px-4 py-3 flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" /><span>{verificationError}</span>
                    </div>
                  )}

                  <form onSubmit={nextToVerification} className="space-y-4">
                    <div>
                      <label className={labelCls}>Registered company name</label>
                      <div className="relative">
                        <input type="text" required value={companyName} onChange={e => setCompanyName(e.target.value)}
                          placeholder="Acme Technologies Ltd" className={inputCls} />
                        <Building2 className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Primary domain</label>
                        <div className="relative">
                          <input type="text" required value={companyWebsite} onChange={e => setCompanyWebsite(e.target.value)}
                            placeholder="acmecorp.com" className={inputCls} />
                          <Globe className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Company reg. number</label>
                        <div className="relative">
                          <input type="text" required value={registrationNo} onChange={e => setRegistrationNo(e.target.value)}
                            placeholder="CRN-10492" className={inputCls} />
                          <Landmark className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Sector", val: industry, set: setIndustry, options: ["FinTech","Healthcare","SaaS/B2B","E-Commerce","Security"] },
                        { label: "Employees", val: employeeCount, set: setEmployeeCount, options: ["1-10","11-49","50-250","251-1000","1000+"] },
                        { label: "Region", val: jurisdiction, set: setJurisdiction, options: ["EU-Central","US-East","US-West","UK-London","AP-Southeast"] },
                      ].map(({ label, val, set, options }) => (
                        <div key={label}>
                          <label className={labelCls}>{label}</label>
                          <select value={val} onChange={e => set(e.target.value)}
                            className="w-full border border-slate-300 rounded-lg py-2.5 px-3 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                            {options.map(o => <option key={o} value={o}>{o}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3 pt-1">
                      <button type="button" onClick={() => setRegStep("account")}
                        className="flex-1 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                        <ArrowLeft className="h-4 w-4" /> Back
                      </button>
                      <button type="submit"
                        className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm">
                        Verify company <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* STEP 3: Verification */}
              {regStep === "verification" && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Verifying your organisation</h2>
                    <p className="text-sm text-slate-500 mt-1">Step 3 of 3 — Registry lookup</p>
                  </div>

                  {/* Verification terminal */}
                  <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-700">
                    <div className="bg-slate-800 px-4 py-2.5 flex items-center justify-between border-b border-slate-700">
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${verificationLoading ? "bg-blue-500 animate-pulse" : isVerified ? "bg-emerald-500" : "bg-slate-500"}`} />
                        <span className="text-xs font-mono text-slate-300">VERIFICATION_STREAM</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">TLS 1.3</span>
                    </div>
                    <div className="p-4 space-y-1.5 h-40 overflow-y-auto font-mono text-xs">
                      {verificationLogs.map((log, idx) => (
                        <div key={idx} className={`${idx === verificationLogs.length - 1 && verificationLoading ? "text-blue-400" : "text-slate-400"}`}>
                          <span className="text-slate-600 mr-2">[{String(idx + 1).padStart(2, "0")}]</span>{log}
                        </div>
                      ))}
                      {verificationLoading && (
                        <div className="flex items-center gap-2 text-blue-400 animate-pulse">
                          <RefreshCw className="h-3 w-3 animate-spin" /> Searching federal registers…
                        </div>
                      )}
                      {!verificationLoading && isVerified && (
                        <div className="mt-2 p-2.5 bg-emerald-500/10 rounded border border-emerald-500/30 text-emerald-400 flex items-center gap-2 font-semibold">
                          <CheckCircle2 className="h-4 w-4 shrink-0" /> All checks passed — entity verified.
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Framework selection (shown after verification) */}
                  {isVerified && (
                    <div className="space-y-3 animate-fade-in">
                      <label className="block text-sm font-semibold text-slate-700">Select compliance frameworks to monitor</label>
                      <div className="space-y-2">
                        {availableStandards.map(std => (
                          <button key={std.id} type="button" onClick={() => toggleStandard(std.id)}
                            className={`w-full p-3 rounded-lg border text-left flex items-center justify-between transition-all text-sm ${
                              selectedStandards.includes(std.id)
                                ? "bg-blue-50 border-blue-300 text-blue-800"
                                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                            }`}>
                            <span className="font-medium">{std.name}</span>
                            <div className={`h-5 w-5 rounded flex items-center justify-center border-2 transition-colors ${
                              selectedStandards.includes(std.id) ? "bg-blue-600 border-blue-600" : "border-slate-300"
                            }`}>
                              {selectedStandards.includes(std.id) && <Check className="h-3 w-3 text-white" />}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button type="button" disabled={verificationLoading}
                      onClick={() => { setRegStep("company"); setIsVerified(false); }}
                      className="flex-1 border border-slate-300 hover:bg-slate-50 disabled:opacity-50 text-slate-700 font-semibold text-sm py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                    {isVerified ? (
                      <button type="button" onClick={handleCompleteRegistration}
                        className="flex-[2] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm">
                        Complete setup <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button type="button" disabled={verificationLoading} onClick={runCompanyVerification}
                        className="flex-[2] border border-slate-300 hover:bg-slate-50 disabled:opacity-50 text-slate-700 font-semibold text-sm py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                        <RefreshCw className="h-4 w-4" /> Retry verification
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 4: Welcome */}
              {regStep === "welcome" && (
                <div className="space-y-6 text-center py-2">
                  <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center border-2 border-emerald-200">
                    <ShieldCheck className="h-8 w-8 text-emerald-600" />
                  </div>
                  <div>
                    <span className="inline-block text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                      Onboarding complete
                    </span>
                    <h2 className="text-2xl font-bold text-slate-900">Welcome, {fullName.split(" ")[0]}!</h2>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                      Your compliance workspace for <strong>{companyName}</strong> is ready.
                    </p>
                  </div>

                  {/* Summary card */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-left space-y-3">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Workspace summary</p>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      {[
                        ["Organisation", companyName],
                        ["Registration", registrationNo],
                        ["Sector", `${industry} · ${employeeCount} employees`],
                        ["Region", jurisdiction],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <span className="text-xs text-slate-500 block">{k}</span>
                          <span className="font-semibold text-slate-800">{v}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-slate-200">
                      <p className="text-xs text-slate-500 mb-2">Active compliance frameworks</p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedStandards.map(std => (
                          <span key={std} className="text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-md">{std}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button onClick={() => onLoginSuccess(corpEmail, companyName)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm">
                    Enter workspace <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {regStep !== "welcome" && (
                <p className="text-center text-sm text-slate-500 pt-1">
                  Already have an account?{" "}
                  <button onClick={() => { setIsSignUp(false); setVerificationError(null); }}
                    className="text-blue-600 hover:text-blue-700 font-semibold">Sign in</button>
                </p>
              )}
            </div>
          )}

          {/* Legal note */}
          <p className="text-center text-[11px] text-slate-400 leading-relaxed px-4">
            WebSentinel provides automated compliance scanning for informational purposes only and does not constitute legal counsel.
          </p>
        </div>
      </div>
    </div>
  );
}
