import React from 'react';
import { 
  ShieldCheck, Activity, History, FileText, Settings, Bell, Search, 
  ChevronDown, ArrowUpRight, Zap, Play, Building, Globe, ShieldAlert, 
  BarChart3, ChevronRight, AlertTriangle 
} from 'lucide-react';

export function Professional() {
  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex-col justify-between hidden md:flex shrink-0">
        <div>
          <div className="h-16 flex items-center px-6 border-b border-slate-100">
            <ShieldCheck className="w-6 h-6 text-blue-600 mr-2" />
            <span className="font-semibold text-lg tracking-tight text-slate-900">WebSentinel</span>
          </div>
          
          <nav className="p-4 space-y-1">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-2">Navigation</div>
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md bg-blue-50 text-blue-700">
              <Activity className="w-4 h-4 mr-3" />
              Scanner
            </a>
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
              <History className="w-4 h-4 mr-3" />
              History
            </a>
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
              <FileText className="w-4 h-4 mr-3" />
              Reports
            </a>
            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
              <Settings className="w-4 h-4 mr-3" />
              Settings
            </a>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mb-4">
            <h4 className="text-sm font-medium text-slate-900 flex items-center">
              <Zap className="w-4 h-4 text-amber-500 mr-1.5" />
              Enterprise Plan
            </h4>
            <p className="text-xs text-slate-500 mt-1">24/100 domains scanned</p>
            <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
              <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '24%' }}></div>
            </div>
            <button className="text-xs text-blue-600 font-medium mt-2 w-full text-left hover:text-blue-700 transition-colors">
              Upgrade Capacity &rarr;
            </button>
          </div>
          
          <button className="flex items-center w-full px-2 py-2 text-sm font-medium text-slate-700 rounded-md hover:bg-slate-50 transition-colors">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs mr-3 shrink-0">
              JD
            </div>
            <div className="flex-1 text-left min-w-0">
              <div className="text-sm font-medium text-slate-900 truncate">John Doe</div>
              <div className="text-xs text-slate-500 truncate">Acme Corp</div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-8 shrink-0">
          <div className="flex items-center">
            <h1 className="text-xl font-semibold text-slate-900">Compliance Scanner</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search domains..." 
                className="pl-9 pr-4 py-1.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64 transition-shadow"
              />
            </div>
            <button className="relative p-2 text-slate-400 hover:text-slate-500 transition-colors rounded-full hover:bg-slate-50">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
            <button className="hidden sm:flex items-center px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors shadow-sm">
              <Building className="w-4 h-4 mr-2 text-slate-400" />
              Acme Corp
            </button>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Scan Input Area */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex flex-col lg:flex-row gap-4 items-end">
                <div className="flex-1 w-full">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Target URL or Domain</label>
                  <div className="relative">
                    <Globe className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text" 
                      placeholder="https://acmecorp.com"
                      defaultValue="acmecorp.com"
                      className="pl-10 w-full py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                    />
                  </div>
                </div>
                <div className="w-full lg:w-72">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Compliance Standard</label>
                  <div className="relative">
                    <select className="w-full py-2.5 pl-3 pr-10 text-sm border border-slate-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-shadow cursor-pointer">
                      <option>GDPR (EU Privacy)</option>
                      <option>HIPAA (US Health)</option>
                      <option>WCAG 2.1 AA (Accessibility)</option>
                      <option>SOC 2 (Security)</option>
                      <option>CCPA (California)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
                <button className="w-full lg:w-auto px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center justify-center whitespace-nowrap shadow-sm">
                  <Play className="w-4 h-4 mr-2 fill-current" />
                  Run Audit
                </button>
              </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 transition-shadow hover:shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-sm font-medium text-slate-500">Compliance Score</h3>
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold text-slate-900">78</span>
                  <span className="text-sm font-medium text-slate-500 ml-1">/100</span>
                </div>
                <div className="mt-2 flex items-center text-sm">
                  <span className="text-emerald-600 font-medium flex items-center bg-emerald-50 px-1.5 py-0.5 rounded">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    4.2%
                  </span>
                  <span className="text-slate-500 ml-2">from last month</span>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 transition-shadow hover:shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-sm font-medium text-slate-500">Active Standard</h3>
                  <div className="p-2 bg-indigo-50 rounded-lg">
                    <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  </div>
                </div>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-slate-900">GDPR</span>
                </div>
                <div className="mt-2 flex items-center text-sm">
                  <span className="text-slate-600 bg-slate-100 px-2 py-0.5 rounded text-xs font-medium border border-slate-200">
                    Strict Mode
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 transition-shadow hover:shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-sm font-medium text-slate-500">Issues Found</h3>
                  <div className="p-2 bg-rose-50 rounded-lg">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                  </div>
                </div>
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold text-slate-900">12</span>
                </div>
                <div className="mt-2 flex items-center text-sm">
                  <span className="text-rose-600 font-medium bg-rose-50 px-1.5 py-0.5 rounded">4 Critical</span>
                  <span className="text-slate-500 ml-2">&middot; 8 Minor</span>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 transition-shadow hover:shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-sm font-medium text-slate-500">Risk Level</h3>
                  <div className="p-2 bg-amber-50 rounded-lg">
                    <ShieldAlert className="w-4 h-4 text-amber-600" />
                  </div>
                </div>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-slate-900">Moderate</span>
                </div>
                <div className="mt-3 flex items-center text-sm">
                  <div className="flex-1 w-full bg-slate-100 rounded-full h-1.5 mr-3">
                    <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                  <span className="text-xs font-medium text-slate-500">60%</span>
                </div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              
              {/* Recent Scans Table */}
              <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center bg-white shrink-0">
                  <h2 className="text-base font-semibold text-slate-900">Recent Scans</h2>
                  <button className="text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50/80 text-slate-500 text-xs uppercase font-semibold tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4">Domain</th>
                        <th className="px-6 py-4">Score</th>
                        <th className="px-6 py-4">Grade</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      <tr className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">acmecorp.com</div>
                          <div className="text-xs text-slate-500 mt-0.5">GDPR Compliance</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <span className="font-semibold text-slate-700 mr-3 w-6">78</span>
                            <div className="w-16 bg-slate-100 rounded-full h-1.5">
                              <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: '78%' }}></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-amber-50 text-amber-700 font-bold text-xs border border-amber-200">C+</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                            Warning
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-500 text-sm">
                          Today, 10:42 AM
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <button className="text-blue-600 hover:text-blue-800 font-medium text-xs bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 px-3 py-1.5 rounded-md transition-colors shadow-sm">Report</button>
                        </td>
                      </tr>
                      
                      <tr className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">techventures.io</div>
                          <div className="text-xs text-slate-500 mt-0.5">SOC 2 Readiness</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <span className="font-semibold text-slate-700 mr-3 w-6">94</span>
                            <div className="w-16 bg-slate-100 rounded-full h-1.5">
                              <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '94%' }}></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">A</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                            Passed
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-500 text-sm">
                          Yesterday
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <button className="text-blue-600 hover:text-blue-800 font-medium text-xs bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 px-3 py-1.5 rounded-md transition-colors shadow-sm">Report</button>
                        </td>
                      </tr>
                      
                      <tr className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">legacy-portal.acme.net</div>
                          <div className="text-xs text-slate-500 mt-0.5">WCAG 2.1 AA</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <span className="font-semibold text-slate-700 mr-3 w-6">42</span>
                            <div className="w-16 bg-slate-100 rounded-full h-1.5">
                              <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: '42%' }}></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-rose-50 text-rose-700 font-bold text-xs border border-rose-200">F</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
                            Failed
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-500 text-sm">
                          Oct 24, 2023
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <button className="text-blue-600 hover:text-blue-800 font-medium text-xs bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 px-3 py-1.5 rounded-md transition-colors shadow-sm">Report</button>
                        </td>
                      </tr>
                      
                      <tr className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">eu-store.acmecorp.com</div>
                          <div className="text-xs text-slate-500 mt-0.5">GDPR Compliance</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <span className="font-semibold text-slate-700 mr-3 w-6">88</span>
                            <div className="w-16 bg-slate-100 rounded-full h-1.5">
                              <div className="bg-emerald-400 h-1.5 rounded-full" style={{ width: '88%' }}></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">B+</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                            Passed
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-500 text-sm">
                          Oct 20, 2023
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <button className="text-blue-600 hover:text-blue-800 font-medium text-xs bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 px-3 py-1.5 rounded-md transition-colors shadow-sm">Report</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Compliance Issues Panel */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                <div className="flex justify-between items-center mb-5 shrink-0">
                  <h2 className="text-base font-semibold text-slate-900">Top Priority Issues</h2>
                  <span className="bg-rose-50 text-rose-700 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border border-rose-100">4 Critical</span>
                </div>
                
                <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                  {/* Issue 1 */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-2.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-100">
                        High Severity
                      </span>
                      <span className="text-xs font-medium text-slate-500">Privacy</span>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">Missing Cookie Consent Mechanism</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      The domain acmecorp.com sets non-essential tracking cookies before obtaining explicit user consent, violating GDPR Art. 7.
                    </p>
                    <div className="flex items-center text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-4px] group-hover:translate-x-0 transform duration-200">
                      View details <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </div>
                  </div>

                  {/* Issue 2 */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-2.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-100">
                        Med Severity
                      </span>
                      <span className="text-xs font-medium text-slate-500">Security</span>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">Third-Party Scripts Vulnerability</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      Outdated version of jQuery (v1.12.4) detected on legacy-portal, susceptible to Cross-Site Scripting (XSS).
                    </p>
                    <div className="flex items-center text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-4px] group-hover:translate-x-0 transform duration-200">
                      View details <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </div>
                  </div>
                  
                  {/* Issue 3 */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-2.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-100">
                        Med Severity
                      </span>
                      <span className="text-xs font-medium text-slate-500">Accessibility</span>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">Missing ARIA Labels</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      Primary navigation elements on legacy-portal lack sufficient ARIA roles, failing WCAG 2.1 AA guidelines.
                    </p>
                    <div className="flex items-center text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-4px] group-hover:translate-x-0 transform duration-200">
                      View details <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Upgrade Prompt */}
            <div className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-xl shadow-md p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between text-white relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute left-0 bottom-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none -translate-x-1/2 translate-y-1/2"></div>
              
              <div className="relative z-10 flex items-center mb-6 md:mb-0 max-w-2xl">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mr-5 border border-white/10 shrink-0">
                  <ShieldCheck className="w-6 h-6 text-blue-300" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-white mb-1">Need continuous compliance monitoring?</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">Automate daily scans across your entire domain portfolio with API access, SSO, and dedicated support. Ensure no vulnerability goes unnoticed.</p>
                </div>
              </div>
              <div className="relative z-10 flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                <button className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium rounded-lg transition-colors text-center backdrop-blur-sm">
                  View Features
                </button>
                <button className="px-5 py-2.5 bg-white text-slate-900 hover:bg-blue-50 text-sm font-semibold rounded-lg shadow-sm transition-colors text-center border border-white">
                  Upgrade to Enterprise
                </button>
              </div>
            </div>
            
          </div>
        </div>
      </main>
    </div>
  );
}
