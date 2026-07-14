import React from "react";
import { Shield, Sparkles, Lock, Activity, FileCheck, LogOut, Crown } from "lucide-react";
import { IntegrationStatus } from "../types";

interface HeaderProps {
  integrations: IntegrationStatus;
  userEmail: string;
  setUserEmail: (email: string) => void;
  subscriptionTier: "free" | "pro" | "enterprise";
  onUpgradeClick: () => void;
  onLogout: () => void;
  companyName?: string;
}

export default function Header({
  integrations,
  userEmail,
  setUserEmail,
  subscriptionTier,
  onUpgradeClick,
  onLogout,
  companyName = "Enterprise Solutions",
}: HeaderProps) {
  return (
    <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md sticky top-0 z-50 px-6 py-3.5 shadow-[0_2px_15px_-3px_rgba(15,23,42,0.05)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-indigo-700 to-indigo-500 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-500/20 flex items-center justify-center">
            <Shield className="h-5 w-5" id="header-shield-icon" />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight text-slate-900 flex items-center gap-1.5">
              WebSentinel<span className="text-indigo-600 font-extrabold">.</span>
              <span className="text-[9px] font-mono font-bold bg-slate-900 text-slate-200 px-2 py-0.5 rounded-md border border-slate-800">v2.0</span>
            </h1>
            <p className="text-[11px] text-slate-500 font-medium">Enterprise Regulatory & Compliance Risk Intelligence</p>
          </div>
        </div>

        {/* Trust Seals */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono border bg-emerald-50/60 text-emerald-800 border-emerald-200/60 shadow-sm"
            title="Customer data runs in fully isolated runtime containers."
          >
            <Lock className="h-3 w-3 text-emerald-600" />
            <span>Vault Isolated</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono border bg-indigo-50/60 text-indigo-800 border-indigo-200/60 shadow-sm"
            title="Active Daemon scans assets continuously with AI intelligence."
          >
            <Activity className="h-3 w-3 text-indigo-600 animate-pulse" />
            <span>Active Sentinel</span>
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
          </div>

          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono border bg-slate-50 text-slate-600 border-slate-200/60"
            title="AES-256 TLS encryption active across all connections."
          >
            <Shield className="h-3 w-3 text-slate-400" />
            <span>AES-256 Transport</span>
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          </div>

          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono border bg-amber-50/60 text-amber-800 border-amber-200/60 shadow-sm"
            title="Audit analysis maps directly onto GDPR, HIPAA, SOC2, WCAG, and CCPA compliance rules."
          >
            <FileCheck className="h-3 w-3 text-amber-600" />
            <span>Audit Certified</span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          </div>
        </div>

        {/* User Info & Plan Badge */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-bold text-slate-800 font-mono tracking-tight">{companyName}</div>
            <div className="text-[10px] text-indigo-600 font-mono font-semibold">{userEmail}</div>
          </div>

          {subscriptionTier === "enterprise" ? (
            <div className="bg-gradient-to-r from-violet-600/10 to-indigo-600/10 border border-violet-300/60 text-violet-800 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
              <Crown className="h-3.5 w-3.5 text-violet-600" />
              <span className="font-mono text-[11px] uppercase tracking-wider font-extrabold">Enterprise</span>
            </div>
          ) : subscriptionTier === "pro" ? (
            <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/5 border border-amber-200/60 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-600 animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider font-extrabold">Pro Plan</span>
            </div>
          ) : (
            <button
              onClick={onUpgradeClick}
              id="upgrade-header-btn"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold font-mono uppercase tracking-wider px-3.5 py-2 rounded-lg shadow-md shadow-indigo-600/15 transition-all duration-200 cursor-pointer"
            >
              Upgrade Plan
            </button>
          )}

          <button
            onClick={onLogout}
            title="Log out of Client Portal"
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50/50 border border-slate-200/60 hover:border-rose-200 rounded-lg transition-all cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
