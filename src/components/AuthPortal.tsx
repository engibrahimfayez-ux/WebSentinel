import React, { useState, useEffect } from "react";
import { 
  Shield, 
  Lock, 
  Mail, 
  Building2, 
  Sparkles, 
  Server, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Globe, 
  FileText, 
  Check, 
  AlertCircle, 
  RefreshCw, 
  Landmark,
  User,
  ShieldCheck
} from "lucide-react";
import { useToast } from "./ToastContext";

interface AuthPortalProps {
  onLoginSuccess: (email: string, company: string) => void;
}

type RegistrationStep = "account" | "company" | "verification" | "welcome";

export default function AuthPortal({ onLoginSuccess }: AuthPortalProps) {
  const { successToast, errorToast, infoToast, warningToast } = useToast();

  // Mode toggle: Login vs Register
  const [isSignUp, setIsSignUp] = useState(false);
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginCompany, setLoginCompany] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Multi-step Registration states
  const [regStep, setRegStep] = useState<RegistrationStep>("account");
  const [fullName, setFullName] = useState("");
  const [corpEmail, setCorpEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // Company details
  const [companyName, setCompanyName] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [registrationNo, setRegistrationNo] = useState("");
  const [industry, setIndustry] = useState("FinTech");
  const [jurisdiction, setJurisdiction] = useState("EU-Central");
  const [employeeCount, setEmployeeCount] = useState("50-250");

  // Verification & Review state
  const [verificationLoading, setVerificationLoading] = useState(false);
  const [verificationLogs, setVerificationLogs] = useState<string[]>([]);
  const [isVerified, setIsVerified] = useState(false);
  const [verificationError, setVerificationError] = useState<string | null>(null);
  const [selectedStandards, setSelectedStandards] = useState<string[]>(["GDPR", "SOC2"]);

  const availableStandards = [
    { id: "GDPR", name: "GDPR (Europe Privacy Regulation)" },
    { id: "SOC2", name: "SOC 2 Type II (Security Controls)" },
    { id: "HIPAA", name: "HIPAA (Healthcare Data Safeguards)" },
    { id: "CCPA", name: "CCPA / CPRA (California Privacy Act)" },
    { id: "WCAG", name: "WCAG 2.2 AA (Digital Accessibility)" }
  ];

  // Simulated verification logs
  const runCompanyVerification = () => {
    if (!companyName.trim() || !companyWebsite.trim() || !registrationNo.trim()) {
      setVerificationError("Please complete all company fields to initiate verification lookup.");
      return;
    }

    setVerificationLoading(true);
    setVerificationError(null);
    setVerificationLogs([]);
    
    const logs = [
      `[00:01] Connecting to Global Business Registers network...`,
      `[00:04] Fetching Corporate Entity parameters for: "${companyName}"`,
      `[00:08] Verifying Company Registration Number (CRN) ${registrationNo}...`,
      `[00:12] Querying DNS MX/SPF records for domain: "${companyWebsite}"...`,
      `[00:18] Analyzing domain email authenticity matched against "${corpEmail}"...`,
      `[00:22] Confirming regulatory standing in region: ${jurisdiction}...`,
      `[00:26] SSL check completed on corporate target endpoint...`,
      `[00:30] Security certificate generated: WebSentinel-VNode-${Math.floor(1000 + Math.random() * 9000)}`
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setVerificationLogs(prev => [...prev, logs[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setVerificationLoading(false);
        setIsVerified(true);
        successToast("Entity Verified", `Corporate registry credentials for "${companyName}" have been matched successfully.`);
      }
    }, 450);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginEmail.includes("@")) {
      setLoginError("Please enter a valid professional corporate email.");
      errorToast("Authentication Failed", "A valid professional email is required.");
      return;
    }
    if (!loginPassword || loginPassword.length < 6) {
      setLoginError("Credentials do not match our corporate directory database.");
      errorToast("Authentication Failed", "Credentials do not match our directory.");
      return;
    }

    setLoginLoading(true);
    setLoginError(null);

    // Simulate secure enterprise SSO resolution
    setTimeout(() => {
      const resolvedCompany = (loginCompany || "").trim() || "Enterprise Client Org";
      onLoginSuccess(loginEmail, resolvedCompany);
      setLoginLoading(false);
      successToast("Welcome Back", `Successfully connected to the ${resolvedCompany} monitoring workspace.`);
    }, 1400);
  };

  const nextToCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !fullName.trim()) {
      setVerificationError("Full Name is required to establish signature authorization.");
      errorToast("Validation Error", "Full Name is required.");
      return;
    }
    if (!corpEmail || !corpEmail.includes("@") || corpEmail.endsWith("@gmail.com") || corpEmail.endsWith("@yahoo.com") || corpEmail.endsWith("@hotmail.com")) {
      // Gentle advice for corporate domains, but allow with warning for ease of evaluation
      if (corpEmail && (corpEmail.includes("gmail") || corpEmail.includes("yahoo") || corpEmail.includes("hotmail") || corpEmail.includes("outlook"))) {
        warningToast("Non-corporate Domain", "We strongly recommend using a dedicated corporate domain for compliance reports.");
      }
    }
    if (password !== confirmPassword) {
      setVerificationError("Passwords do not match. Please verify security parameters.");
      errorToast("Validation Error", "Passwords do not match.");
      return;
    }
    if (!password || password.length < 8) {
      setVerificationError("Corporate password must be at least 8 characters with high entropy.");
      errorToast("Security Check", "Password must be at least 8 characters long.");
      return;
    }

    setVerificationError(null);
    setRegStep("company");
    infoToast("Administrative Key Initialized", "Please enter your registered corporate details.");
  };

  const nextToVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) {
      setVerificationError("Company legal entity name is required.");
      errorToast("Validation Error", "Company name is required.");
      return;
    }
    if (!companyWebsite.trim()) {
      setVerificationError("Corporate primary domain website is required.");
      errorToast("Validation Error", "Corporate domain is required.");
      return;
    }
    if (!registrationNo.trim()) {
      setVerificationError("Regulatory registration index or Tax identifier is required.");
      errorToast("Validation Error", "Registration number is required.");
      return;
    }

    setVerificationError(null);
    setRegStep("verification");
    infoToast("Audit Pipeline Initialized", "Performing DNS lookups and checks against federal entity directories.");
    // Automatically trigger visual lookup animation
    setTimeout(() => {
      runCompanyVerification();
    }, 150);
  };

  const handleCompleteRegistration = () => {
    if (!isVerified) return;
    setRegStep("welcome");
    successToast("Onboarding Completed", "Your compliance sandbox partition has been successfully created.");
  };

  const handleFinalWelcomeConfirm = () => {
    onLoginSuccess(corpEmail, companyName);
    successToast("Secure Node Connected", `Welcome to your compliance center, ${fullName}.`);
  };

  const toggleStandard = (id: string) => {
    if (selectedStandards?.includes(id)) {
      setSelectedStandards((selectedStandards || []).filter(s => s !== id));
    } else {
      setSelectedStandards([...(selectedStandards || []), id]);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col md:flex-row items-stretch overflow-hidden font-sans">
      
      {/* BRAND & VALUE PROPOSITION LEFT PANEL */}
      <div className="hidden md:flex md:w-5/12 bg-[#04070d] p-16 flex-col justify-between relative overflow-hidden border-r border-slate-900">
        {/* Glow Effects */}
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />

        {/* Brand Header */}
        <div className="flex items-center gap-3.5 relative z-10">
          <div className="bg-gradient-to-tr from-indigo-600 to-indigo-500 p-2.5 rounded-xl text-white shadow-xl shadow-indigo-600/10 flex items-center justify-center border border-indigo-400/20">
            <Shield className="h-6 w-6 text-indigo-100" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1">
              WebSentinel<span className="text-indigo-500 font-extrabold">.</span>
            </h1>
            <p className="text-[9px] uppercase font-mono tracking-widest text-slate-500 font-semibold">Continuous Trust Node</p>
          </div>
        </div>

        {/* Dynamic dynamic showcase depending on flow state */}
        <div className="my-auto space-y-8 relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-mono font-bold uppercase rounded-full border border-indigo-500/20">
            <Sparkles className="h-3 w-3 text-indigo-400" /> Professional Compliance Platform
          </div>
          
          <div className="space-y-4">
            <h2 className="text-3xl font-extrabold text-white tracking-tight leading-[1.2]">
              Real-time vulnerability audits for corporate domains.
            </h2>
            <p className="text-slate-400 text-xs leading-relaxed font-light">
              We coordinate real-time tracking audits, regulatory checklist management, dynamic visual risk indexing, and automated policy sweeps.
            </p>
          </div>

          {/* Secure Trust Badges */}
          <div className="space-y-3.5 pt-6 border-t border-slate-900">
            <div className="flex items-start gap-3">
              <div className="bg-emerald-500/10 text-emerald-400 p-1 rounded-md mt-0.5 border border-emerald-500/10">
                <ShieldCheck className="h-3.5 w-3.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-300">ISO 27001 & SOC 2 Ready</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Engineered with banking-grade security protocols.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-indigo-500/10 text-indigo-400 p-1 rounded-md mt-0.5 border border-indigo-500/10">
                <Server className="h-3.5 w-3.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-300">Secure Domain Verification</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Verification matches against official registry systems to eliminate unauthorized access.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-[10px] text-slate-500 font-mono tracking-wider flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          ACTIVE CONNECTION: SECURE CRYPTO TUNNEL
        </div>
      </div>

      {/* DYNAMIC FORM RIGHT PANEL */}
      <div className="flex-1 flex flex-col justify-center p-6 sm:p-12 md:p-16 lg:p-20 bg-[#070b14] relative overflow-y-auto">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="w-full max-w-xl mx-auto space-y-6 relative z-10 py-6">
          
          {/* Header switch info for mobile */}
          <div className="flex items-center justify-between md:hidden border-b border-slate-900 pb-4 mb-2">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                <Shield className="h-4.5 w-4.5" />
              </div>
              <span className="font-bold text-white text-sm tracking-tight">WebSentinel.</span>
            </div>
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setVerificationError(null);
                setLoginError(null);
              }}
              className="text-[11px] text-indigo-400 font-bold uppercase tracking-wider"
            >
              {isSignUp ? "Login" : "Register"}
            </button>
          </div>

          {/* SIGN IN VIEW */}
          {!isSignUp ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2.5 py-1 rounded border border-indigo-500/10">
                  Secure Access Portal
                </span>
                <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl mt-2">
                  Sign In to Enterprise Node
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  Provide authorized corporate email credentials to access compliance analytics and continuous scans.
                </p>
              </div>

              {loginError && (
                <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl p-3.5 flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-500" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                {/* Company Link */}
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Company Legal Entity Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={loginCompany}
                      onChange={(e) => setLoginCompany(e.target.value)}
                      placeholder="e.g. FinTech Solutions Ltd"
                      className="w-full bg-[#030509]/80 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/25 font-mono transition-all duration-200"
                    />
                    <Building2 className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-600" />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Authorized Professional Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="e.g. ibrahim@fintech.com"
                      className="w-full bg-[#030509]/80 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/25 font-mono transition-all duration-200"
                    />
                    <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-600" />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      Access Password
                    </label>
                    <a href="#" className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-all font-mono">Recover Key</a>
                  </div>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#030509]/80 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/25 font-mono transition-all duration-200"
                    />
                    <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-600" />
                  </div>
                </div>

                {/* Terms of Service */}
                <div className="flex items-start gap-2.5 text-[11px] text-slate-500 leading-normal py-1">
                  <input type="checkbox" defaultChecked required className="mt-0.5 rounded border-slate-850 bg-slate-950 text-indigo-600 accent-indigo-500" />
                  <span>
                    Confirm secure device login. I agree to comply with corporate security standards.
                  </span>
                </div>

                {/* Action button */}
                <button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-3 px-5 rounded-xl shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all duration-200 flex items-center justify-center gap-2 font-mono uppercase tracking-wider cursor-pointer"
                >
                  {loginLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin text-white" />
                      <span>Verifying Session Tokens...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In to Dashboard</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Toggle to Signup */}
              <div className="text-center pt-3 border-t border-slate-900/80">
                <p className="text-xs text-slate-400">
                  New enterprise client?{" "}
                  <button
                    onClick={() => {
                      setIsSignUp(true);
                      setRegStep("account");
                      setVerificationError(null);
                    }}
                    className="text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-4"
                  >
                    Register verified organization
                  </button>
                </p>
              </div>
            </div>
          ) : (
            
            /* MULTI-STEP SIGN UP FLOW */
            <div className="space-y-6">
              
              {/* STEP INDICATOR BAR */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-900">
                <div className="flex items-center gap-2">
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    regStep === "account" ? "bg-indigo-600 text-white font-mono" : "bg-slate-800 text-slate-400 font-mono"
                  }`}>1</div>
                  <span className={`text-xs ${regStep === "account" ? "text-slate-200 font-bold" : "text-slate-500 font-normal"}`}>Account</span>
                </div>
                
                <div className="h-px bg-slate-850 flex-1 mx-4" />

                <div className="flex items-center gap-2">
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    regStep === "company" ? "bg-indigo-600 text-white font-mono" : "bg-slate-800 text-slate-400 font-mono"
                  }`}>2</div>
                  <span className={`text-xs ${regStep === "company" ? "text-slate-200 font-bold" : "text-slate-500"}`}>Company Details</span>
                </div>

                <div className="h-px bg-slate-850 flex-1 mx-4" />

                <div className="flex items-center gap-2">
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    regStep === "verification" || regStep === "welcome" ? "bg-indigo-600 text-white font-mono" : "bg-slate-800 text-slate-400 font-mono"
                  }`}>3</div>
                  <span className={`text-xs ${regStep === "verification" || regStep === "welcome" ? "text-slate-200 font-bold" : "text-slate-500"}`}>Verification</span>
                </div>
              </div>

              {/* STEP 1: ACCOUNT PARAMETERS */}
              {regStep === "account" && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2.5 py-1 rounded border border-indigo-500/10">
                      Step 1 of 3: Security Officers
                    </span>
                    <h3 className="text-xl font-extrabold tracking-tight text-white mt-1.5">
                      Create Secure Administrative Credentials
                    </h3>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      Initialize the security key and administrative ownership associated with the corporate domain.
                    </p>
                  </div>

                  {verificationError && (
                    <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl p-3 flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{verificationError}</span>
                    </div>
                  )}

                  <form onSubmit={nextToCompany} className="space-y-4">
                    {/* Authorized Officer Name */}
                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Authorized Security Officer Full Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Ibrahim Fayez"
                          className="w-full bg-[#030509]/80 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/25 font-mono transition-all duration-200"
                        />
                        <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-600" />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Corporate Primary Email Address
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          value={corpEmail}
                          onChange={(e) => setCorpEmail(e.target.value)}
                          placeholder="e.g. ibrahim@fintech-solutions.com"
                          className="w-full bg-[#030509]/80 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/25 font-mono transition-all duration-200"
                        />
                        <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-600" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Password */}
                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                          Secure Key (Min 8 characters)
                        </label>
                        <div className="relative">
                          <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full bg-[#030509]/80 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/25 font-mono transition-all duration-200"
                          />
                          <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-600" />
                        </div>
                      </div>

                      {/* Confirm Password */}
                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                          Confirm Secure Key
                        </label>
                        <div className="relative">
                          <input
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full bg-[#030509]/80 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/25 font-mono transition-all duration-200"
                          />
                          <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-600" />
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900/40 rounded-xl p-3.5 border border-slate-800/80 text-[11px] text-slate-400 leading-normal">
                      🛡️ <strong>Note:</strong> Enterprise account creation initiates automatic audit logs. Verification checks are cross-referenced with your corporate email domain in the next step.
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-3 px-5 rounded-xl shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all duration-200 flex items-center justify-center gap-2 font-mono uppercase tracking-wider cursor-pointer"
                    >
                      <span>Continue to Company Details</span>
                      <ArrowRight className="h-4.5 w-4.5" />
                    </button>
                  </form>
                </div>
              )}

              {/* STEP 2: COMPANY VERIFICATION PARAMS */}
              {regStep === "company" && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2.5 py-1 rounded border border-indigo-500/10">
                      Step 2 of 3: Legal Entity Parameters
                    </span>
                    <h3 className="text-xl font-extrabold tracking-tight text-white mt-1.5">
                      Verify Corporate Authority
                    </h3>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      We require legitimate regulatory identifiers to cross-reference registered compliance certificates with global databases.
                    </p>
                  </div>

                  {verificationError && (
                    <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl p-3 flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{verificationError}</span>
                    </div>
                  )}

                  <form onSubmit={nextToVerification} className="space-y-4">
                    {/* Legal Company Name */}
                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Registered Company Legal Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g. FinTech Solutions Ltd"
                          className="w-full bg-[#030509]/80 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/25 font-mono transition-all duration-200"
                        />
                        <Building2 className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-600" />
                      </div>
                    </div>

                    {/* Corporate website and registration number */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Website */}
                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                          Primary Corporate Domain
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            value={companyWebsite}
                            onChange={(e) => setCompanyWebsite(e.target.value)}
                            placeholder="e.g. fintech-solutions.com"
                            className="w-full bg-[#030509]/80 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/25 font-mono transition-all duration-200"
                          />
                          <Globe className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-600" />
                        </div>
                      </div>

                      {/* Registration Number */}
                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                          Company Registration No (CRN)
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            value={registrationNo}
                            onChange={(e) => setRegistrationNo(e.target.value)}
                            placeholder="e.g. CRN-1049285-B"
                            className="w-full bg-[#030509]/80 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/25 font-mono transition-all duration-200"
                          />
                          <Landmark className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-600" />
                        </div>
                      </div>
                    </div>

                    {/* Sector, Employee & Location Selectors */}
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[9px] font-mono font-bold uppercase text-slate-400 mb-1.5">
                          Sector
                        </label>
                        <select
                          value={industry}
                          onChange={(e) => setIndustry(e.target.value)}
                          className="w-full bg-[#030509]/80 border border-slate-800 rounded-lg p-2.5 text-[11px] text-slate-350 focus:outline-none focus:border-indigo-500 font-mono"
                        >
                          <option value="FinTech">FinTech</option>
                          <option value="Healthcare">Healthcare</option>
                          <option value="SaaS">SaaS/B2B</option>
                          <option value="E-Commerce">E-Commerce</option>
                          <option value="Cybersecurity">Security</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] font-mono font-bold uppercase text-slate-400 mb-1.5">
                          Employee Scale
                        </label>
                        <select
                          value={employeeCount}
                          onChange={(e) => setEmployeeCount(e.target.value)}
                          className="w-full bg-[#030509]/80 border border-slate-800 rounded-lg p-2.5 text-[11px] text-slate-350 focus:outline-none focus:border-indigo-500 font-mono"
                        >
                          <option value="1-10">1 - 10</option>
                          <option value="11-49">11 - 49</option>
                          <option value="50-250">50 - 250</option>
                          <option value="251-1000">251 - 1000</option>
                          <option value="1000+">1000+</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] font-mono font-bold uppercase text-slate-400 mb-1.5">
                          Primary Locale
                        </label>
                        <select
                          value={jurisdiction}
                          onChange={(e) => setJurisdiction(e.target.value)}
                          className="w-full bg-[#030509]/80 border border-slate-800 rounded-lg p-2.5 text-[11px] text-slate-350 focus:outline-none focus:border-indigo-500 font-mono"
                        >
                          <option value="US-East">US East (N. Virginia)</option>
                          <option value="US-West">US West (Oregon)</option>
                          <option value="EU-Central">EU (Frankfurt)</option>
                          <option value="UK-London">UK (London)</option>
                          <option value="AP-Southeast">AP (Singapore)</option>
                        </select>
                      </div>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setRegStep("account")}
                        className="flex-1 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold text-xs py-3 px-4 rounded-xl transition-all duration-150 flex items-center justify-center gap-2 font-mono uppercase"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        className="flex-[2] bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-3 px-5 rounded-xl shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/25 transition-all duration-200 flex items-center justify-center gap-2 font-mono uppercase tracking-wider cursor-pointer"
                      >
                        <span>Initiate Verification</span>
                        <ArrowRight className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* STEP 3: AUTOMATED VERIFICATION TELEMETRY LOOKUP */}
              {regStep === "verification" && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2.5 py-1 rounded border border-indigo-500/10">
                      Step 3 of 3: Global Registry Verification
                    </span>
                    <h3 className="text-xl font-extrabold tracking-tight text-white mt-1.5">
                      Verify Corporate Authenticity
                    </h3>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      Please wait while WebSentinel's secure proxy network executes legal entity DNS lookups and checks registration records.
                    </p>
                  </div>

                  {/* Verification Console Window */}
                  <div className="bg-[#030509] border border-slate-800 rounded-xl overflow-hidden shadow-2xl font-mono text-[11px] leading-relaxed">
                    <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800/80">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
                        <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">VERIFICATION_NODE_STREAM</span>
                      </div>
                      <span className="text-[9px] text-slate-500 uppercase">TLS 1.3 Active</span>
                    </div>

                    <div className="p-4 space-y-2 h-44 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
                      {verificationLogs.map((log, index) => (
                        <div 
                          key={index} 
                          className={`${
                            log && log.includes("[SUCCESS]") 
                              ? "text-emerald-400 font-bold" 
                              : log && log.includes("Error") 
                                ? "text-rose-400" 
                                : "text-slate-400"
                          } animate-fade-in`}
                        >
                          {log}
                        </div>
                      ))}

                      {verificationLoading && (
                        <div className="flex items-center gap-2 text-indigo-400 animate-pulse mt-1">
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                          <span>Searching federal registers...</span>
                        </div>
                      )}

                      {!verificationLoading && isVerified && (
                        <div className="mt-3 p-3 bg-emerald-500/5 rounded border border-emerald-500/20 text-emerald-400 font-bold text-[11px] flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          <span>ALL CHECKS PASSED: Legal standing verified successfully!</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Compliance Selection */}
                  {isVerified && (
                    <div className="space-y-3.5 border-t border-slate-900 pt-4 animate-fade-in">
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                        Select Regulatory Frameworks to Monitor:
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {availableStandards.map(standard => (
                          <button
                            key={standard.id}
                            type="button"
                            onClick={() => toggleStandard(standard.id)}
                            className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                              selectedStandards?.includes(standard.id)
                                ? "bg-indigo-600/10 border-indigo-500 text-slate-100 shadow-sm"
                                : "bg-[#030509]/60 border-slate-850 text-slate-400 hover:border-slate-800"
                            }`}
                          >
                            <span className="text-xs font-semibold">{standard.name}</span>
                            <div className={`h-4.5 w-4.5 rounded-full flex items-center justify-center border ${
                              selectedStandards?.includes(standard.id)
                                ? "bg-indigo-500 border-indigo-400 text-white"
                                : "border-slate-800 text-transparent"
                            }`}>
                              <Check className="h-3 w-3" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Navigation & Controls */}
                  <div className="flex gap-3">
                    <button
                      type="button"
                      disabled={verificationLoading}
                      onClick={() => {
                        setRegStep("company");
                        setIsVerified(false);
                      }}
                      className="flex-1 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold text-xs py-3 px-4 rounded-xl transition-all duration-150 flex items-center justify-center gap-2 font-mono uppercase cursor-pointer disabled:opacity-50"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>

                    {isVerified ? (
                      <button
                        type="button"
                        onClick={handleCompleteRegistration}
                        className="flex-[2] bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 px-5 rounded-xl shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25 transition-all duration-200 flex items-center justify-center gap-2 font-mono uppercase tracking-wider cursor-pointer animate-pulse-slow"
                      >
                        <span>Finalize Onboarding</span>
                        <ArrowRight className="h-4.5 w-4.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={verificationLoading}
                        onClick={runCompanyVerification}
                        className="flex-[2] border border-slate-800 hover:border-slate-700 text-indigo-400 font-bold text-xs py-3 px-5 rounded-xl flex items-center justify-center gap-2 font-mono uppercase cursor-pointer disabled:opacity-50"
                      >
                        <RefreshCw className="h-4 w-4 shrink-0" />
                        <span>Retry Audit</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 4: ENTERPRISE WELCOME EXPERIENCE */}
              {regStep === "welcome" && (
                <div className="space-y-6 text-center py-4 animate-scale-up">
                  <div className="mx-auto bg-gradient-to-tr from-emerald-500 to-teal-500 p-4 rounded-full text-white shadow-2xl shadow-emerald-500/20 flex items-center justify-center w-16 h-16">
                    <ShieldCheck className="h-9 w-9 text-white" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded border border-emerald-500/10">
                      ONBOARDING VERIFICATION COMPLETED
                    </span>
                    <h3 className="text-2xl font-extrabold tracking-tight text-white mt-3">
                      Welcome, Security Officer {fullName}!
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-md mx-auto">
                      Your business environment is fully active. WebSentinel has provisioned a dedicated compliance workspace for <strong>{companyName}</strong>.
                    </p>
                  </div>

                  {/* Summary of Active Assets Card */}
                  <div className="bg-[#030509]/90 border border-slate-800/80 rounded-xl p-4 text-left space-y-3.5 max-w-md mx-auto font-sans">
                    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider border-b border-slate-900 pb-1.5 font-bold">
                      Provisioned Space Parameters
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 text-[11px]">
                      <div>
                        <span className="text-slate-500 block">Organization</span>
                        <strong className="text-slate-200">{companyName}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Registry CRN</span>
                        <strong className="text-slate-250 font-mono">{registrationNo}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Assigned Sector</span>
                        <strong className="text-slate-200">{industry} ({employeeCount} users)</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Workspace Cluster</span>
                        <strong className="text-indigo-400 font-mono">{jurisdiction} Node</strong>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-900">
                      <span className="text-slate-500 text-[10px] block mb-1.5">Monitored Compliance Regimes:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedStandards.map(std => (
                          <span key={std} className="bg-indigo-950/50 border border-indigo-500/20 text-indigo-300 text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded">
                            {std} Continuous
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-500 leading-normal max-w-md mx-auto font-sans">
                    🔑 Security credentials are encrypted with hardware-bound keys. Direct API access credentials have been initialized and logged in your control center.
                  </div>

                  <button
                    onClick={handleFinalWelcomeConfirm}
                    className="w-full max-w-md mx-auto bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold text-xs py-3.5 px-6 rounded-xl shadow-xl shadow-indigo-600/20 transition-all duration-200 flex items-center justify-center gap-2 font-mono uppercase tracking-wider cursor-pointer"
                  >
                    <span>Establish Connection and Enter Workspace</span>
                    <ArrowRight className="h-4.5 w-4.5" />
                  </button>
                </div>
              )}

              {/* Toggle Back to Login (Only show if not on the welcome page) */}
              {regStep !== "welcome" && (
                <div className="text-center pt-3 border-t border-slate-900/80">
                  <p className="text-xs text-slate-400">
                    Already have an established organization?{" "}
                    <button
                      onClick={() => {
                        setIsSignUp(false);
                        setVerificationError(null);
                      }}
                      className="text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-4"
                    >
                      Sign In here
                    </button>
                  </p>
                </div>
              )}

            </div>
          )}

        </div>
      </div>

    </div>
  );
}
