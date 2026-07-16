import React, { useState, useEffect } from "react";
import {
  ShieldCheck, Shield, Loader2, Activity, History, FileText,
  Settings, Bell, Search, Building, Zap, ChevronDown, Globe,
  BarChart3, AlertTriangle, ShieldAlert, ArrowUpRight, Play,
  CheckCircle, ChevronRight, LogOut, Clock, Target, Server,
  Map, Users, Database, Crown, Sparkles, Lock, Info,
} from "lucide-react";
import ScanConsole from "./components/ScanConsole";
import ReportViewer from "./components/ReportViewer";
import HistoryList from "./components/HistoryList";
import BillingManager from "./components/BillingManager";
import AuthPortal from "./components/AuthPortal";
import LandingPage from "./components/LandingPage";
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

type Tab =
  | "scanner" | "history" | "scheduler" | "analytics" | "benchmarks"
  | "consent" | "policies" | "vendors" | "data-map" | "incidents"
  | "dsar" | "integrations";

const NAV_PRIMARY: { tab: Tab; label: string; Icon: React.ElementType }[] = [
  { tab: "scanner",      label: "Scanner",              Icon: Activity     },
  { tab: "history",      label: "Scan History",         Icon: History      },
  { tab: "analytics",    label: "Analytics",            Icon: BarChart3    },
  { tab: "scheduler",    label: "Monitoring",           Icon: Clock        },
  { tab: "benchmarks",   label: "Benchmarks",           Icon: Target       },
];

const NAV_SECONDARY: { tab: Tab; label: string; Icon: React.ElementType }[] = [
  { tab: "consent",      label: "Consent Manager",      Icon: Globe        },
  { tab: "policies",     label: "Policies",             Icon: FileText     },
  { tab: "vendors",      label: "Vendor Risk",          Icon: Server       },
  { tab: "data-map",     label: "Data Map",             Icon: Map          },
  { tab: "incidents",    label: "Incidents",            Icon: ShieldAlert  },
  { tab: "dsar",         label: "DSAR Portal",          Icon: Users        },
  { tab: "integrations", label: "Integrations",         Icon: Database     },
];

const PAGE_TITLES: Record<Tab, string> = {
  scanner:      "Compliance Scanner",
  history:      "Scan History",
  analytics:    "Executive Analytics",
  scheduler:    "Continuous Monitoring",
  benchmarks:   "Benchmarks",
  consent:      "Consent Manager",
  policies:     "Policy Generator",
  vendors:      "Vendor Risk",
  "data-map":   "Data Mapping",
  incidents:    "Incident Register",
  dsar:         "DSAR Portal",
  integrations: "Integrations",
};

export default function App() {
  const { successToast, errorToast, infoToast } = useToast();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    () => localStorage.getItem("websentinel_auth") === "true"
  );
  // show landing page only when NOT already authenticated
  const [showLanding, setShowLanding] = useState<boolean>(
    () => localStorage.getItem("websentinel_auth") !== "true"
  );
  const [companyName, setCompanyName] = useState<string>(
    () => localStorage.getItem("websentinel_company") || "Acme Corp"
  );
  const [integrations, setIntegrations] = useState<IntegrationStatus>({
    supabase: false, lemonSqueezy: false, resend: false, gemini: false,
  });
  const [subscription, setSubscription] = useState<SubscriptionStatus>({
    tier: "free", active: false, customerId: null, subscriptionId: null, renewsAt: null,
  });
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [activeScan, setActiveScan] = useState<ScanResult | null>(null);
  const [userEmail, setUserEmail] = useState(
    () => localStorage.getItem("websentinel_email") || ""
  );
  const [isScanning, setIsScanning] = useState(false);
  const [isBillingOpen, setIsBillingOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("scanner");
  const [error, setError] = useState<string | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);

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
        const data = await historyRes.json();
        setScans(data);
        setActiveScan(data.length > 0 ? data[0] : null);
      }
    } catch {
      setError("WebSentinel API server is initializing or unreachable.");
    } finally {
      setInitialLoading(false);
    }
  };

  const handleLogin = (email: string, company: string) => {
    setIsAuthenticated(true);
    setUserEmail(email);
    setCompanyName(company);
    localStorage.setItem("websentinel_auth", "true");
    localStorage.setItem("websentinel_company", company);
    localStorage.setItem("websentinel_email", email);
    fetchAppDataForEmail(email);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowLanding(true);
    localStorage.removeItem("websentinel_auth");
    localStorage.removeItem("websentinel_company");
    localStorage.removeItem("websentinel_email");
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("billing_success") === "true") {
      const em = params.get("email");
      if (em) {
        const clean = em.trim().toLowerCase();
        setUserEmail(clean);
        localStorage.setItem("websentinel_email", clean);
        localStorage.setItem("websentinel_auth", "true");
        setIsAuthenticated(true);
        fetchAppDataForEmail(clean);
      }
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) fetchAppDataForEmail(userEmail);
    else setInitialLoading(false);
  }, [isAuthenticated, userEmail]);

  const handleUpdateSubscription = async (tier: "free" | "pro" | "enterprise") => {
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
    } catch { /* silent */ }
  };

  const handleTriggerScan = async (url: string, standard: string, email: string) => {
    setIsScanning(true);
    setError(null);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, standard, email: userEmail }),
      });
      if (!res.ok) throw new Error("Audit engine returned a bad response");
      const result = await res.json();
      setScans((prev) => [result, ...prev]);
      setActiveScan(result);
    } catch {
      setError("Compliance scanning failed. Please try again.");
      errorToast("Scan Failed", "The audit engine returned an error.");
    } finally {
      setIsScanning(false);
    }
  };

  const handleDeleteScan = async (id: string) => {
    try {
      const res = await fetch("/api/history/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, id }),
      });
      if (res.ok) {
        const deleted = scans.find(s => s.id === id);
        setScans(prev => prev.filter(s => s.id !== id));
        if (activeScan?.id === id) setActiveScan(null);
        successToast("Deleted", `Removed report for ${deleted?.url || "domain"}.`);
      }
    } catch { errorToast("Error", "Could not delete scan."); }
  };

  // ── Loading ─────────────────────────────────────────────────────────────
  if (initialLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-3">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="h-7 w-7 text-blue-600" />
          <span className="text-xl font-semibold text-slate-900">WebSentinel</span>
        </div>
        <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
        <span className="text-sm text-slate-500">Initialising your workspace…</span>
      </div>
    );
  }

  // Show landing marketing page first, then auth portal
  if (!isAuthenticated && showLanding) {
    return (
      <LandingPage
        onGetStarted={() => setShowLanding(false)}
        onSignIn={() => setShowLanding(false)}
      />
    );
  }

  if (!isAuthenticated) return <AuthPortal onLoginSuccess={handleLogin} onBack={() => setShowLanding(true)} />;

  // ── Derived metrics ──────────────────────────────────────────────────────
  const uniqueDomains = Array.from(new Set(scans.map(s => {
    try { return new URL(s.url).hostname; } catch { return s.url; }
  }))).length;

  const avgScore = scans.length > 0
    ? Math.round(scans.reduce((sum, s) => sum + s.score, 0) / scans.length)
    : 0;

  const criticalIssues = scans.reduce(
    (sum, s) => sum + (s.issues?.filter(i => i.status === "failed" && i.severity === "high").length || 0), 0
  );

  const latestRisk = activeScan?.businessRiskRating || (scans.length === 0 ? "—" : "Moderate");

  const isPro = subscription.tier === "pro" || subscription.tier === "enterprise";
  const isEnterprise = subscription.tier === "enterprise";

  // initials for avatar
  const initials = (companyName || "WS").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  // ── Sidebar NavLink helper ───────────────────────────────────────────────
  const NavLink = ({ tab, label, Icon }: { tab: Tab; label: string; Icon: React.ElementType }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center w-full px-3 py-2 text-sm font-medium rounded-md transition-colors text-left ${
        activeTab === tab
          ? "bg-blue-50 text-blue-700"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      <Icon className={`w-4 h-4 mr-3 shrink-0 ${activeTab === tab ? "text-blue-600" : "text-slate-400"}`} />
      {label}
    </button>
  );

  // ── Score color helper ───────────────────────────────────────────────────
  const scoreColor = (s: number) =>
    s >= 85 ? "bg-emerald-500" : s >= 65 ? "bg-amber-400" : "bg-rose-500";

  const gradeColors: Record<string, string> = {
    A: "bg-emerald-50 text-emerald-700 border-emerald-200",
    B: "bg-blue-50 text-blue-700 border-blue-200",
    C: "bg-amber-50 text-amber-700 border-amber-200",
    D: "bg-orange-50 text-orange-700 border-orange-200",
    F: "bg-rose-50 text-rose-700 border-rose-200",
  };

  const statusColors: Record<string, string> = {
    passed:  "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    failed:  "bg-rose-50 text-rose-700 border-rose-200",
  };

  // ── Main render ──────────────────────────────────────────────────────────
  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans overflow-hidden">

      {/* ── SIDEBAR ─────────────────────────────────────────────────────── */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-slate-100 shrink-0">
          <ShieldCheck className="w-6 h-6 text-blue-600 mr-2.5 shrink-0" />
          <span className="font-semibold text-[17px] tracking-tight text-slate-900">WebSentinel</span>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-0.5">
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2 px-2">Navigation</p>
          {NAV_PRIMARY.map(n => <NavLink key={n.tab} {...n} />)}

          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-5 mb-2 px-2">Compliance Suite</p>
          {NAV_SECONDARY.map(n => <NavLink key={n.tab} {...n} />)}
        </nav>

        {/* Bottom: plan card + user */}
        <div className="p-4 border-t border-slate-100 space-y-3 shrink-0">
          {/* Plan card */}
          {!isEnterprise ? (
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <h4 className="text-sm font-medium text-slate-900 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" />
                {isPro ? "Pro Plan" : "Free Plan"}
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                {uniqueDomains} / {isPro ? "50" : "5"} domains scanned
              </p>
              <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                <div
                  className="bg-blue-600 h-1.5 rounded-full transition-all"
                  style={{ width: `${Math.min((uniqueDomains / (isPro ? 50 : 5)) * 100, 100)}%` }}
                />
              </div>
              <button
                onClick={() => setIsBillingOpen(true)}
                className="text-xs text-blue-600 font-medium mt-2 w-full text-left hover:text-blue-700"
              >
                {isPro ? "Manage plan →" : "Upgrade →"}
              </button>
            </div>
          ) : (
            <div className="bg-violet-50 p-3 rounded-lg border border-violet-200">
              <h4 className="text-sm font-medium text-violet-900 flex items-center gap-1.5">
                <Crown className="w-4 h-4 text-violet-600" />
                Enterprise Plan
              </h4>
              <p className="text-xs text-violet-700 mt-1">Unlimited domains · API access</p>
            </div>
          )}

          {/* User profile */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center w-full px-2 py-2 text-sm font-medium text-slate-700 rounded-md hover:bg-slate-50 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs mr-3 shrink-0">
                {initials}
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="text-sm font-medium text-slate-900 truncate">{companyName}</div>
                <div className="text-xs text-slate-500 truncate">{userEmail}</div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
            {profileOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-1 bg-white border border-slate-200 rounded-lg shadow-lg py-1 z-50">
                <button
                  onClick={() => { setIsBillingOpen(true); setProfileOpen(false); }}
                  className="flex items-center w-full px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                >
                  <Sparkles className="w-4 h-4 mr-2 text-slate-400" /> Manage Subscription
                </button>
                <div className="border-t border-slate-100 my-1" />
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
                >
                  <LogOut className="w-4 h-4 mr-2" /> Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* ── MAIN CONTENT ────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Top header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <h1 className="text-lg font-semibold text-slate-900">{PAGE_TITLES[activeTab]}</h1>
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <button
                onClick={() => { if (searchQuery.trim()) setActiveTab("scanner"); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors"
                tabIndex={-1}
              >
                <Search className="w-4 h-4" />
              </button>
              <input
                type="text"
                placeholder="Search domains…"
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); if (e.target.value.trim()) setActiveTab("scanner"); }}
                onKeyDown={e => { if (e.key === "Enter" && searchQuery.trim()) setActiveTab("scanner"); if (e.key === "Escape") setSearchQuery(""); }}
                className="pl-9 pr-8 py-1.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-56 transition-shadow"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors text-xs font-bold">
                  ✕
                </button>
              )}
            </div>
            <div className="relative">
              <button
                onClick={() => setNotifOpen(o => !o)}
                className="relative p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {criticalIssues > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white animate-pulse" />
                )}
              </button>
              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-20 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                      <span className="text-sm font-semibold text-slate-900">Notifications</span>
                      {criticalIssues > 0 && (
                        <span className="text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-100 px-2 py-0.5 rounded-full">
                          {criticalIssues} critical
                        </span>
                      )}
                    </div>
                    <div className="max-h-72 overflow-y-auto">
                      {scans.length === 0 ? (
                        <div className="py-8 text-center">
                          <Bell className="w-6 h-6 text-slate-300 mx-auto mb-2" />
                          <p className="text-sm text-slate-400">Run your first audit to see alerts</p>
                        </div>
                      ) : criticalIssues === 0 ? (
                        <div className="py-8 text-center">
                          <ShieldCheck className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
                          <p className="text-sm font-medium text-slate-700">All clear</p>
                          <p className="text-xs text-slate-400 mt-1">No critical issues detected</p>
                        </div>
                      ) : (
                        activeScan?.issues
                          ?.filter(i => i.severity === "high" && i.status === "failed")
                          .slice(0, 6)
                          .map(issue => (
                            <div key={issue.id} className="flex gap-3 px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors">
                              <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-slate-800 leading-snug">{issue.title}</p>
                                <p className="text-[11px] text-slate-400 mt-0.5 capitalize">{issue.category}</p>
                              </div>
                            </div>
                          ))
                      )}
                    </div>
                    {scans.length > 0 && (
                      <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50">
                        <button
                          onClick={() => { setActiveTab("scanner"); setNotifOpen(false); }}
                          className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          View full report →
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
            <div className="h-5 w-px bg-slate-200" />
            <button className="hidden sm:flex items-center px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors shadow-sm">
              <Building className="w-4 h-4 mr-2 text-slate-400" />
              {companyName}
            </button>
          </div>
        </header>

        {/* Scrollable page content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 max-w-[1400px] mx-auto space-y-6">

            {/* Global error banner */}
            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 text-sm px-4 py-3 rounded-lg flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <span><strong>Audit exception:</strong> {error}</span>
              </div>
            )}

            {/* ── SCANNER TAB ─────────────────────────────────────────── */}
            {activeTab === "scanner" && (
              <>
                {/* KPI Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Compliance Score */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-sm font-medium text-slate-500">Compliance Score</h3>
                      <div className="p-2 bg-blue-50 rounded-lg"><BarChart3 className="w-4 h-4 text-blue-600" /></div>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-slate-900">{scans.length > 0 ? avgScore : "—"}</span>
                      {scans.length > 0 && <span className="text-sm text-slate-500">/100</span>}
                    </div>
                    <p className="mt-2 text-xs text-slate-500">
                      {scans.length > 0 ? `Avg. across ${scans.length} scan${scans.length !== 1 ? "s" : ""}` : "Run your first scan"}
                    </p>
                  </div>

                  {/* Active Standard */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-sm font-medium text-slate-500">Active Standard</h3>
                      <div className="p-2 bg-indigo-50 rounded-lg"><ShieldCheck className="w-4 h-4 text-indigo-600" /></div>
                    </div>
                    <div className="text-2xl font-bold text-slate-900">
                      {activeScan?.standard || "GDPR"}
                    </div>
                    <div className="mt-2">
                      <span className="inline-block text-xs bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded font-medium">
                        {isPro ? "All standards" : "Free tier"}
                      </span>
                    </div>
                  </div>

                  {/* Issues Found */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-sm font-medium text-slate-500">Issues Found</h3>
                      <div className="p-2 bg-rose-50 rounded-lg"><AlertTriangle className="w-4 h-4 text-rose-600" /></div>
                    </div>
                    <div className="text-3xl font-bold text-slate-900">
                      {activeScan?.issues?.length ?? (scans.length > 0 ? "—" : 0)}
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      {criticalIssues > 0 ? (
                        <span className="text-rose-600 font-medium bg-rose-50 px-1.5 py-0.5 rounded">{criticalIssues} Critical</span>
                      ) : (
                        <span className="text-slate-500">No critical issues</span>
                      )}
                    </div>
                  </div>

                  {/* Risk Level */}
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-sm font-medium text-slate-500">Risk Level</h3>
                      <div className="p-2 bg-amber-50 rounded-lg"><ShieldAlert className="w-4 h-4 text-amber-600" /></div>
                    </div>
                    <div className="text-2xl font-bold text-slate-900">
                      {activeScan?.businessRiskRating?.replace(" Risk", "") || (scans.length > 0 ? latestRisk : "—")}
                    </div>
                    {scans.length > 0 && (
                      <div className="mt-3 flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                          <div
                            className="bg-amber-500 h-1.5 rounded-full"
                            style={{ width: activeScan?.businessRiskRating?.includes("Critical") ? "90%" : activeScan?.businessRiskRating?.includes("Minimal") ? "20%" : "55%" }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Scan Console */}
                <ScanConsole
                  onTriggerScan={handleTriggerScan}
                  isScanning={isScanning}
                  subscription={subscription}
                  onUpgradeClick={() => setIsBillingOpen(true)}
                  userEmail={userEmail}
                  setUserEmail={setUserEmail}
                />

                {/* Results grid: scan table + issues */}
                {(scans.length > 0 || activeScan) && (
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    {/* Recent scans table */}
                    <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                      <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                        <h2 className="text-base font-semibold text-slate-900">Recent Scans</h2>
                        <button
                          onClick={() => setActiveTab("history")}
                          className="text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors"
                        >
                          View All
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                          <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold tracking-wider border-b border-slate-200">
                            <tr>
                              <th className="px-6 py-3">Domain</th>
                              <th className="px-6 py-3">Score</th>
                              <th className="px-6 py-3">Grade</th>
                              <th className="px-6 py-3">Status</th>
                              <th className="px-6 py-3">Date</th>
                              <th className="px-6 py-3 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {(searchQuery.trim()
                              ? scans.filter(s => s.url.toLowerCase().includes(searchQuery.toLowerCase()))
                              : scans
                            ).slice(0, 8).map((scan) => {
                              const grade = scan.grade || "C";
                              const gradeBase = grade.charAt(0);
                              const statusKey = scan.issues?.some(i => i.status === "failed" && i.severity === "high") ? "failed" : scan.score >= 80 ? "passed" : "warning";
                              const scoreW = `${Math.min(scan.score, 100)}%`;
                              const scoreBar = scan.score >= 85 ? "bg-emerald-500" : scan.score >= 65 ? "bg-amber-400" : "bg-rose-500";
                              return (
                                <tr
                                  key={scan.id}
                                  onClick={() => setActiveScan(scan)}
                                  className={`hover:bg-slate-50 transition-colors cursor-pointer group ${activeScan?.id === scan.id ? "bg-blue-50/50" : ""}`}
                                >
                                  <td className="px-6 py-3.5">
                                    <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors truncate max-w-[180px]">
                                      {(() => { try { return new URL(scan.url).hostname; } catch { return scan.url; } })()}
                                    </div>
                                    <div className="text-xs text-slate-500 mt-0.5">{scan.standard}</div>
                                  </td>
                                  <td className="px-6 py-3.5">
                                    <div className="flex items-center gap-2">
                                      <span className="font-semibold text-slate-700 w-6 shrink-0">{scan.score}</span>
                                      <div className="w-16 bg-slate-100 rounded-full h-1.5">
                                        <div className={`${scoreBar} h-1.5 rounded-full`} style={{ width: scoreW }} />
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-6 py-3.5">
                                    <span className={`inline-flex items-center justify-center w-7 h-7 rounded text-xs font-bold border ${gradeColors[gradeBase] || gradeColors.C}`}>
                                      {grade}
                                    </span>
                                  </td>
                                  <td className="px-6 py-3.5">
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border capitalize ${statusColors[statusKey]}`}>
                                      {statusKey}
                                    </span>
                                  </td>
                                  <td className="px-6 py-3.5 text-slate-500 text-xs whitespace-nowrap">
                                    {new Date(scan.timestamp).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                                  </td>
                                  <td className="px-6 py-3.5 text-right">
                                    <button
                                      onClick={(e) => { e.stopPropagation(); setActiveScan(scan); }}
                                      className="text-blue-600 hover:text-blue-800 font-medium text-xs bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 px-3 py-1.5 rounded-md transition-colors shadow-sm"
                                    >
                                      Report
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Top issues panel */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                      <div className="flex justify-between items-center mb-5 shrink-0">
                        <h2 className="text-base font-semibold text-slate-900">Top Priority Issues</h2>
                        {activeScan?.issues?.filter(i => i.severity === "high").length ? (
                          <span className="bg-rose-50 text-rose-700 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border border-rose-100">
                            {activeScan.issues.filter(i => i.severity === "high").length} Critical
                          </span>
                        ) : null}
                      </div>
                      <div className="space-y-3 flex-1 overflow-y-auto pr-0.5">
                        {activeScan?.issues?.slice(0, 4).map((issue) => {
                          const sevColor = issue.severity === "high"
                            ? "bg-rose-50 text-rose-700 border-rose-100"
                            : issue.severity === "medium"
                            ? "bg-amber-50 text-amber-700 border-amber-100"
                            : "bg-slate-50 text-slate-600 border-slate-200";
                          return (
                            <div key={issue.id} className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group">
                              <div className="flex justify-between items-start mb-2">
                                <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${sevColor}`}>
                                  {issue.severity === "high" ? "High" : issue.severity === "medium" ? "Medium" : "Low"} Severity
                                </span>
                                <span className="text-xs text-slate-500 capitalize">{issue.category}</span>
                              </div>
                              <h4 className="text-sm font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors leading-snug">
                                {issue.title}
                              </h4>
                              <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{issue.description}</p>
                            </div>
                          );
                        }) || (
                          <div className="text-center py-8 text-slate-400">
                            <ShieldCheck className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                            <p className="text-sm">Run a scan to see issues</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Full report viewer */}
                {activeScan && (
                  <ReportViewer
                    report={activeScan}
                    subscription={subscription}
                    onUpgradeClick={() => setIsBillingOpen(true)}
                  />
                )}

                {/* Empty state */}
                {scans.length === 0 && !isScanning && (
                  <div className="bg-white rounded-xl border border-dashed border-slate-200 p-12 text-center">
                    <Shield className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-sm font-semibold text-slate-700">No audits yet</h3>
                    <p className="text-xs text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
                      Enter a domain above and click "Run Compliance Audit" to get your first AI-powered regulatory report.
                    </p>
                  </div>
                )}

                {/* Upgrade banner */}
                {!isEnterprise && (
                  <div className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between text-white relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2" />
                    <div className="relative z-10 flex items-center mb-4 md:mb-0">
                      <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center mr-4 border border-white/10 shrink-0">
                        <ShieldCheck className="w-5 h-5 text-blue-300" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white mb-0.5">Need continuous compliance monitoring?</h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          Automate daily scans, unlock all standards, and get API access with an Enterprise plan.
                        </p>
                      </div>
                    </div>
                    <div className="relative z-10 flex gap-3 shrink-0">
                      <button
                        onClick={() => setIsBillingOpen(true)}
                        className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium rounded-lg transition-colors backdrop-blur-sm"
                      >
                        View Plans
                      </button>
                      <button
                        onClick={() => setIsBillingOpen(true)}
                        className="px-5 py-2.5 bg-white text-slate-900 hover:bg-blue-50 text-sm font-semibold rounded-lg shadow-sm transition-colors"
                      >
                        Upgrade to Enterprise
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* ── HISTORY TAB ────────────────────────────────────────── */}
            {activeTab === "history" && (
              <HistoryList
                scans={scans}
                activeScanId={activeScan?.id || null}
                onSelectScan={(scan) => { setActiveScan(scan); setActiveTab("scanner"); }}
                onDeleteScan={handleDeleteScan}
              />
            )}

            {/* ── OTHER TABS ─────────────────────────────────────────── */}
            {activeTab === "scheduler" && (
              <MonitoringScheduler subscription={subscription} onUpgradePrompt={() => setIsBillingOpen(true)} />
            )}
            {activeTab === "analytics" && <ComplianceAnalytics scans={scans} />}
            {activeTab === "benchmarks" && <BenchmarkComparison />}
            {activeTab === "consent" && <ConsentManager />}
            {activeTab === "policies" && <PolicyGenerator />}
            {activeTab === "vendors" && <VendorRisk />}
            {activeTab === "data-map" && <DataMapping />}
            {activeTab === "incidents" && <IncidentRegister />}
            {activeTab === "dsar" && <DSARPortal />}
            {activeTab === "integrations" && <Integrations />}
          </div>
        </div>
      </div>

      {/* Billing drawer */}
      {isBillingOpen && (
        <BillingManager
          subscription={subscription}
          onClose={() => setIsBillingOpen(false)}
          onUpdateSubscription={handleUpdateSubscription}
          integrationsConfigured={{ lemonSqueezy: integrations.lemonSqueezy }}
          userEmail={userEmail}
        />
      )}
    </div>
  );
}
