import React, { useState, useEffect } from "react";
import { ShieldAlert, Shield, Loader2, Key, Users, Eye, Database, CheckCircle, AlertTriangle, HelpCircle, Search, Clock, BarChart3, Sparkles, FileText, Globe, Server, Map, Target } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScanConsole from "./components/ScanConsole";
import ReportViewer from "./components/ReportViewer";
import HistoryList from "./components/HistoryList";
import BillingManager from "./components/BillingManager";
import AuthPortal from "./components/AuthPortal";
import MonitoringScheduler from "./components/MonitoringScheduler";
import ComplianceAnalytics from "./components/ComplianceAnalytics";
import ConsentManager from "./components/ConsentManager";
import PolicyGenerator from "./components/PolicyGenerator";
import VendorRisk from "./components/VendorRisk";
import DataMapping from "./components/DataMapping";
import IncidentRegister from "./components/IncidentRegister";
import DSARPortal from "./components/DSARPortal";
import Integrations from "./components/Integrations";
import BenchmarkComparison from "./components/BenchmarkComparison";
import { ScanResult, SubscriptionStatus, IntegrationStatus } from "./types";
import { useToast } from "./components/ToastContext";

export default function App() {
  const { successToast, errorToast, infoToast, warningToast } = useToast();

  // Authentication & Role Management States
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem("websentinel_auth") === "true";
  });
  const [companyName, setCompanyName] = useState<string>(() => {
    return localStorage.getItem("websentinel_company") || "FinTech Enterprise Solutions";
  });
  const [currentRole, setCurrentRole] = useState<"admin" | "client">(() => {
    const email = localStorage.getItem("websentinel_email") || "";
    return email.trim().toLowerCase() === "eng.ibrahimfayez@gmail.com" ? "admin" : "client";
  });

  // State managers
  const [integrations, setIntegrations] = useState<IntegrationStatus>({
    supabase: false,
    lemonSqueezy: false,
    resend: false,
    gemini: false,
  });

  const [subscription, setSubscription] = useState<SubscriptionStatus>({
    tier: "free",
    active: false,
    customerId: null,
    subscriptionId: null,
    renewsAt: null,
  });

  const [scans, setScans] = useState<ScanResult[]>([]);
  const [activeScan, setActiveScan] = useState<ScanResult | null>(null);
  
  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem("websentinel_email") || "eng.ibrahimfayez@gmail.com";
  });
  const [isScanning, setIsScanning] = useState(false);
  const [isBillingOpen, setIsBillingOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"scanner" | "scheduler" | "analytics" | "benchmarks" | "consent" | "policies" | "vendors" | "data-map" | "incidents" | "dsar" | "integrations">("scanner");
  const [error, setError] = useState<string | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);

  // Initialize and fetch app data on startup
  const fetchAppDataForEmail = async (targetEmail: string) => {
    try {
      const emailParam = encodeURIComponent(targetEmail);
      const [configRes, subRes, historyRes] = await Promise.all([
        fetch("/api/config"),
        fetch(`/api/subscription?email=${emailParam}`),
        fetch(`/api/history?email=${emailParam}`),
      ]);

      if (configRes.ok) setIntegrations(await configRes.json());
      if (subRes.ok) setSubscription(await subRes.json());
      if (historyRes.ok) {
        const historyData = await historyRes.json();
        setScans(historyData);
        if (historyData.length > 0) {
          setActiveScan(historyData[0]); // Load newest by default
        } else {
          setActiveScan(null);
        }
      }
    } catch (e) {
      console.error("Failed to load initial full-stack data:", e);
      setError("WebSentinel API server is currently initializing or unreachable. Please verify system logs.");
    } finally {
      setInitialLoading(false);
    }
  };

  const fetchAppData = async () => {
    await fetchAppDataForEmail(userEmail);
  };

  const handleLogin = (email: string, company: string) => {
    const isOwner = email.trim().toLowerCase() === "eng.ibrahimfayez@gmail.com";
    setIsAuthenticated(true);
    setUserEmail(email);
    setCompanyName(company);
    setCurrentRole(isOwner ? "admin" : "client");
    localStorage.setItem("websentinel_auth", "true");
    localStorage.setItem("websentinel_company", company);
    localStorage.setItem("websentinel_email", email);
    
    // Instantly load that specific user's secure partitioned workspace data
    fetchAppDataForEmail(email);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("websentinel_auth");
    localStorage.removeItem("websentinel_company");
    localStorage.removeItem("websentinel_email");
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("billing_success") === "true") {
      const emailQuery = urlParams.get("email");
      if (emailQuery) {
        const cleanMail = emailQuery.trim().toLowerCase();
        setUserEmail(cleanMail);
        localStorage.setItem("websentinel_email", cleanMail);
        localStorage.setItem("websentinel_auth", "true");
        setIsAuthenticated(true);
        // Force state update from server
        fetchAppDataForEmail(cleanMail);
      }
      // Remove query parameters from URL for clean browser state
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchAppData();
    } else {
      setInitialLoading(false);
    }
  }, [isAuthenticated, userEmail]);

  // Update subscription status in server db
  const handleUpdateSubscription = async (tier: "free" | "pro") => {
    try {
      const res = await fetch("/api/subscription/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, tier }),
      });
      if (res.ok) {
        const data = await res.json();
        setSubscription(data.subscription);
      }
    } catch (e) {
      console.error("Failed to update subscription status:", e);
    }
  };

  // Trigger web scan audit
  const handleTriggerScan = async (url: string, standard: string, email: string) => {
    setIsScanning(true);
    setError(null);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, standard, email: userEmail }),
      });

      if (!res.ok) {
        throw new Error("Audit engine returned a bad response");
      }

      const result = await res.json();
      setScans((prev) => [result, ...prev]);
      setActiveScan(result);
    } catch (e) {
      console.error("Scan failed:", e);
      setError("Compliance scanning failed. Verify server log connection credentials.");
      errorToast("Compliance Scan Failed", "The target audit server is offline or unreachable. Please try again.");
    } finally {
      setIsScanning(false);
    }
  };

  // Delete scan history item
  const handleDeleteScan = async (id: string) => {
    try {
      const res = await fetch("/api/history/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, id }),
      });
      if (res.ok) {
        const deletedScan = scans.find(s => s.id === id);
        setScans((prev) => prev.filter((s) => s.id !== id));
        if (activeScan?.id === id) {
          setActiveScan(null);
        }
        successToast("Scan Deleted", `The compliance audit report for ${deletedScan?.url || "domain"} was removed.`);
      } else {
        errorToast("Delete Failed", "Failed to remove the requested scan from history.");
      }
    } catch (e) {
      console.error("Failed to delete log archive:", e);
      errorToast("Delete Error", "An error occurred while deleting the scan report.");
    }
  };

  if (initialLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-slate-450">
        <Loader2 className="h-6 w-6 text-indigo-500 animate-spin mb-4" />
        <span className="text-xs font-semibold tracking-wide uppercase">Initializing WebSentinel Dashboard...</span>
      </div>
    );
  }

  // Intercept for Portal Login
  if (!isAuthenticated) {
    return <AuthPortal onLoginSuccess={handleLogin} />;
  }

  // Dynamic realistic calculations based on the user's actual workspace scan history
  const totalScans = scans.length;
  const uniqueDomainsScanned = Array.from(
    new Set(
      scans.map((s) => {
        try {
          return new URL(s.url).hostname;
        } catch {
          return s.url;
        }
      })
    )
  ).length;

  const averageHealthScore =
    scans.length > 0
      ? Math.round(scans.reduce((sum, s) => sum + s.score, 0) / scans.length)
      : 0;

  const activeVulnerabilities = scans.reduce(
    (sum, s) =>
      sum +
      (s.issues?.filter((i) => i.status === "failed" && i.severity === "high")
        .length || 0),
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between font-sans">
      <div>


        {/* Header Block */}
        <Header
          integrations={integrations}
          userEmail={userEmail}
          setUserEmail={setUserEmail}
          subscriptionTier={subscription.tier}
          onUpgradeClick={() => setIsBillingOpen(true)}
          onLogout={handleLogout}
          companyName={companyName}
        />

        {/* Global Error Banner */}
        {error && (
          <div className="max-w-7xl mx-auto mt-4 px-6 no-print">
            <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs px-4 py-3 rounded-lg flex items-start gap-2.5 shadow-sm">
              <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5 text-rose-600" />
              <div>
                <span className="font-bold">Audit Exception Detected:</span> {error}
              </div>
            </div>
          </div>
        )}



        {/* Corporate Metrics Overview Dashboard */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-0 md:py-8 md:pb-0 no-print">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* KPI 1: Active checks */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between h-28 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Monitored Domains</span>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-black tracking-tight text-slate-900">
                  {uniqueDomainsScanned}
                </span>
                <span className="text-[9px] font-mono font-extrabold text-emerald-700 bg-emerald-500/10 border border-emerald-500/10 px-2.5 py-0.5 rounded-md">
                  Active
                </span>
              </div>
            </div>

            {/* KPI 2: Average compliance */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between h-28 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Avg. Compliance Health</span>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-black tracking-tight text-indigo-650">
                  {scans.length > 0 ? `${averageHealthScore}%` : "No audits yet"}
                </span>
                <div className="w-16 h-1.5 bg-indigo-100 rounded-full overflow-hidden mb-2 shadow-inner">
                  <div 
                    className="h-full bg-indigo-600 rounded-full transition-all duration-500" 
                    style={{ width: `${scans.length > 0 ? averageHealthScore : 0}%` }}
                  />
                </div>
              </div>
            </div>

            {/* KPI 3: Critical Gaps */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between h-28 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Critical Threat Gaps</span>
              <div className="flex items-end justify-between">
                <span className={`text-3xl font-black tracking-tight ${activeVulnerabilities > 0 ? "text-rose-600" : "text-emerald-600"}`}>
                  {activeVulnerabilities}
                </span>
                <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                  {activeVulnerabilities > 0 ? "Action Required" : "Shield Secure"}
                </span>
              </div>
            </div>

            {/* KPI 4: Active Plan */}
            <div className="bg-gradient-to-tr from-indigo-50 to-white border border-indigo-200/80 rounded-2xl p-5 flex flex-col justify-between h-28 shadow-[0_8px_30px_rgba(15,23,42,0.02)] relative overflow-hidden">
              <span className="text-[10px] font-mono font-bold text-indigo-700 uppercase tracking-widest">Your Pricing Plan</span>
              <div className="flex items-end justify-between relative z-10">
                <div>
                  <span className="text-2xl font-black text-indigo-900 uppercase">
                    {subscription.tier === "pro" ? "Pro Pack" : "Free Plan"}
                  </span>
                  <div className="text-[9px] text-indigo-600/80 font-mono mt-0.5 font-bold uppercase tracking-wider">
                    {subscription.tier === "pro" ? "Full active features" : "Restricted standard view"}
                  </div>
                </div>
                <button
                  onClick={() => setIsBillingOpen(true)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-[9px] font-bold font-mono uppercase tracking-widest px-3 py-2 rounded-xl border border-slate-950 transition-all cursor-pointer shrink-0"
                >
                  Manage
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Navigation Tabs - Enterprise Integrated Modules */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 no-print">
          <div className="bg-slate-100 p-1.5 rounded-2xl border border-slate-200/80 flex flex-wrap gap-1 shadow-inner">
            <button
              onClick={() => setActiveTab("scanner")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "scanner"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <Search className="h-4 w-4 text-indigo-500" />
              <span>On-Demand Scanner</span>
            </button>

            <button
              onClick={() => setActiveTab("scheduler")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "scheduler"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <Clock className="h-4 w-4 text-indigo-500" />
              <span>Continuous Monitoring</span>
            </button>

            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "analytics"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <BarChart3 className="h-4 w-4 text-indigo-500" />
              <span>Executive Analytics</span>
            </button>
            
            <button
              onClick={() => setActiveTab("benchmarks")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "benchmarks"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <Target className="h-4 w-4 text-indigo-500" />
              <span>Benchmarks</span>
            </button>
            
            <button
              onClick={() => setActiveTab("consent")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "consent"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <Globe className="h-4 w-4 text-indigo-500" />
              <span>Consent Manager</span>
            </button>
            
            <button
              onClick={() => setActiveTab("policies")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "policies"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <FileText className="h-4 w-4 text-indigo-500" />
              <span>Policies</span>
            </button>
            
            <button
              onClick={() => setActiveTab("vendors")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "vendors"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <Server className="h-4 w-4 text-indigo-500" />
              <span>Vendor Risk</span>
            </button>
            
            <button
              onClick={() => setActiveTab("data-map")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "data-map"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <Map className="h-4 w-4 text-indigo-500" />
              <span>Data Map</span>
            </button>

            <button
              onClick={() => setActiveTab("incidents")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "incidents"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <ShieldAlert className="h-4 w-4 text-indigo-500" />
              <span>Incidents</span>
            </button>

            <button
              onClick={() => setActiveTab("dsar")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "dsar"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <Users className="h-4 w-4 text-indigo-500" />
              <span>DSAR Portal</span>
            </button>

            <button
              onClick={() => setActiveTab("integrations")}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "integrations"
                  ? "bg-white text-indigo-750 shadow-sm border border-slate-200/40"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              }`}
            >
              <Database className="h-4 w-4 text-indigo-500" />
              <span>Integrations</span>
            </button>
          </div>
        </div>

        {/* Primary Dashboard Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-8">
          {activeTab === "scanner" && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8 items-start animate-fade-in">
              {/* Sidebar Columns (Archives/Logs) */}
              <div className="lg:col-span-1 no-print">
                <HistoryList
                  scans={scans}
                  activeScanId={activeScan?.id || null}
                  onSelectScan={(scan) => setActiveScan(scan)}
                  onDeleteScan={handleDeleteScan}
                />
              </div>

              {/* Core Workstations */}
              <div className="lg:col-span-3 space-y-6 md:space-y-8">
                {/* Scanner Console Panel */}
                <div className="no-print">
                  <ScanConsole
                    onTriggerScan={handleTriggerScan}
                    isScanning={isScanning}
                    subscription={subscription}
                    onUpgradeClick={() => setIsBillingOpen(true)}
                    userEmail={userEmail}
                    setUserEmail={setUserEmail}
                  />
                </div>

                {/* Scan Results Viewport */}
                <div>
                  {activeScan ? (
                    <ReportViewer
                      report={activeScan}
                      subscription={subscription}
                      onUpgradeClick={() => setIsBillingOpen(true)}
                    />
                  ) : (
                    <div className="border border-dashed border-slate-200 rounded-lg p-8 md:p-12 text-center bg-white shadow-sm">
                      <Shield className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-sm font-bold text-slate-800">No Target Scan Loaded</h3>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto mt-2 leading-relaxed">
                        Please enter a target domain above and initialize a scan to review regulatory compliance scores and remediation guidebooks.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "scheduler" && (
            <div className="animate-fade-in">
              <MonitoringScheduler
                subscription={subscription}
                onUpgradePrompt={() => setIsBillingOpen(true)}
              />
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="animate-fade-in">
              <ComplianceAnalytics scans={scans} />
            </div>
          )}

          {activeTab === "benchmarks" && (
            <div className="animate-fade-in">
              <BenchmarkComparison />
            </div>
          )}

          {activeTab === "consent" && (
            <div className="animate-fade-in">
              <ConsentManager />
            </div>
          )}

          {activeTab === "policies" && (
            <div className="animate-fade-in">
              <PolicyGenerator />
            </div>
          )}

          {activeTab === "vendors" && (
            <div className="animate-fade-in">
              <VendorRisk />
            </div>
          )}

          {activeTab === "data-map" && (
            <div className="animate-fade-in">
              <DataMapping />
            </div>
          )}

          {activeTab === "incidents" && (
            <div className="animate-fade-in">
              <IncidentRegister />
            </div>
          )}

          {activeTab === "dsar" && (
            <div className="animate-fade-in">
              <DSARPortal />
            </div>
          )}

          {activeTab === "integrations" && (
            <div className="animate-fade-in">
              <Integrations />
            </div>
          )}
        </main>
      </div>

      {/* Lemon Squeezy Simulated Payment Drawer */}
      {isBillingOpen && (
        <BillingManager
          subscription={subscription}
          onClose={() => setIsBillingOpen(false)}
          onUpdateSubscription={handleUpdateSubscription}
          integrationsConfigured={{ lemonSqueezy: integrations.lemonSqueezy }}
          userEmail={userEmail}
        />
      )}

      {/* Hardcoded Legal Disclaimer Footer */}
      <Footer />
    </div>
  );
}
