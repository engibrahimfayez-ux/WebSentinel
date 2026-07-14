import React from "react";
import { Database, Network, ShieldCheck, Map, Users, HardDrive } from "lucide-react";

export default function DataMapping() {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-cyan-50 border border-cyan-100 rounded-xl text-cyan-600 shrink-0">
            <Map className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Data Flow Mapping</h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed max-w-2xl">
              Visualize where Personally Identifiable Information (PII) enters your systems, how it flows, and where it rests. Accurate data mapping is a prerequisite for fulfilling Article 30 GDPR Records of Processing Activities (RoPA).
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Data Ingestion */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <Users className="h-4 w-4 text-cyan-500" />
            <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest">1. Data Collection</h3>
          </div>
          <ul className="space-y-3">
            <li className="text-sm text-slate-700 flex flex-col gap-0.5">
              <span className="font-semibold">User Registration Forms</span>
              <span className="text-[10px] text-slate-500 font-mono">Collects: Name, Email, Password Hash</span>
            </li>
            <li className="text-sm text-slate-700 flex flex-col gap-0.5">
              <span className="font-semibold">Checkout Process</span>
              <span className="text-[10px] text-slate-500 font-mono">Collects: Billing Address, IP, Card (Token)</span>
            </li>
            <li className="text-sm text-slate-700 flex flex-col gap-0.5">
              <span className="font-semibold">Analytics Pixels</span>
              <span className="text-[10px] text-slate-500 font-mono">Collects: IP, User Agent, Behavior</span>
            </li>
          </ul>
        </div>

        {/* Data Processing */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_8px_30px_rgba(15,23,42,0.02)] relative">
          <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-4 border-t-2 border-dashed border-slate-300"></div>
          <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-4 border-t-2 border-dashed border-slate-300"></div>
          
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <Network className="h-4 w-4 text-indigo-500" />
            <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest">2. Processing Engines</h3>
          </div>
          <ul className="space-y-3">
            <li className="text-sm text-slate-700 flex items-center justify-between">
              <span className="font-semibold">Core Application APIs</span>
              <span className="text-[9px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-0.5 rounded">In-Transit Encrypted</span>
            </li>
            <li className="text-sm text-slate-700 flex items-center justify-between">
              <span className="font-semibold">Email Service Relay</span>
              <span className="text-[9px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-0.5 rounded">Third-Party</span>
            </li>
          </ul>
        </div>

        {/* Data Storage */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_8px_30px_rgba(15,23,42,0.02)] relative">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <HardDrive className="h-4 w-4 text-emerald-500" />
            <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest">3. Data At Rest</h3>
          </div>
          <ul className="space-y-3">
            <li className="text-sm text-slate-700 flex flex-col gap-0.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Primary PostgreSQL DB</span>
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              </div>
              <span className="text-[10px] text-slate-500 font-mono">AES-256 Encrypted (EU Region)</span>
            </li>
            <li className="text-sm text-slate-700 flex flex-col gap-0.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Log Archives (S3)</span>
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Auto-delete 90 days</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
