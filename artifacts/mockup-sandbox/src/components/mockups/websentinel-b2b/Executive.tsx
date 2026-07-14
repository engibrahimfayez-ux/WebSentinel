import React from 'react';
import { 
  ShieldAlert, 
  Search, 
  Bell, 
  History, 
  Settings, 
  ChevronDown, 
  Globe, 
  AlertTriangle, 
  CheckCircle,
  XOctagon,
  ArrowRight,
  TrendingDown,
  Building,
  Activity,
  FileBarChart,
  Target,
  Zap,
  Lock
} from 'lucide-react';

export function Executive() {
  return (
    <div className="flex h-screen bg-[#0a0f1e] text-slate-300 font-sans selection:bg-[#d97706]/30">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0d1326] border-r border-[#1e293b] flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-[#1e293b]">
          <ShieldAlert className="w-6 h-6 text-[#d97706] mr-3" />
          <span className="text-white font-bold text-lg tracking-wide uppercase">WebSentinel</span>
        </div>
        
        <div className="p-4 flex-1">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 mt-2">Analysis</div>
          <nav className="space-y-1">
            <a href="#" className="flex items-center px-3 py-2.5 bg-[#d97706]/10 text-[#d97706] rounded-md border border-[#d97706]/20">
              <Activity className="w-4 h-4 mr-3" />
              <span className="font-medium">Active Scanner</span>
            </a>
            <a href="#" className="flex items-center px-3 py-2.5 text-slate-400 hover:text-slate-200 hover:bg-[#111827] rounded-md transition-colors">
              <History className="w-4 h-4 mr-3" />
              <span className="font-medium">Audit History</span>
            </a>
            <a href="#" className="flex items-center px-3 py-2.5 text-slate-400 hover:text-slate-200 hover:bg-[#111827] rounded-md transition-colors">
              <FileBarChart className="w-4 h-4 mr-3" />
              <span className="font-medium">Executive Reports</span>
            </a>
          </nav>

          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 mt-8">Configuration</div>
          <nav className="space-y-1">
            <a href="#" className="flex items-center px-3 py-2.5 text-slate-400 hover:text-slate-200 hover:bg-[#111827] rounded-md transition-colors">
              <Target className="w-4 h-4 mr-3" />
              <span className="font-medium">Compliance Standards</span>
            </a>
            <a href="#" className="flex items-center px-3 py-2.5 text-slate-400 hover:text-slate-200 hover:bg-[#111827] rounded-md transition-colors">
              <Settings className="w-4 h-4 mr-3" />
              <span className="font-medium">Organization Settings</span>
            </a>
          </nav>
        </div>

        <div className="p-4 border-t border-[#1e293b]">
          <div className="bg-[#111827] border border-[#1e293b] rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Zap className="w-4 h-4 text-[#d97706] mr-2" />
              <span className="text-sm font-semibold text-white">SOC 2 Module</span>
            </div>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Enable continuous SOC 2 evidence collection across all managed domains.
            </p>
            <button className="w-full py-1.5 px-3 bg-[#1e293b] hover:bg-[#27354f] text-slate-200 text-xs font-medium rounded transition-colors border border-[#334155]">
              Contact Sales
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-[#1e293b] bg-[#0a0f1e]/80 backdrop-blur-sm z-10">
          <div className="flex items-center text-sm">
            <Building className="w-4 h-4 text-slate-400 mr-2" />
            <span className="text-slate-200 font-medium mr-2">Acme Financial Corp</span>
            <span className="px-2 py-0.5 bg-[#d97706]/10 text-[#d97706] border border-[#d97706]/30 rounded text-[10px] font-bold tracking-wider uppercase">
              Enterprise
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search domains, reports..." 
                className="w-64 bg-[#111827] border border-[#1e293b] rounded-md pl-9 pr-3 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-[#d97706]/50 focus:ring-1 focus:ring-[#d97706]/50 transition-all placeholder:text-slate-600"
              />
            </div>
            
            <button className="relative text-slate-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#0a0f1e]"></span>
            </button>

            <div className="flex items-center cursor-pointer group">
              <div className="w-8 h-8 bg-[#1e293b] rounded-full flex items-center justify-center text-sm font-medium text-white border border-[#334155] group-hover:border-[#d97706]/50 transition-colors">
                JD
              </div>
              <div className="ml-3 hidden md:block">
                <div className="text-xs font-medium text-slate-200 leading-none mb-1">J. Doe</div>
                <div className="text-[10px] text-slate-500 leading-none">ciso@acmecorp.com</div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500 ml-2 group-hover:text-slate-300" />
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            
            {/* Page Title & Scan Input */}
            <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
              <div>
                <h1 className="text-2xl font-bold text-white mb-1">Compliance Intelligence</h1>
                <p className="text-sm text-slate-400">Automated regulatory risk assessment and monitoring.</p>
              </div>

              <div className="flex items-center bg-[#111827] p-1.5 rounded-lg border border-[#1e293b] shadow-lg shadow-black/20">
                <div className="flex items-center px-3 border-r border-[#1e293b]">
                  <Globe className="w-4 h-4 text-slate-500 mr-2" />
                  <input 
                    type="text" 
                    defaultValue="https://acmecorp.com" 
                    className="bg-transparent border-none focus:ring-0 text-sm text-white w-48 placeholder:text-slate-600"
                    placeholder="Enter target URL..."
                  />
                </div>
                <div className="flex items-center px-3 border-r border-[#1e293b]">
                  <Lock className="w-4 h-4 text-slate-500 mr-2" />
                  <select className="bg-transparent border-none focus:ring-0 text-sm text-slate-300 w-32 appearance-none cursor-pointer focus:outline-none">
                    <option>GDPR (EU)</option>
                    <option>CCPA (CA)</option>
                    <option>HIPAA (US)</option>
                    <option>WCAG 2.1 AA</option>
                  </select>
                  <ChevronDown className="w-3 h-3 text-slate-500 ml-1" />
                </div>
                <button className="ml-1 px-5 py-2 bg-[#d97706] hover:bg-[#b45309] text-white text-sm font-semibold rounded-md shadow-md shadow-[#d97706]/20 transition-all flex items-center">
                  Run Audit
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-[#111827] border border-[#1e293b] p-5 rounded-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <ShieldAlert className="w-16 h-16" />
                </div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Overall Risk Level</div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-[#d97706]">MODERATE</span>
                </div>
                <div className="mt-2 flex items-center text-xs text-slate-400">
                  <AlertTriangle className="w-3 h-3 text-[#d97706] mr-1" />
                  Action required within 30 days
                </div>
              </div>

              <div className="bg-[#111827] border border-[#1e293b] p-5 rounded-lg">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Compliance Score</div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-white">78</span>
                  <span className="text-sm font-medium text-slate-500">/ 100</span>
                </div>
                <div className="mt-2 flex items-center text-xs text-red-400">
                  <TrendingDown className="w-3 h-3 mr-1" />
                  -4 points since last scan
                </div>
              </div>

              <div className="bg-[#111827] border border-[#1e293b] p-5 rounded-lg">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Issues Found</div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-red-400">12</span>
                </div>
                <div className="mt-2 flex items-center text-xs text-slate-400">
                  <span className="text-red-400 font-medium mr-1">3</span> critical, <span className="text-[#d97706] font-medium mx-1">5</span> high severity
                </div>
              </div>

              <div className="bg-[#111827] border border-[#1e293b] p-5 rounded-lg">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Active Standard</div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-white">GDPR</span>
                </div>
                <div className="mt-2 flex items-center text-xs text-slate-400">
                  + CCPA, WCAG 2.1 profiles active
                </div>
              </div>
            </div>

            {/* Main Content Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Recent Scans (Left 2/3) */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between border-b border-[#1e293b] pb-2">
                  <h2 className="text-lg font-semibold text-white">Recent Audit Logs</h2>
                  <a href="#" className="text-sm text-[#d97706] hover:text-[#b45309] font-medium flex items-center">
                    View full history <ArrowRight className="w-3 h-3 ml-1" />
                  </a>
                </div>
                
                <div className="bg-[#111827] border border-[#1e293b] rounded-lg overflow-hidden">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-400 uppercase bg-[#0d1326] border-b border-[#1e293b]">
                      <tr>
                        <th className="px-6 py-3 font-semibold">Target Domain</th>
                        <th className="px-6 py-3 font-semibold">Date</th>
                        <th className="px-6 py-3 font-semibold">Score</th>
                        <th className="px-6 py-3 font-semibold">Status</th>
                        <th className="px-6 py-3 text-right font-semibold">Report</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1e293b]">
                      <tr className="hover:bg-[#1e293b]/30 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-200">acmecorp.com/investors</td>
                        <td className="px-6 py-4 text-slate-400">2 hours ago</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <span className="text-white font-bold mr-2">78</span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#d97706]/10 text-[#d97706] border border-[#d97706]/30">C</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center text-[#d97706]">
                            <AlertTriangle className="w-4 h-4 mr-1.5" />
                            <span className="text-xs font-semibold uppercase tracking-wider">Warning</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-slate-400 hover:text-white transition-colors">View</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-[#1e293b]/30 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-200">techventures.io</td>
                        <td className="px-6 py-4 text-slate-400">1 day ago</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <span className="text-white font-bold mr-2">92</span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">A</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center text-emerald-500">
                            <CheckCircle className="w-4 h-4 mr-1.5" />
                            <span className="text-xs font-semibold uppercase tracking-wider">Passed</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-slate-400 hover:text-white transition-colors">View</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-[#1e293b]/30 transition-colors bg-red-950/10">
                        <td className="px-6 py-4 font-medium text-slate-200">portal.acmecorp.com</td>
                        <td className="px-6 py-4 text-slate-400">3 days ago</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <span className="text-white font-bold mr-2">45</span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-red-500/10 text-red-400 border border-red-500/30">F</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center text-red-400">
                            <XOctagon className="w-4 h-4 mr-1.5" />
                            <span className="text-xs font-semibold uppercase tracking-wider">Failed</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-slate-400 hover:text-white transition-colors">View</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-[#1e293b]/30 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-200">eu.acmecorp.com</td>
                        <td className="px-6 py-4 text-slate-400">4 days ago</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <span className="text-white font-bold mr-2">88</span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30">B</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center text-emerald-500">
                            <CheckCircle className="w-4 h-4 mr-1.5" />
                            <span className="text-xs font-semibold uppercase tracking-wider">Passed</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-slate-400 hover:text-white transition-colors">View</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Priority Issues (Right 1/3) */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#1e293b] pb-2">
                  <h2 className="text-lg font-semibold text-white">Priority Briefing</h2>
                </div>
                
                <div className="space-y-3">
                  {/* Issue 1 */}
                  <div className="bg-[#111827] border border-red-900/50 p-4 rounded-lg relative overflow-hidden group hover:border-red-500/50 transition-colors cursor-pointer">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="px-2 py-0.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded text-[10px] font-bold uppercase tracking-wider">
                        High Severity
                      </span>
                      <span className="text-xs font-medium text-slate-400">Privacy</span>
                    </div>
                    <h3 className="text-sm font-semibold text-white mb-1.5 leading-snug">Unconsented Third-Party Trackers</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-3">
                      Detected execution of tracking scripts on /investors prior to user interaction with the CMP banner. Violation of GDPR Art. 7.
                    </p>
                    <div className="flex items-center text-[10px] text-slate-500 font-medium uppercase tracking-wide">
                      <span className="mr-3">Detected: 2h ago</span>
                      <a href="#" className="text-[#d97706] hover:text-[#b45309] flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                        View Evidence <ArrowRight className="w-3 h-3 ml-1" />
                      </a>
                    </div>
                  </div>

                  {/* Issue 2 */}
                  <div className="bg-[#111827] border border-red-900/50 p-4 rounded-lg relative overflow-hidden group hover:border-red-500/50 transition-colors cursor-pointer">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="px-2 py-0.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded text-[10px] font-bold uppercase tracking-wider">
                        High Severity
                      </span>
                      <span className="text-xs font-medium text-slate-400">Security</span>
                    </div>
                    <h3 className="text-sm font-semibold text-white mb-1.5 leading-snug">Missing HSTS Headers</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-3">
                      Authentication endpoints on portal.acmecorp.com lack Strict-Transport-Security headers, exposing risk of downgrade attacks.
                    </p>
                    <div className="flex items-center text-[10px] text-slate-500 font-medium uppercase tracking-wide">
                      <span className="mr-3">Detected: 3d ago</span>
                      <a href="#" className="text-[#d97706] hover:text-[#b45309] flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                        View Evidence <ArrowRight className="w-3 h-3 ml-1" />
                      </a>
                    </div>
                  </div>

                  {/* Issue 3 */}
                  <div className="bg-[#111827] border border-[#d97706]/30 p-4 rounded-lg relative overflow-hidden group hover:border-[#d97706]/60 transition-colors cursor-pointer">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#d97706]"></div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="px-2 py-0.5 bg-[#d97706]/10 text-[#d97706] border border-[#d97706]/20 rounded text-[10px] font-bold uppercase tracking-wider">
                        Medium
                      </span>
                      <span className="text-xs font-medium text-slate-400">WCAG 2.1</span>
                    </div>
                    <h3 className="text-sm font-semibold text-white mb-1.5 leading-snug">Missing Form Labels</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-3">
                      Investor contact form inputs lack accessible labels (aria-label or connected &lt;label&gt;), failing WCAG 3.3.2.
                    </p>
                    <div className="flex items-center text-[10px] text-slate-500 font-medium uppercase tracking-wide">
                      <span className="mr-3">Detected: 2h ago</span>
                      <a href="#" className="text-[#d97706] hover:text-[#b45309] flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                        View Evidence <ArrowRight className="w-3 h-3 ml-1" />
                      </a>
                    </div>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
