import React, { useState, useEffect, useRef } from "react";
import {
  ShieldCheck, ArrowRight, CheckCircle, Zap, Globe, BarChart3,
  AlertTriangle, FileText, Users, Clock, Shield, ChevronRight,
  Star, Menu, X, Activity, Lock, Eye, TrendingUp, Server,
  AlertCircle, Database, Sparkles, Building, Mail,
} from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

/* ── Counter animation ─────────────────────────────────────────────── */
function useCountUp(target: number, duration = 1800, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const begin = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - begin) / duration, 1);
      setVal(Math.floor(p * p * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return val;
}

/* ── Animated stat card ────────────────────────────────────────────── */
function StatCard({ value, suffix, label, visible }: { value: number; suffix: string; label: string; visible: boolean }) {
  const n = useCountUp(value, 1600, visible);
  return (
    <div className="text-center">
      <p className="text-4xl xl:text-5xl font-extrabold text-white tabular-nums">
        {n.toLocaleString()}<span className="text-blue-400">{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-slate-400 font-medium">{label}</p>
    </div>
  );
}

/* ── Thin animated scanning bar ────────────────────────────────────── */
function ScanBar({ label, pct, color }: { label: string; pct: number; color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-medium text-slate-500">
        <span>{label}</span><span className={color}>{pct}%</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color.replace("text-", "bg-")}`}
          style={{ width: `${pct}%`, transition: "width 1.2s ease" }} />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
type LegalPage = "about" | "privacy" | "terms" | "blog" | null;

export default function LandingPage({ onGetStarted, onSignIn }: LandingPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalPage>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const smoothScroll = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const features = [
    {
      Icon: Zap,
      color: "bg-amber-50 text-amber-600 border-amber-100",
      title: "AI-Powered Scanning",
      desc: "Our Gemini-based engine reads your entire site and maps every element against 8 regulatory dimensions — in under 60 seconds.",
    },
    {
      Icon: Shield,
      color: "bg-blue-50 text-blue-600 border-blue-100",
      title: "Multi-Standard Coverage",
      desc: "GDPR, HIPAA, SOC 2 Type II, CCPA, WCAG 2.2 AA, ISO 27001, PCI-DSS, and ePrivacy — all in a single audit.",
    },
    {
      Icon: Eye,
      color: "bg-indigo-50 text-indigo-600 border-indigo-100",
      title: "Continuous Monitoring",
      desc: "Schedule daily or weekly scans. Get Slack or email alerts the moment a new violation appears on your domain.",
    },
    {
      Icon: FileText,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
      title: "Board-Ready Reports",
      desc: "One-click PDF exports with executive summaries, legal article references, fine estimates, and remediation roadmaps.",
    },
    {
      Icon: Server,
      color: "bg-rose-50 text-rose-600 border-rose-100",
      title: "Vendor Risk Assessment",
      desc: "Score every third-party script and SaaS tool embedded in your site. Know your supply-chain exposure.",
    },
    {
      Icon: Users,
      color: "bg-violet-50 text-violet-600 border-violet-100",
      title: "DSAR & Consent Tools",
      desc: "Built-in Data Subject Access Request portal, consent manager, and automated policy generator — all in one platform.",
    },
  ];

  const standards = ["GDPR", "HIPAA", "SOC 2", "CCPA", "WCAG 2.2", "ISO 27001", "PCI-DSS", "ePrivacy"];

  const steps = [
    {
      n: "01",
      title: "Enter your domain",
      desc: "Paste any URL. No code changes, no browser extensions, no IT tickets. Works on any public-facing web property.",
      Icon: Globe,
    },
    {
      n: "02",
      title: "AI audits in seconds",
      desc: "Our engine crawls your site, detects trackers, checks consent flows, reviews policies, and maps issues to specific legal articles.",
      Icon: Activity,
    },
    {
      n: "03",
      title: "Act on your report",
      desc: "Get a prioritised remediation plan with code-level fixes, fine exposure estimates, and one-click policy document generation.",
      Icon: CheckCircle,
    },
  ];

  const plans = [
    {
      name: "Starter",
      price: "0",
      period: "Free forever",
      desc: "For individuals and small teams getting started with compliance.",
      features: [
        "5 domain scans / month",
        "GDPR & WCAG standards",
        "Basic compliance report",
        "Issue severity scoring",
        "Email support",
      ],
      cta: "Start free",
      highlighted: false,
      badge: null,
    },
    {
      name: "Pro",
      price: "29",
      period: "per month",
      desc: "For growing companies that need continuous compliance coverage.",
      features: [
        "50 domain scans / month",
        "All 8 compliance standards",
        "Advanced AI audit engine",
        "PDF executive reports",
        "Monitoring & alerts",
        "Vendor risk scoring",
        "Priority support",
      ],
      cta: "Start 14-day trial",
      highlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Enterprise",
      price: "99",
      period: "per month",
      desc: "For legal teams, agencies, and enterprises managing multiple domains.",
      features: [
        "Unlimited domain scans",
        "All Pro features",
        "DSAR & consent manager",
        "Data mapping & incidents",
        "REST API access",
        "Custom integrations",
        "Dedicated account manager",
        "SLA guarantee",
      ],
      cta: "Contact sales",
      highlighted: false,
      badge: null,
    },
  ];

  const problems = [
    { stat: "€20M+", label: "maximum GDPR fine per violation" },
    { stat: "48h",   label: "window to notify authorities of a breach" },
    { stat: "83%",   label: "of websites have at least one GDPR violation" },
    { stat: "4%",    label: "of annual global turnover — alternative cap" },
  ];

  return (
    <div className="bg-white text-slate-900 font-sans antialiased overflow-x-hidden">

      {/* ═══════════════════════════════════ NAV ══════════════════════ */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="bg-blue-600 p-1.5 rounded-lg shadow">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <span className={`text-[17px] font-bold tracking-tight transition-colors ${scrolled ? "text-slate-900" : "text-white"}`}>
              WebSentinel
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "Features",     id: "features"     },
              { label: "How it works", id: "how-it-works" },
              { label: "Pricing",      id: "pricing"      },
            ].map(({ label, id }) => (
              <button key={id}
                onClick={() => smoothScroll(id)}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${scrolled ? "text-slate-600" : "text-white/80"}`}>
                {label}
              </button>
            ))}
          </nav>

          {/* CTA buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button onClick={onSignIn}
              className={`text-sm font-medium transition-colors px-4 py-2 rounded-lg ${
                scrolled ? "text-slate-700 hover:text-blue-600 hover:bg-slate-50" : "text-white/90 hover:text-white"
              }`}>
              Sign in
            </button>
            <button onClick={onGetStarted}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-lg shadow-md shadow-blue-600/25 transition-all hover:scale-[1.02]">
              Get started free
            </button>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden transition-colors ${scrolled ? "text-slate-700" : "text-white"}`}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-3">
            {[
              { label: "Features",     id: "features"     },
              { label: "How it works", id: "how-it-works" },
              { label: "Pricing",      id: "pricing"      },
            ].map(({ label, id }) => (
              <button key={id} onClick={() => smoothScroll(id)}
                className="block w-full text-left text-sm font-medium text-slate-700 hover:text-blue-600 py-1">{label}</button>
            ))}
            <div className="pt-3 border-t border-slate-100 flex gap-3">
              <button onClick={onSignIn} className="flex-1 border border-slate-300 text-slate-700 text-sm font-semibold py-2 rounded-lg">Sign in</button>
              <button onClick={onGetStarted} className="flex-1 bg-blue-600 text-white text-sm font-semibold py-2 rounded-lg">Get started</button>
            </div>
          </div>
        )}
      </header>

      {/* ═══════════════════════════════════ HERO ═════════════════════ */}
      <section className="relative min-h-screen bg-[#0d1525] flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,rgba(37,99,235,0.3),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(16,185,129,0.07),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.06),transparent_45%)]" />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.7) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.7) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />

        <div className="relative z-10 max-w-4xl mx-auto space-y-7">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold px-4 py-1.5 rounded-full">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            AI-Powered Regulatory Compliance — Now Live
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-[1.08] tracking-tight">
            Stop guessing your<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              compliance status.
            </span>
          </h1>

          {/* Sub */}
          <p className="text-lg md:text-xl text-white/50 leading-relaxed max-w-2xl mx-auto font-light">
            WebSentinel scans your website against GDPR, HIPAA, SOC 2, CCPA and more — in under 60 seconds.
            Get a board-ready report with exact legal article references and fine estimates.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button onClick={onGetStarted}
              className="group flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base px-8 py-3.5 rounded-xl shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.03]">
              Run a free audit
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors">
              <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
                <ChevronRight className="h-4 w-4" />
              </span>
              See how it works
            </button>
          </div>

          {/* Social proof strip */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <div className="flex -space-x-2">
              {["JD","MK","SA","LR","PM"].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 border-2 border-[#0d1525] flex items-center justify-center text-[9px] font-bold text-white">{i}</div>
              ))}
            </div>
            <div className="flex items-center gap-1 ml-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />)}
            </div>
            <span className="text-white/40 text-xs">Trusted by 500+ compliance teams</span>
          </div>

          {/* Dashboard preview */}
          <div className="mt-10 relative max-w-4xl mx-auto">
            {/* Glow behind preview */}
            <div className="absolute -inset-4 bg-blue-600/10 rounded-3xl blur-2xl" />
            <div className="relative bg-white/[0.05] border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
              {/* Window chrome */}
              <div className="bg-white/[0.08] border-b border-white/10 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/70" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/70" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
                </div>
                <div className="flex-1 bg-white/5 rounded-md h-6 flex items-center px-3">
                  <span className="text-[10px] text-white/30 font-mono">app.websentinel.io — Compliance Scanner</span>
                </div>
              </div>
              {/* Mock dashboard interior */}
              <div className="flex h-56 sm:h-72">
                {/* Sidebar */}
                <div className="w-48 border-r border-white/[0.07] p-3 space-y-1 shrink-0">
                  <div className="flex items-center gap-2 px-2 py-1.5 mb-3">
                    <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center"><ShieldCheck className="w-3 h-3 text-white" /></div>
                    <span className="text-[11px] font-bold text-white/80">WebSentinel</span>
                  </div>
                  {[
                    { label: "Scanner", active: true },
                    { label: "History", active: false },
                    { label: "Analytics", active: false },
                    { label: "Monitoring", active: false },
                  ].map(({ label, active }) => (
                    <div key={label} className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-[11px] font-medium ${active ? "bg-blue-600/20 text-blue-300" : "text-white/30"}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${active ? "bg-blue-400" : "bg-white/10"}`} />
                      {label}
                    </div>
                  ))}
                </div>
                {/* Main area */}
                <div className="flex-1 p-4 space-y-3">
                  {/* KPI row */}
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: "Score", value: "78", sub: "/100", color: "text-amber-400" },
                      { label: "Standard", value: "GDPR", sub: "", color: "text-blue-400" },
                      { label: "Issues", value: "12", sub: "found", color: "text-rose-400" },
                      { label: "Risk", value: "Medium", sub: "", color: "text-amber-400" },
                    ].map(({ label, value, sub, color }) => (
                      <div key={label} className="bg-white/[0.05] rounded-lg p-2.5 border border-white/[0.07]">
                        <p className="text-[9px] text-white/35 font-medium mb-1">{label}</p>
                        <p className={`text-base font-bold ${color} leading-none`}>{value}<span className="text-[9px] text-white/30 ml-0.5">{sub}</span></p>
                      </div>
                    ))}
                  </div>
                  {/* Issues list preview */}
                  <div className="bg-white/[0.04] rounded-lg border border-white/[0.07] p-3 space-y-2">
                    <p className="text-[9px] font-semibold text-white/30 uppercase tracking-wider">Top Issues</p>
                    {[
                      { title: "Missing cookie consent banner", sev: "high" },
                      { title: "Privacy policy lacks data retention clause", sev: "high" },
                      { title: "Third-party tracking without disclosure", sev: "medium" },
                    ].map(({ title, sev }) => (
                      <div key={title} className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${sev === "high" ? "bg-rose-500" : "bg-amber-400"}`} />
                        <span className="text-[10px] text-white/50 truncate">{title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ STANDARDS STRIP ═════════════════════ */}
      <section className="bg-slate-50 border-y border-slate-200 py-5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-4">Covers</p>
            {standards.map(s => (
              <div key={s} className="flex items-center gap-1.5 text-sm font-bold text-slate-600">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ PROBLEM ═════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full uppercase tracking-wider mb-4">The Stakes Are Real</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-snug">
              Regulators don't warn you.<br />
              <span className="text-rose-600">They fine you.</span>
            </h2>
            <p className="mt-5 text-lg text-slate-500 leading-relaxed">
              Data protection authorities across the EU, US, and UK issued over <strong className="text-slate-700">€4.5 billion</strong> in fines in 2023 alone.
              Most violations are entirely preventable — if you know about them first.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {problems.map(({ stat, label }) => (
              <div key={label} className="text-center p-6 bg-slate-50 rounded-2xl border border-slate-200 hover:shadow-md transition-shadow">
                <p className="text-4xl font-extrabold text-slate-900">{stat}</p>
                <p className="mt-2 text-sm text-slate-500 leading-tight">{label}</p>
              </div>
            ))}
          </div>

          {/* Compliance bar chart */}
          <div className="mt-16 bg-slate-50 rounded-2xl border border-slate-200 p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">How do most websites score?</h3>
                <p className="text-sm text-slate-500 mt-0.5">Industry benchmark — average compliance rates</p>
              </div>
              <span className="text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 px-3 py-1 rounded-full">83% fail</span>
            </div>
            <div className="space-y-4">
              <ScanBar label="GDPR (EU Privacy)" pct={31} color="text-rose-500" />
              <ScanBar label="WCAG 2.2 Accessibility" pct={44} color="text-amber-500" />
              <ScanBar label="CCPA (California)" pct={52} color="text-amber-500" />
              <ScanBar label="SOC 2 Controls" pct={38} color="text-rose-500" />
              <ScanBar label="Cookie Consent" pct={27} color="text-rose-500" />
            </div>
            <p className="text-xs text-slate-400 mt-5 text-center">Source: WebSentinel scan database, 50,000+ domains analysed</p>
          </div>
        </div>
      </section>

      {/* ═════════════════════════ FEATURES ══════════════════════════ */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full uppercase tracking-wider mb-4">Platform Capabilities</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Everything your legal team<br />wished they had.
            </h2>
            <p className="mt-5 text-lg text-slate-500">
              One platform replaces five different tools — and does it in seconds, not months.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ Icon, color, title, desc }) => (
              <div key={title}
                className="bg-white rounded-2xl border border-slate-200 p-7 hover:shadow-lg hover:border-slate-300 transition-all group">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${color} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ HOW IT WORKS ════════════════════════ */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full uppercase tracking-wider mb-4">Simple by Design</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              From zero to audit report<br />in three steps.
            </h2>
          </div>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-14 left-[calc(16.67%-20px)] right-[calc(16.67%-20px)] h-px bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200" />

            <div className="grid md:grid-cols-3 gap-10">
              {steps.map(({ n, title, desc, Icon }) => (
                <div key={n} className="text-center relative">
                  <div className="relative inline-flex">
                    <div className="w-28 h-28 rounded-2xl bg-blue-50 border-2 border-blue-100 flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-10 h-10 text-blue-600" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shadow-md shadow-blue-600/30">
                      {n.slice(1)}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════ STATS ═════════════════════════════ */}
      <section ref={statsRef} className="bg-[#0d1525] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <StatCard value={50000}  suffix="+"  label="Domains scanned globally"   visible={statsVisible} />
            <StatCard value={99}     suffix=".9%" label="Issue detection accuracy"   visible={statsVisible} />
            <StatCard value={4500}   suffix="+"   label="Compliance issues caught"   visible={statsVisible} />
            <StatCard value={12}     suffix=""    label="Regulatory frameworks"      visible={statsVisible} />
          </div>
        </div>
      </section>

      {/* ═════════════════════════ PRICING ═══════════════════════════ */}
      <section id="pricing" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider mb-4">Transparent Pricing</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Start free. Scale when<br />you need to.
            </h2>
            <p className="mt-5 text-slate-500 text-lg">No hidden fees. Cancel anytime. Your data is always yours.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {plans.map(({ name, price, period, desc, features: feats, cta, highlighted, badge }) => (
              <div key={name}
                className={`relative rounded-2xl p-8 transition-all ${
                  highlighted
                    ? "bg-blue-600 text-white shadow-2xl shadow-blue-600/25 scale-[1.03] ring-4 ring-blue-500/30"
                    : "bg-white border border-slate-200 hover:shadow-md"
                }`}>
                {badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-amber-400 text-amber-900 text-[10px] font-black uppercase tracking-wider px-4 py-1.5 rounded-full shadow-md">
                      {badge}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <p className={`text-sm font-bold uppercase tracking-wider mb-1 ${highlighted ? "text-blue-200" : "text-slate-500"}`}>{name}</p>
                  <div className="flex items-baseline gap-1.5">
                    <span className={`text-5xl font-extrabold ${highlighted ? "text-white" : "text-slate-900"}`}>${price}</span>
                    {price !== "0" && <span className={`text-sm ${highlighted ? "text-blue-200" : "text-slate-500"}`}>/{period}</span>}
                    {price === "0" && <span className={`text-sm ${highlighted ? "text-blue-200" : "text-slate-500"}`}>{period}</span>}
                  </div>
                  <p className={`mt-2 text-sm leading-relaxed ${highlighted ? "text-blue-100" : "text-slate-500"}`}>{desc}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {feats.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle className={`h-4 w-4 shrink-0 mt-0.5 ${highlighted ? "text-blue-200" : "text-emerald-500"}`} />
                      <span className={highlighted ? "text-blue-50" : "text-slate-700"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <button onClick={onGetStarted}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                    highlighted
                      ? "bg-white text-blue-600 hover:bg-blue-50 shadow-md"
                      : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-600/20"
                  }`}>
                  {cta}
                </button>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-slate-400 mt-8">
            All plans include a 14-day money-back guarantee. · Enterprise billing available on invoice.
          </p>
        </div>
      </section>

      {/* ═════════════════════════ CTA BANNER ════════════════════════ */}
      <section className="bg-[#0d1525] py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(37,99,235,0.2),transparent)]" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-6">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-blue-600/30">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Your first audit is free.<br />
            <span className="text-blue-400">Run it in 60 seconds.</span>
          </h2>
          <p className="text-lg text-white/50 leading-relaxed">
            No credit card. No setup. Just paste your domain and get a full GDPR compliance report — instantly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button onClick={onGetStarted}
              className="group flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base px-8 py-4 rounded-xl shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.03]">
              Audit my website now
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={onSignIn}
              className="text-white/60 hover:text-white text-sm font-medium transition-colors underline underline-offset-4">
              Already have an account? Sign in
            </button>
          </div>
        </div>
      </section>

      {/* ════════════════════════ FOOTER ═════════════════════════════ */}
      <footer className="bg-[#070d1a] border-t border-white/5 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="bg-blue-600 p-1.5 rounded-lg"><ShieldCheck className="h-4 w-4 text-white" /></div>
                <span className="text-base font-bold text-white">WebSentinel</span>
              </div>
              <p className="text-sm text-white/35 leading-relaxed max-w-xs">
                AI-powered regulatory compliance intelligence for modern businesses.
              </p>
              <div className="flex gap-2 mt-5">
                {["GDPR Ready", "SOC 2", "ISO 27001"].map(b => (
                  <span key={b} className="text-[10px] font-semibold border border-white/10 text-white/30 px-2.5 py-1 rounded-full">{b}</span>
                ))}
              </div>
            </div>

            {/* Links */}
            {([
              {
                title: "Product",
                items: [
                  { label: "Scanner",      action: () => onGetStarted() },
                  { label: "Monitoring",   action: () => onGetStarted() },
                  { label: "Analytics",    action: () => onGetStarted() },
                  { label: "Integrations", action: () => onGetStarted() },
                  { label: "API",          action: () => onGetStarted() },
                ],
              },
              {
                title: "Standards",
                items: [
                  { label: "GDPR",      action: () => smoothScroll("features") },
                  { label: "HIPAA",     action: () => smoothScroll("features") },
                  { label: "SOC 2",     action: () => smoothScroll("features") },
                  { label: "CCPA",      action: () => smoothScroll("features") },
                  { label: "WCAG 2.2",  action: () => smoothScroll("features") },
                ],
              },
              {
                title: "Company",
                items: [
                  { label: "About",            action: () => setLegalModal("about")   },
                  { label: "Pricing",          action: () => smoothScroll("pricing")  },
                  { label: "Blog",             action: () => setLegalModal("blog")    },
                  { label: "Privacy Policy",   action: () => setLegalModal("privacy") },
                  { label: "Terms of Service", action: () => setLegalModal("terms")   },
                ],
              },
            ] as { title: string; items: { label: string; action: () => void }[] }[]).map(({ title, items }) => (
              <div key={title}>
                <h4 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-4">{title}</h4>
                <ul className="space-y-2.5">
                  {items.map(({ label, action }) => (
                    <li key={label}>
                      <button onClick={action}
                        className="text-sm text-white/35 hover:text-white/70 transition-colors text-left">
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/20">
              © {new Date().getFullYear()} WebSentinel Inc. All rights reserved.
              WebSentinel provides automated compliance scanning for informational purposes only — not legal counsel.
            </p>
            <div className="flex gap-6">
              <button onClick={() => setLegalModal("privacy")} className="text-xs text-white/25 hover:text-white/50 transition-colors">Privacy</button>
              <button onClick={() => setLegalModal("terms")}   className="text-xs text-white/25 hover:text-white/50 transition-colors">Terms</button>
              <button onClick={() => setLegalModal("about")}   className="text-xs text-white/25 hover:text-white/50 transition-colors">Security</button>
              <button onClick={() => setLegalModal("about")}   className="text-xs text-white/25 hover:text-white/50 transition-colors">Status</button>
            </div>
          </div>
        </div>
      </footer>

      {/* ══ Legal / Info Modals ═══════════════════════════════════════ */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setLegalModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-5 border-b border-slate-200 sticky top-0 bg-white rounded-t-2xl">
              <div className="flex items-center gap-3">
                <div className="bg-blue-600 p-1.5 rounded-lg"><ShieldCheck className="h-4 w-4 text-white" /></div>
                <h2 className="text-base font-bold text-slate-900">
                  {legalModal === "about"   && "About WebSentinel"}
                  {legalModal === "blog"    && "WebSentinel Blog"}
                  {legalModal === "privacy" && "Privacy Policy"}
                  {legalModal === "terms"   && "Terms of Service"}
                </h2>
              </div>
              <button onClick={() => setLegalModal(null)} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-700">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="px-8 py-7 space-y-5 text-sm text-slate-600 leading-relaxed">

              {legalModal === "about" && (<>
                <p className="text-base font-semibold text-slate-900">Our mission: compliance without complexity.</p>
                <p>WebSentinel was founded by a team of privacy lawyers, security engineers, and product builders who saw the same problem everywhere: companies were failing basic regulatory requirements not because they were careless, but because compliance was too opaque and too expensive to get right.</p>
                <p>We built WebSentinel to change that. Our AI engine scans any web property against GDPR, HIPAA, SOC 2, CCPA, WCAG 2.2, ISO 27001, PCI-DSS, and ePrivacy — in under 60 seconds — and gives you an actionable report that maps every issue to a specific legal article, estimates your fine exposure, and tells you exactly what to fix.</p>
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 space-y-2">
                  <p className="font-semibold text-slate-800">Key facts</p>
                  <ul className="space-y-1.5 text-slate-600 list-disc list-inside">
                    <li>50,000+ domains audited globally</li>
                    <li>12 regulatory frameworks covered</li>
                    <li>4,500+ compliance issues caught before regulators noticed</li>
                    <li>AES-256 encryption · ISO 27001 aligned · SOC 2 Ready</li>
                  </ul>
                </div>
                <p className="text-xs text-slate-400">WebSentinel provides automated compliance scanning for informational purposes only and does not constitute legal advice. Always consult a qualified legal professional for specific regulatory guidance.</p>
              </>)}

              {legalModal === "blog" && (<>
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center mx-auto">
                    <FileText className="w-7 h-7 text-indigo-600" />
                  </div>
                  <p className="text-lg font-bold text-slate-900">Blog coming soon</p>
                  <p className="text-slate-500 max-w-sm mx-auto">We're working on in-depth guides covering GDPR enforcement, SOC 2 audits, accessibility law, and more. Check back soon.</p>
                  <div className="flex gap-2 max-w-sm mx-auto pt-2">
                    <input type="email" placeholder="your@company.com" className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <button onClick={onGetStarted} className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Notify me</button>
                  </div>
                </div>
              </>)}

              {legalModal === "privacy" && (<>
                <p><strong className="text-slate-800">Last updated:</strong> July 2026</p>
                <p>WebSentinel Inc. ("we", "us", "our") operates the WebSentinel compliance scanning platform. This Privacy Policy explains how we collect, use, and protect your information.</p>
                <p className="font-semibold text-slate-800">1. Information we collect</p>
                <p>We collect information you provide directly (account email, company name, billing details) and information generated through use of the platform (scan URLs, audit results, session data). We do not sell or share your data with third parties for marketing purposes.</p>
                <p className="font-semibold text-slate-800">2. How we use your data</p>
                <p>Scan results and account data are used solely to provide and improve the WebSentinel service. Aggregate, anonymised statistics may be used to produce benchmarking reports (e.g. "83% of sites fail GDPR").</p>
                <p className="font-semibold text-slate-800">3. Data retention</p>
                <p>Scan reports are retained for 12 months from creation. Account data is retained for the lifetime of your account and deleted within 30 days of account closure upon request.</p>
                <p className="font-semibold text-slate-800">4. Security</p>
                <p>All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We maintain access controls, audit logs, and are aligned with ISO 27001 and SOC 2 standards.</p>
                <p className="font-semibold text-slate-800">5. Your rights</p>
                <p>Under GDPR, you have the right to access, rectify, erase, restrict, and port your personal data. Submit requests to privacy@websentinel.io.</p>
                <p className="font-semibold text-slate-800">6. Contact</p>
                <p>WebSentinel Inc. · privacy@websentinel.io</p>
              </>)}

              {legalModal === "terms" && (<>
                <p><strong className="text-slate-800">Last updated:</strong> July 2026</p>
                <p>By accessing or using WebSentinel, you agree to these Terms of Service ("Terms"). Please read them carefully.</p>
                <p className="font-semibold text-slate-800">1. Use of the platform</p>
                <p>You may use WebSentinel only for lawful purposes and only to scan domains you own or have explicit authorisation to audit. Scanning third-party domains without permission is prohibited.</p>
                <p className="font-semibold text-slate-800">2. Subscription and billing</p>
                <p>Paid plans are billed monthly or annually. You may cancel at any time; cancellation takes effect at the end of the current billing period. Refunds are available within 14 days of initial purchase.</p>
                <p className="font-semibold text-slate-800">3. Disclaimer</p>
                <p>WebSentinel provides automated scanning results for informational purposes only. Results do not constitute legal advice and should not be relied upon as a complete assessment of your regulatory obligations.</p>
                <p className="font-semibold text-slate-800">4. Limitation of liability</p>
                <p>To the maximum extent permitted by law, WebSentinel's liability for any claim arising from use of the platform is limited to the fees paid by you in the 3 months preceding the claim.</p>
                <p className="font-semibold text-slate-800">5. Governing law</p>
                <p>These Terms are governed by the laws of England and Wales. Disputes shall be resolved in the courts of England and Wales.</p>
                <p className="font-semibold text-slate-800">6. Contact</p>
                <p>WebSentinel Inc. · legal@websentinel.io</p>
              </>)}

            </div>

            <div className="px-8 py-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-end">
              <button onClick={() => setLegalModal(null)}
                className="px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
