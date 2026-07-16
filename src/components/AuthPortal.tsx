import React, { useState, useEffect } from "react";
import {
  ShieldCheck, Lock, Mail, Building2, Globe,
  Check, AlertCircle, RefreshCw, Landmark, User, ArrowRight,
  ArrowLeft, CheckCircle2, Shield, Zap, Activity,
  AlertTriangle, TrendingUp, Eye,
} from "lucide-react";
import { useToast } from "./ToastContext";

interface AuthPortalProps {
  onLoginSuccess: (email: string, company: string) => void;
  onBack: () => void;
}

type RegistrationStep = "account" | "company" | "verification" | "welcome";

/* ── Animated compliance score ring ──────────────────────────────────── */
function ScoreRing({ score }: { score: number }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 80 ? "#22c55e" : score >= 60 ? "#f59e0b" : "#ef4444";
  return (
    <svg width="136" height="136" viewBox="0 0 136 136" className="drop-shadow-lg">
      {/* Track */}
      <circle cx="68" cy="68" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
      {/* Score arc */}
      <circle
        cx="68" cy="68" r={r} fill="none"
        stroke={color} strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        transform="rotate(-90 68 68)"
        style={{ transition: "stroke-dashoffset 1.4s ease" }}
      />
      {/* Inner glow disc */}
      <circle cx="68" cy="68" r="42" fill="rgba(255,255,255,0.04)" />
      <text x="68" y="63" textAnchor="middle" fill="white" fontSize="26" fontWeight="800" fontFamily="Inter,sans-serif">{score}</text>
      <text x="68" y="80" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="10" fontFamily="Inter,sans-serif">/100 SCORE</text>
    </svg>
  );
}

/* ── Mini issue bar ───────────────────────────────────────────────────── */
function IssueBar({ label, count, color, pct }: { label: string; count: number; color: string; pct: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="text-[11px] text-white/50 w-14 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-white/10">
        <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${pct}%`, transition: "width 1.2s ease" }} />
      </div>
      <span className={`text-xs font-bold w-5 text-right ${color.replace("bg-", "text-")}`}>{count}</span>
    </div>
  );
}

/* ── Scanning pulse rings ─────────────────────────────────────────────── */
function PulseShield() {
  return (
    <div className="relative flex items-center justify-center w-16 h-16">
      <span className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping" />
      <span className="absolute inset-2 rounded-full bg-blue-500/15 animate-ping [animation-delay:0.3s]" />
      <div className="relative z-10 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/40">
        <Eye className="w-5 h-5 text-white" />
      </div>
    </div>
  );
}

/* ── Tiny scrolling log line ─────────────────────────────────────────── */
const SCAN_LINES = [
  "→ Checking GDPR cookie consent headers…",
  "→ Scanning privacy policy disclosure…",
  "→ Verifying SSL/TLS certificate chain…",
  "→ Auditing data retention clauses…",
  "→ Detecting third-party tracker scripts…",
  "→ Reviewing HIPAA PHI exposure vectors…",
  "→ Checking SOC 2 access control logs…",
];

function LiveScanLog() {
  const [line, setLine] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setLine(p => (p + 1) % SCAN_LINES.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="bg-black/30 rounded-lg px-3 py-2 font-mono text-[10px] text-blue-300/80 border border-white/5 overflow-hidden h-7 flex items-center">
      <span key={line} className="animate-fade-in truncate">{SCAN_LINES[line]}</span>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════ */
export default function AuthPortal({ onLoginSuccess, onBack }: AuthPortalProps) {
  const { successToast, errorToast, warningToast } = useToast();

  const [isSignUp, setIsSignUp] = useState(false);

  /* Login */
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginCompany, setLoginCompany] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  /* Registration */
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
    { id: "GDPR",  name: "GDPR — EU General Data Protection" },
    { id: "SOC2",  name: "SOC 2 Type II — Security Controls" },
    { id: "HIPAA", name: "HIPAA — Healthcare Data Safeguards" },
    { id: "CCPA",  name: "CCPA / CPRA — California Privacy Act" },
    { id: "WCAG",  name: "WCAG 2.2 AA — Digital Accessibility" },
  ];

  const runCompanyVerification = () => {
    if (!companyName.trim() || !companyWebsite.trim() || !registrationNo.trim()) {
      setVerificationError("Complete all company fields first.");
      return;
    }
    setVerificationLoading(true);
    setVerificationError(null);
    setVerificationLogs([]);
    const logs = [
      `Connecting to Global Business Registers…`,
      `Fetching entity for "${companyName}"…`,
      `Verifying CRN: ${registrationNo}…`,
      `DNS MX/SPF lookup for "${companyWebsite}"…`,
      `Validating email domain "${corpEmail}"…`,
      `Regulatory standing check in ${jurisdiction}…`,
      `SSL/TLS certificate verified…`,
      `Certificate issued: WS-VNode-${Math.floor(1000 + Math.random() * 9000)}`,
    ];
    let i = 0;
    const iv = setInterval(() => {
      if (i < logs.length) { setVerificationLogs(p => [...p, logs[i]]); i++; }
      else { clearInterval(iv); setVerificationLoading(false); setIsVerified(true); successToast("Verified", `"${companyName}" confirmed in global registry.`); }
    }, 450);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.includes("@")) { setLoginError("Enter a valid email address."); return; }
    if (loginPassword.length < 6) { setLoginError("Password must be at least 6 characters."); return; }
    setLoginLoading(true); setLoginError(null);
    setTimeout(() => {
      const org = loginCompany.trim() || "Your Organisation";
      onLoginSuccess(loginEmail, org);
      setLoginLoading(false);
      successToast("Welcome back", `Connected to ${org}.`);
    }, 1200);
  };

  const nextToCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) { errorToast("Required", "Full name is required."); return; }
    if (corpEmail.match(/gmail|yahoo|hotmail/)) warningToast("Non-corporate domain", "We recommend a corporate email.");
    if (password !== confirmPassword) { errorToast("Mismatch", "Passwords do not match."); return; }
    if (password.length < 8) { errorToast("Weak", "Password must be 8+ characters."); return; }
    setVerificationError(null); setRegStep("company");
  };

  const nextToVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !companyWebsite.trim() || !registrationNo.trim()) { errorToast("Required", "Fill all company fields."); return; }
    setVerificationError(null); setRegStep("verification");
    setTimeout(runCompanyVerification, 150);
  };

  const toggleStandard = (id: string) =>
    setSelectedStandards(p => p.includes(id) ? p.filter(s => s !== id) : [...p, id]);

  const stepIndex = regStep === "account" ? 0 : regStep === "company" ? 1 : 2;

  /* Shared input style */
  const inp = "w-full border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm transition-all";
  const lbl = "block text-xs font-semibold text-slate-700 mb-1.5";

  /* Step dot */
  const Dot = ({ n, active, done }: { n: number; active: boolean; done: boolean }) => (
    <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
      done ? "bg-blue-600 border-blue-600 text-white" : active ? "bg-white border-blue-600 text-blue-600" : "bg-white border-slate-200 text-slate-400"
    }`}>{done ? <Check className="w-3.5 h-3.5" /> : n}</div>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-sans">

      {/* ══ LEFT — brand / product showcase ══════════════════════════════ */}
      <div className="hidden lg:flex lg:w-[46%] bg-[#0d1525] flex-col relative overflow-hidden">

        {/* Background layers */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.25),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_100%,rgba(16,185,129,0.08),transparent_55%)]" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full p-10 xl:p-14">

          {/* Logo + back link */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-700/30">
                <ShieldCheck className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-[17px] font-bold text-white tracking-tight leading-none">WebSentinel</h1>
                <p className="text-[10px] text-blue-400/80 font-medium mt-0.5 tracking-wide">COMPLIANCE INTELLIGENCE</p>
              </div>
            </div>
            <button onClick={onBack}
              className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/80 transition-colors group">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              Back to site
            </button>
          </div>

          {/* Hero copy */}
          <div className="mt-10 space-y-3 max-w-xs">
            <div className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
              <Activity className="w-3 h-3 text-blue-400" />
              <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider">Live Audit Engine</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white leading-[1.15] tracking-tight">
              Know your compliance<br />
              <span className="text-blue-400">before regulators do.</span>
            </h2>
            <p className="text-sm text-white/45 leading-relaxed">
              AI-powered scanning across GDPR, HIPAA, SOC 2, WCAG &amp; CCPA. Instant reports. Zero guesswork.
            </p>
          </div>

          {/* ── Live audit preview card ──────────────────────────────── */}
          <div className="mt-8 flex-1 flex flex-col">
            <div className="bg-white/[0.05] border border-white/[0.09] rounded-2xl p-5 backdrop-blur-sm space-y-5">

              {/* Card header */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider">Live Audit Preview</p>
                  <p className="text-sm font-bold text-white mt-0.5">acmecorp.com — GDPR Scan</p>
                </div>
                <PulseShield />
              </div>

              {/* Score + issues row */}
              <div className="flex items-start gap-5">
                {/* Ring */}
                <div className="shrink-0">
                  <ScoreRing score={78} />
                </div>

                {/* Issue breakdown */}
                <div className="flex-1 space-y-3 pt-2">
                  <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-3">Issues Breakdown</p>
                  <IssueBar label="Critical" count={4}  color="bg-rose-500"   pct={33} />
                  <IssueBar label="Warning"  count={8}  color="bg-amber-400"  pct={66} />
                  <IssueBar label="Passed"   count={19} color="bg-emerald-500" pct={100} />
                </div>
              </div>

              {/* Live log */}
              <div className="space-y-1.5">
                <p className="text-[10px] text-white/30 font-medium">Scanning now</p>
                <LiveScanLog />
              </div>

              {/* Framework badges */}
              <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/[0.07]">
                {["GDPR", "HIPAA", "SOC 2", "WCAG", "CCPA"].map(f => (
                  <span key={f} className="text-[9px] font-bold px-2 py-0.5 rounded border bg-white/5 border-white/10 text-white/60 uppercase tracking-wider">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Stat strip */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { n: "50K+",   label: "Domains Scanned",   Icon: Globe },
                { n: "99.9%",  label: "Detection Rate",    Icon: TrendingUp },
                { n: "12",     label: "Frameworks",        Icon: ShieldCheck },
              ].map(({ n, label, Icon }) => (
                <div key={label} className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3 text-center">
                  <Icon className="w-4 h-4 text-blue-400 mx-auto mb-1.5" />
                  <p className="text-base font-extrabold text-white leading-none">{n}</p>
                  <p className="text-[9px] text-white/35 mt-1 leading-tight font-medium">{label}</p>
                </div>
              ))}
            </div>

            {/* Risk legend */}
            <div className="mt-5 flex items-center gap-4 px-1">
              {[
                { dot: "bg-emerald-500", label: "Compliant" },
                { dot: "bg-amber-400",   label: "At Risk" },
                { dot: "bg-rose-500",    label: "Violation" },
              ].map(({ dot, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${dot}`} />
                  <span className="text-[10px] text-white/40">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] text-white/25 font-medium">AES-256 encrypted · ISO 27001 · SOC 2 Ready</span>
          </div>
        </div>
      </div>

      {/* ══ RIGHT — form panel ═══════════════════════════════════════════ */}
      <div className="flex-1 bg-slate-50 flex flex-col justify-center items-center p-6 sm:p-10 overflow-y-auto">
        <div className="w-full max-w-md space-y-5">

          {/* Mobile header: logo + back */}
          <div className="flex items-center justify-between lg:hidden mb-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">WebSentinel</span>
            </div>
            <button onClick={onBack}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors group">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              Back to site
            </button>
          </div>

          {/* ── LOGIN ─────────────────────────────────────────────────── */}
          {!isSignUp && (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Sign in</h2>
                <p className="text-sm text-slate-500">Access your compliance workspace</p>
              </div>

              {loginError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl px-4 py-3 flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" /><span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className={lbl}>Organisation name</label>
                  <div className="relative">
                    <Building2 className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input type="text" required value={loginCompany} onChange={e => setLoginCompany(e.target.value)}
                      placeholder="Acme Corp Ltd" className={inp} />
                  </div>
                </div>
                <div>
                  <label className={lbl}>Work email</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input type="email" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                      placeholder="you@company.com" className={inp} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1.5">
                    <label className={lbl.replace(" mb-1.5", "")}>Password</label>
                    <a href="#" className="text-xs text-blue-600 hover:text-blue-700 font-medium">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input type="password" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
                      placeholder="••••••••" className={inp} />
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-slate-600">
                  <input type="checkbox" defaultChecked required className="mt-0.5 accent-blue-600 rounded" />
                  <span>This is a secure, authorised device</span>
                </div>
                <button type="submit" disabled={loginLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-semibold text-sm py-3 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md shadow-blue-600/20">
                  {loginLoading
                    ? <><RefreshCw className="h-4 w-4 animate-spin" /> Signing in…</>
                    : <><span>Enter workspace</span><ArrowRight className="h-4 w-4" /></>}
                </button>
              </form>

              {/* Trust micro-badges */}
              <div className="flex items-center justify-center gap-3 pt-2 border-t border-slate-100">
                {["GDPR Ready", "SOC 2", "ISO 27001"].map(b => (
                  <span key={b} className="flex items-center gap-1 text-[10px] text-slate-500 font-semibold">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" />{b}
                  </span>
                ))}
              </div>

              <p className="text-center text-sm text-slate-500">
                New to WebSentinel?{" "}
                <button onClick={() => { setIsSignUp(true); setRegStep("account"); }}
                  className="text-blue-600 hover:text-blue-700 font-semibold">Create account</button>
              </p>
            </div>
          )}

          {/* ── REGISTRATION ──────────────────────────────────────────── */}
          {isSignUp && (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
              {regStep !== "welcome" && (
                <div className="flex items-center gap-0 mb-2">
                  {["Account", "Company", "Verify"].map((lbl2, idx) => (
                    <React.Fragment key={lbl2}>
                      <div className="flex flex-col items-center gap-1">
                        <Dot n={idx + 1} active={stepIndex === idx} done={stepIndex > idx} />
                        <span className={`text-[10px] font-semibold ${stepIndex === idx ? "text-blue-600" : stepIndex > idx ? "text-slate-600" : "text-slate-400"}`}>{lbl2}</span>
                      </div>
                      {idx < 2 && <div className={`flex-1 h-px mx-2 mb-4 ${stepIndex > idx ? "bg-blue-600" : "bg-slate-200"}`} />}
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* STEP 1 */}
              {regStep === "account" && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Create your account</h2>
                    <p className="text-sm text-slate-500 mt-1">Step 1 — Security credentials</p>
                  </div>
                  {verificationError && <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl px-4 py-3 flex items-start gap-2"><AlertCircle className="h-4 w-4 shrink-0 mt-0.5" /><span>{verificationError}</span></div>}
                  <form onSubmit={nextToCompany} className="space-y-4">
                    <div>
                      <label className={lbl}>Full name</label>
                      <div className="relative"><User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                        <input type="text" required value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Jane Smith" className={inp} /></div>
                    </div>
                    <div>
                      <label className={lbl}>Work email</label>
                      <div className="relative"><Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                        <input type="email" required value={corpEmail} onChange={e => setCorpEmail(e.target.value)} placeholder="you@company.com" className={inp} /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={lbl}>Password</label>
                        <div className="relative"><Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Min. 8 chars" className={inp} /></div>
                      </div>
                      <div>
                        <label className={lbl}>Confirm password</label>
                        <div className="relative"><Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                          <input type="password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Repeat" className={inp} /></div>
                      </div>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm">
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              )}

              {/* STEP 2 */}
              {regStep === "company" && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Company details</h2>
                    <p className="text-sm text-slate-500 mt-1">Step 2 — Legal entity information</p>
                  </div>
                  {verificationError && <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl px-4 py-3 flex items-start gap-2"><AlertCircle className="h-4 w-4 shrink-0 mt-0.5" /><span>{verificationError}</span></div>}
                  <form onSubmit={nextToVerification} className="space-y-4">
                    <div>
                      <label className={lbl}>Registered company name</label>
                      <div className="relative"><Building2 className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                        <input type="text" required value={companyName} onChange={e => setCompanyName(e.target.value)} placeholder="Acme Technologies Ltd" className={inp} /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={lbl}>Primary domain</label>
                        <div className="relative"><Globe className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                          <input type="text" required value={companyWebsite} onChange={e => setCompanyWebsite(e.target.value)} placeholder="acmecorp.com" className={inp} /></div>
                      </div>
                      <div>
                        <label className={lbl}>Reg. number</label>
                        <div className="relative"><Landmark className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                          <input type="text" required value={registrationNo} onChange={e => setRegistrationNo(e.target.value)} placeholder="CRN-10492" className={inp} /></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {([
                        { label: "Sector", val: industry, set: setIndustry, opts: ["FinTech","Healthcare","SaaS/B2B","E-Commerce","Security"] },
                        { label: "Employees", val: employeeCount, set: setEmployeeCount, opts: ["1-10","11-49","50-250","251-1000","1000+"] },
                        { label: "Region", val: jurisdiction, set: setJurisdiction, opts: ["EU-Central","US-East","US-West","UK-London","AP-Southeast"] },
                      ] as const).map(({ label, val, set, opts }) => (
                        <div key={label}>
                          <label className={lbl}>{label}</label>
                          <select value={val} onChange={e => (set as any)(e.target.value)}
                            className="w-full border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
                            {opts.map(o => <option key={o}>{o}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setRegStep("account")}
                        className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                        <ArrowLeft className="h-4 w-4" /> Back
                      </button>
                      <button type="submit"
                        className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm">
                        Verify company <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* STEP 3 */}
              {regStep === "verification" && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Verifying organisation</h2>
                    <p className="text-sm text-slate-500 mt-1">Step 3 — Registry lookup</p>
                  </div>

                  {/* Terminal */}
                  <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
                    <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${verificationLoading ? "bg-blue-500 animate-pulse" : isVerified ? "bg-emerald-500" : "bg-slate-500"}`} />
                        <span className="text-xs font-mono text-slate-400">VERIFICATION_STREAM</span>
                      </div>
                      <span className="text-[10px] text-slate-600 font-mono">TLS 1.3</span>
                    </div>
                    <div className="p-4 space-y-1.5 h-40 overflow-y-auto font-mono text-xs">
                      {verificationLogs.map((log, idx) => (
                        <div key={idx} className="text-slate-400">
                          <span className="text-slate-600 mr-2">[{String(idx + 1).padStart(2, "0")}]</span>{log}
                        </div>
                      ))}
                      {verificationLoading && <div className="flex items-center gap-2 text-blue-400 animate-pulse"><RefreshCw className="h-3 w-3 animate-spin" />Searching federal registers…</div>}
                      {!verificationLoading && isVerified && (
                        <div className="mt-2 p-2.5 bg-emerald-500/10 rounded border border-emerald-500/30 text-emerald-400 flex items-center gap-2 font-semibold">
                          <CheckCircle2 className="h-4 w-4 shrink-0" /> All checks passed — entity verified.
                        </div>
                      )}
                    </div>
                  </div>

                  {isVerified && (
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-slate-700">Select compliance frameworks</label>
                      <div className="space-y-2">
                        {availableStandards.map(std => (
                          <button key={std.id} type="button" onClick={() => toggleStandard(std.id)}
                            className={`w-full p-3 rounded-xl border text-left flex items-center justify-between text-sm transition-all ${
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
                    <button type="button" disabled={verificationLoading} onClick={() => { setRegStep("company"); setIsVerified(false); }}
                      className="flex-1 border border-slate-200 hover:bg-slate-50 disabled:opacity-50 text-slate-700 font-semibold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                    {isVerified
                      ? <button type="button" onClick={() => { setRegStep("welcome"); successToast("Complete", "Workspace provisioned."); }}
                          className="flex-[2] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm">
                          Complete setup <ArrowRight className="h-4 w-4" />
                        </button>
                      : <button type="button" disabled={verificationLoading} onClick={runCompanyVerification}
                          className="flex-[2] border border-slate-200 hover:bg-slate-50 disabled:opacity-50 text-slate-700 font-semibold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2">
                          <RefreshCw className="h-4 w-4" /> Retry
                        </button>
                    }
                  </div>
                </div>
              )}

              {/* STEP 4 — welcome */}
              {regStep === "welcome" && (
                <div className="space-y-6 text-center py-2">
                  {/* Score ring as welcome visual */}
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-emerald-50 border-4 border-emerald-200 flex items-center justify-center mx-auto">
                        <ShieldCheck className="h-10 w-10 text-emerald-600" />
                      </div>
                      <div className="absolute -top-1 -right-1 bg-emerald-500 rounded-full w-6 h-6 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-white" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <span className="inline-block text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">Onboarding complete</span>
                    <h2 className="text-2xl font-bold text-slate-900">Welcome, {fullName.split(" ")[0]}!</h2>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">Your compliance workspace for <strong>{companyName}</strong> is ready.</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-left space-y-3">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Workspace summary</p>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      {[["Organisation", companyName],["Registration", registrationNo],["Sector", `${industry} · ${employeeCount}`],["Region", jurisdiction]].map(([k, v]) => (
                        <div key={k}><span className="text-xs text-slate-500 block">{k}</span><span className="font-semibold text-slate-800">{v}</span></div>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-slate-200">
                      <p className="text-xs text-slate-500 mb-2">Active frameworks</p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedStandards.map(s => <span key={s} className="text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-lg">{s}</span>)}
                      </div>
                    </div>
                  </div>
                  <button onClick={() => onLoginSuccess(corpEmail, companyName)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-3 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md shadow-blue-600/20">
                    Enter workspace <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {regStep !== "welcome" && (
                <p className="text-center text-sm text-slate-500">
                  Already have an account?{" "}
                  <button onClick={() => { setIsSignUp(false); setVerificationError(null); }}
                    className="text-blue-600 hover:text-blue-700 font-semibold">Sign in</button>
                </p>
              )}
            </div>
          )}

          <p className="text-center text-[11px] text-slate-400 leading-relaxed px-4">
            Automated compliance scanning for informational purposes only — not legal counsel.
          </p>
        </div>
      </div>
    </div>
  );
}
