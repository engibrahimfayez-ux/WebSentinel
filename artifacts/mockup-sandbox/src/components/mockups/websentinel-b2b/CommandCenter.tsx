import React from "react";
import { 
  ShieldCheck, 
  Activity, 
  Clock, 
  FileText, 
  Settings, 
  Bell, 
  Search, 
  Play, 
  AlertTriangle, 
  AlertCircle, 
  CheckCircle2,
  Terminal,
  ChevronDown,
  Zap
} from "lucide-react";

export function CommandCenter() {
  return (
    <div className="flex h-screen w-full bg-[#0f1117] text-gray-200 font-sans selection:bg-[#4f7ef8] selection:text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col border-r border-[#2d3142] bg-[#14161f]">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-[#2d3142]">
          <div className="flex items-center gap-2 text-white">
            <ShieldCheck className="w-6 h-6 text-[#4f7ef8]" />
            <span className="font-bold text-lg tracking-wide">WebSentinel</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-4 space-y-1">
          <NavItem icon={<Activity size={18} />} label="Scanner" active />
          <NavItem icon={<Clock size={18} />} label="History" />
          <NavItem icon={<FileText size={18} />} label="Reports" />
          <NavItem icon={<Settings size={18} />} label="Settings" />
        </nav>

        {/* Upgrade Prompt */}
        <div className="p-4 mx-4 mb-4 rounded-lg bg-gradient-to-b from-[#1e2130] to-[#14161f] border border-[#2d3142] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap size={48} />
          </div>
          <h4 className="text-sm font-semibold text-white mb-1">Enterprise Plan</h4>
          <p className="text-xs text-gray-400 mb-3 leading-relaxed">
            Unlock SOC2 compliance scanning and dedicated support.
          </p>
          <button className="w-full py-1.5 text-xs font-medium bg-[#2d3142] hover:bg-[#383d52] text-white rounded transition-colors">
            Upgrade Now
          </button>
        </div>

        {/* User Profile */}
        <div className="h-16 flex items-center px-4 border-t border-[#2d3142] bg-[#0f1117]">
          <div className="w-8 h-8 rounded bg-[#1e2130] border border-[#2d3142] flex items-center justify-center text-xs font-bold text-[#4f7ef8]">
            AC
          </div>
          <div className="ml-3 flex flex-col">
            <span className="text-sm font-medium text-white leading-tight">Acme Corp</span>
            <span className="text-xs text-gray-500 font-mono">ciso@acmecorp.com</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-[#2d3142] bg-[#0f1117]/80 backdrop-blur-md z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold text-white">Command Center</h1>
            <span className="px-2.5 py-1 rounded text-[10px] font-mono font-bold bg-[#1e2130] text-[#4f7ef8] border border-[#2d3142] uppercase tracking-wider">
              Pro Plan
            </span>
          </div>
          <div className="flex items-center gap-5">
            <div className="relative cursor-pointer text-gray-400 hover:text-white transition-colors">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#ef4444] rounded-full ring-2 ring-[#0f1117]"></span>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          
          {/* KPI Strip */}
          <div className="grid grid-cols-4 gap-4">
            <KPICard 
              title="Compliance Score" 
              value="78" 
              suffix="/100"
              subtitle="Industry avg: 64"
              color="text-[#eab308]"
              chart={
                <div className="w-10 h-10 rounded-full border-4 border-[#1e2130] flex items-center justify-center relative">
                  <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle cx="20" cy="20" r="16" fill="transparent" stroke="#2d3142" strokeWidth="4" />
                    <circle cx="20" cy="20" r="16" fill="transparent" stroke="#eab308" strokeWidth="4" strokeDasharray="100" strokeDashoffset="22" />
                  </svg>
                  <span className="text-xs font-bold text-white relative z-10">C</span>
                </div>
              }
            />
            <KPICard 
              title="Active Standard" 
              value="GDPR" 
              subtitle="Last updated Oct 2023"
              color="text-white"
            />
            <KPICard 
              title="Issues Found" 
              value="12" 
              subtitle="Across 3 domains"
              color="text-[#ef4444]"
            />
            <KPICard 
              title="Risk Level" 
              value="Moderate" 
              subtitle="Requires attention"
              color="text-[#eab308]"
            />
          </div>

          {/* Scan Input Area */}
          <div className="bg-[#1e2130] rounded-xl border border-[#2d3142] p-1">
            <div className="bg-[#14161f] rounded-lg p-5 flex flex-col md:flex-row items-end md:items-center gap-4">
              <div className="flex-1 w-full">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Target URL</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input 
                    type="text" 
                    defaultValue="https://acmecorp.com"
                    className="w-full bg-[#0f1117] border border-[#2d3142] focus:border-[#4f7ef8] rounded-md py-2 pl-10 pr-4 text-sm text-white font-mono placeholder-gray-600 outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="w-full md:w-48">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Standard</label>
                <div className="relative">
                  <select className="w-full bg-[#0f1117] border border-[#2d3142] focus:border-[#4f7ef8] rounded-md py-2 pl-4 pr-10 text-sm text-white appearance-none outline-none transition-colors">
                    <option>GDPR + CCPA</option>
                    <option>HIPAA</option>
                    <option>WCAG 2.1</option>
                    <option>SOC2 Type II</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none" />
                </div>
              </div>
              <button className="w-full md:w-auto bg-[#4f7ef8] hover:bg-[#3d65ce] text-white px-6 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(79,126,248,0.2)]">
                <Play size={16} fill="currentColor" />
                Run Audit
              </button>
            </div>
          </div>

          {/* Main Grid: History & Issues */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Recent Scans Table */}
            <div className="lg:col-span-2 flex flex-col bg-[#1e2130] rounded-xl border border-[#2d3142] overflow-hidden">
              <div className="px-5 py-4 border-b border-[#2d3142] flex justify-between items-center bg-[#14161f]">
                <h3 className="font-semibold text-white text-sm flex items-center gap-2">
                  <Terminal size={16} className="text-[#4f7ef8]" />
                  Audit Logs
                </h3>
                <button className="text-xs text-gray-400 hover:text-white transition-colors">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-xs font-mono text-gray-500 bg-[#0f1117] uppercase tracking-wider border-b border-[#2d3142]">
                    <tr>
                      <th className="px-5 py-3 font-medium">Target Domain</th>
                      <th className="px-5 py-3 font-medium">Score</th>
                      <th className="px-5 py-3 font-medium">Date</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2d3142]">
                    <TableRow 
                      domain="techventures.io" 
                      score="92" 
                      grade="A" 
                      date="Oct 24, 2023" 
                      status="Passed" 
                      statusColor="text-[#22c55e]" 
                      statusBg="bg-[#22c55e]/10"
                      statusBorder="border-[#22c55e]/20"
                    />
                    <TableRow 
                      domain="acmecorp.com" 
                      score="78" 
                      grade="C" 
                      date="Oct 23, 2023" 
                      status="Warning" 
                      statusColor="text-[#eab308]" 
                      statusBg="bg-[#eab308]/10"
                      statusBorder="border-[#eab308]/20"
                      active
                    />
                    <TableRow 
                      domain="globalhealth.org" 
                      score="54" 
                      grade="F" 
                      date="Oct 21, 2023" 
                      status="Failed" 
                      statusColor="text-[#ef4444]" 
                      statusBg="bg-[#ef4444]/10"
                      statusBorder="border-[#ef4444]/20"
                    />
                    <TableRow 
                      domain="finflow.net" 
                      score="88" 
                      grade="B" 
                      date="Oct 20, 2023" 
                      status="Passed" 
                      statusColor="text-[#22c55e]" 
                      statusBg="bg-[#22c55e]/10"
                      statusBorder="border-[#22c55e]/20"
                    />
                  </tbody>
                </table>
              </div>
            </div>

            {/* Compliance Issues */}
            <div className="flex flex-col bg-[#1e2130] rounded-xl border border-[#2d3142] overflow-hidden">
              <div className="px-5 py-4 border-b border-[#2d3142] bg-[#14161f]">
                <h3 className="font-semibold text-white text-sm flex items-center gap-2">
                  <AlertTriangle size={16} className="text-[#ef4444]" />
                  Active Violations
                </h3>
              </div>
              <div className="p-4 flex flex-col gap-3">
                <IssueCard 
                  severity="High" 
                  category="Privacy" 
                  desc="Unsecured Tracking Cookie 'session_id' deployed before consent."
                  icon={<AlertCircle size={14} className="text-[#ef4444]" />}
                  badgeColor="text-[#ef4444] bg-[#ef4444]/10 border-[#ef4444]/20"
                />
                <IssueCard 
                  severity="High" 
                  category="GDPR" 
                  desc="Missing mandatory DPA link on checkout flow."
                  icon={<AlertCircle size={14} className="text-[#ef4444]" />}
                  badgeColor="text-[#ef4444] bg-[#ef4444]/10 border-[#ef4444]/20"
                />
                <IssueCard 
                  severity="Medium" 
                  category="Accessibility" 
                  desc="WCAG Contrast Ratio violation in footer navigation (2.1:1)."
                  icon={<AlertTriangle size={14} className="text-[#eab308]" />}
                  badgeColor="text-[#eab308] bg-[#eab308]/10 border-[#eab308]/20"
                />
              </div>
              <div className="mt-auto border-t border-[#2d3142] bg-[#14161f] p-3">
                <button className="w-full text-xs font-mono text-[#4f7ef8] hover:text-white transition-colors">
                  View full report →
                </button>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}

// --- Subcomponents ---

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors ${
      active 
        ? "bg-[#1e2130] text-white border border-[#2d3142]" 
        : "text-gray-400 hover:text-white hover:bg-[#1e2130]/50 border border-transparent"
    }`}>
      <span className={active ? "text-[#4f7ef8]" : ""}>{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

function KPICard({ title, value, suffix, subtitle, color, chart }: any) {
  return (
    <div className="bg-[#1e2130] p-5 rounded-xl border border-[#2d3142] flex flex-col relative overflow-hidden group">
      <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">{title}</h3>
      <div className="flex items-end gap-1 mt-1 mb-2">
        <span className={`text-3xl font-bold ${color}`}>{value}</span>
        {suffix && <span className="text-sm font-medium text-gray-500 mb-1">{suffix}</span>}
      </div>
      <p className="text-xs text-gray-500">{subtitle}</p>
      
      {chart && (
        <div className="absolute right-5 top-1/2 -translate-y-1/2">
          {chart}
        </div>
      )}
    </div>
  );
}

function TableRow({ domain, score, grade, date, status, statusColor, statusBg, statusBorder, active }: any) {
  return (
    <tr className={`hover:bg-[#14161f] transition-colors ${active ? "bg-[#14161f]" : ""}`}>
      <td className="px-5 py-3">
        <div className="font-mono text-sm text-gray-200">{domain}</div>
      </td>
      <td className="px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">{score}</span>
          <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-[#0f1117] border border-[#2d3142] text-gray-400">
            {grade}
          </span>
        </div>
      </td>
      <td className="px-5 py-3 text-gray-400 font-mono text-xs">{date}</td>
      <td className="px-5 py-3">
        <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium border ${statusBg} ${statusColor} ${statusBorder}`}>
          {status === 'Passed' ? <CheckCircle2 size={12} /> : status === 'Warning' ? <AlertTriangle size={12} /> : <AlertCircle size={12} />}
          {status}
        </span>
      </td>
    </tr>
  );
}

function IssueCard({ severity, category, desc, icon, badgeColor }: any) {
  return (
    <div className="bg-[#0f1117] border border-[#2d3142] p-3 rounded-lg hover:border-[#4f7ef8]/50 transition-colors cursor-pointer group">
      <div className="flex items-start justify-between mb-2">
        <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${badgeColor}`}>
          {icon}
          {severity}
        </span>
        <span className="text-xs text-gray-500 font-medium">{category}</span>
      </div>
      <p className="text-sm text-gray-300 leading-snug group-hover:text-white transition-colors">
        {desc}
      </p>
    </div>
  );
}
