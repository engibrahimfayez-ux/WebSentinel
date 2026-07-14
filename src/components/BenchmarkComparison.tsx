import React from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Target, Trophy, Info } from "lucide-react";

const DATA = [
  {
    subject: "GDPR",
    userScore: 85,
    industryAverage: 72,
    fullMark: 100,
  },
  {
    subject: "CCPA",
    userScore: 78,
    industryAverage: 65,
    fullMark: 100,
  },
  {
    subject: "ISO 27001",
    userScore: 92,
    industryAverage: 80,
    fullMark: 100,
  },
  {
    subject: "SOC 2",
    userScore: 70,
    industryAverage: 75,
    fullMark: 100,
  },
  {
    subject: "HIPAA",
    userScore: 60,
    industryAverage: 55,
    fullMark: 100,
  },
  {
    subject: "NIST CSF",
    userScore: 88,
    industryAverage: 70,
    fullMark: 100,
  },
];

export default function BenchmarkComparison() {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-violet-50 border border-violet-100 rounded-xl text-violet-600 shrink-0">
            <Target className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Industry Benchmarking</h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed max-w-2xl">
              Compare your organization's compliance posture across major regulatory frameworks against aggregated industry averages. Use these insights to prioritize remediation efforts and demonstrate competitive security maturity.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)] flex flex-col items-center">
          <h3 className="text-sm font-bold text-slate-800 mb-6 w-full">Framework Maturity Spider Chart</h3>
          <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={DATA}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Radar name="Your Score" dataKey="userScore" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.5} />
                <Radar name="Industry Average" dataKey="industryAverage" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.3} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 600 }}
                  labelStyle={{ fontSize: '14px', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', fontWeight: 600, paddingTop: '20px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-indigo-650 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-indigo-500/30">
              <Trophy className="h-24 w-24" />
            </div>
            <div className="relative z-10">
              <div className="text-indigo-200 text-[10px] font-mono font-bold uppercase tracking-widest mb-2">Overall Standing</div>
              <div className="text-4xl font-black tracking-tight mb-1">Top 15%</div>
              <p className="text-indigo-100 text-sm leading-relaxed mb-4">
                Your organization is performing above the industry average in 5 out of 6 major compliance frameworks.
              </p>
              <div className="inline-flex items-center gap-1.5 bg-indigo-500/40 border border-indigo-400/30 px-3 py-1.5 rounded-lg text-xs font-semibold">
                <Info className="h-3.5 w-3.5" /> Sector: Technology / SaaS
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
            <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest mb-4">Focus Areas</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-bold text-slate-800">SOC 2 Controls</span>
                  <span className="text-xs font-semibold text-rose-600">-5 pts below avg</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: '70%' }}></div>
                </div>
                <p className="text-[10px] text-slate-500 mt-2">
                  Immediate action required on vendor risk management and access control logging to meet SOC 2 Type II baseline.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-bold text-slate-800">HIPAA Safeguards</span>
                  <span className="text-xs font-semibold text-amber-600">+5 pts above avg</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <p className="text-[10px] text-slate-500 mt-2">
                  While slightly above average, BAA agreements are missing for 2 critical sub-processors handling PHI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
