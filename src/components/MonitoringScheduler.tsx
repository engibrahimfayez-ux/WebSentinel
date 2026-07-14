import React, { useState } from 'react';
import { Calendar, Mail, ShieldAlert, Play, Clock, Plus, Trash2, CheckCircle2, RefreshCw, Sparkles, Sliders } from 'lucide-react';
import { SubscriptionStatus } from '../types';
import { useToast } from './ToastContext';

export interface MonitoringSchedule {
  id: string;
  url: string;
  standard: 'GDPR' | 'CCPA' | 'HIPAA' | 'WCAG' | 'SOC2' | 'COPPA';
  frequency: 'daily' | 'weekly' | 'monthly';
  email: string;
  active: boolean;
  lastRun: string | null;
  nextRun: string;
  alertThreshold: number;
}

interface MonitoringSchedulerProps {
  subscription: SubscriptionStatus;
  onUpgradePrompt: () => void;
}

const PRESET_SCHEDULES: MonitoringSchedule[] = [
  {
    id: 'sched-1',
    url: 'https://api.websentinel.co',
    standard: 'SOC2',
    frequency: 'daily',
    email: 'compliance@websentinel.co',
    active: true,
    lastRun: '2026-07-12 08:30 UTC',
    nextRun: '2026-07-13 08:30 UTC',
    alertThreshold: 95
  },
  {
    id: 'sched-2',
    url: 'https://checkout.websentinel.co',
    standard: 'GDPR',
    frequency: 'weekly',
    email: 'compliance@websentinel.co',
    active: true,
    lastRun: '2026-07-10 12:00 UTC',
    nextRun: '2026-07-17 12:00 UTC',
    alertThreshold: 90
  }
];

export default function MonitoringScheduler({ subscription, onUpgradePrompt }: MonitoringSchedulerProps) {
  const { successToast, errorToast, infoToast, warningToast } = useToast();
  const [schedules, setSchedules] = useState<MonitoringSchedule[]>(PRESET_SCHEDULES);
  const [url, setUrl] = useState('');
  const [standard, setStandard] = useState<'GDPR' | 'CCPA' | 'HIPAA' | 'WCAG' | 'SOC2' | 'COPPA'>('GDPR');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [email, setEmail] = useState('');
  const [alertThreshold, setAlertThreshold] = useState(90);
  const [simulatingId, setSimulatingId] = useState<string | null>(null);
  const [simMessage, setSimMessage] = useState<string | null>(null);

  const isPro = subscription.tier === 'pro';

  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    if (!isPro && schedules.length >= 2) {
      onUpgradePrompt();
      return;
    }

    const cleanUrl = url.trim().startsWith('http') ? url.trim() : `https://${url.trim()}`;
    const nextDate = new Date();
    if (frequency === 'daily') nextDate.setDate(nextDate.getDate() + 1);
    else if (frequency === 'weekly') nextDate.setDate(nextDate.getDate() + 7);
    else nextDate.setMonth(nextDate.getMonth() + 1);

    const newSchedule: MonitoringSchedule = {
      id: `sched-${Date.now()}`,
      url: cleanUrl,
      standard,
      frequency,
      email: email || 'compliance@yourcompany.com',
      active: true,
      lastRun: null,
      nextRun: `${nextDate.toISOString().slice(0, 10)} 09:00 UTC`,
      alertThreshold
    };

    setSchedules([newSchedule, ...schedules]);
    setUrl('');
    setEmail('');
    
    successToast("Schedule Configured", `Automated ${frequency} audit successfully created for ${cleanUrl}.`);
    setSimMessage(`Automated scanner schedule successfully created for ${cleanUrl}.`);
    setTimeout(() => setSimMessage(null), 5000);
  };

  const handleDelete = (id: string) => {
    const target = schedules.find(s => s.id === id);
    setSchedules(schedules.filter(s => s.id !== id));
    if (target) {
      warningToast("Schedule Removed", `Monitoring schedule for ${target.url} has been deactivated and deleted.`);
    }
  };

  const handleToggleActive = (id: string) => {
    setSchedules(schedules.map(s => {
      if (s.id === id) {
        const nextState = !s.active;
        if (nextState) {
          successToast("Schedule Resumed", `Automated continuous checks resumed for ${s.url}.`);
        } else {
          infoToast("Schedule Paused", `Automated continuous checks paused for ${s.url}.`);
        }
        return { ...s, active: nextState };
      }
      return s;
    }));
  };

  const triggerAuditNow = (schedule: MonitoringSchedule) => {
    setSimulatingId(schedule.id);
    setSimMessage(null);
    infoToast("Audit Triggered", `Manually executing scheduled ${schedule.standard} audit on ${schedule.url}...`);

    setTimeout(() => {
      setSimulatingId(null);
      const randomScore = Math.floor(Math.random() * 15) + 85; // 85 - 100
      const isFailed = randomScore < schedule.alertThreshold;

      setSchedules(prev => prev.map(s => {
        if (s.id === schedule.id) {
          const nextDate = new Date();
          if (s.frequency === 'daily') nextDate.setDate(nextDate.getDate() + 1);
          else if (s.frequency === 'weekly') nextDate.setDate(nextDate.getDate() + 7);
          else nextDate.setMonth(nextDate.getMonth() + 1);
          return {
            ...s,
            lastRun: `${new Date().toISOString().replace('T', ' ').slice(0, 16)} UTC`,
            nextRun: `${nextDate.toISOString().slice(0, 10)} 09:00 UTC`
          };
        }
        return s;
      }));

      if (isFailed) {
        errorToast("Compliance Alert", `Score dropped to ${randomScore}/100 on ${schedule.url}.`);
        setSimMessage(
          `⚠️ Compliance alert triggered: Score dropped to ${randomScore}/100 on ${schedule.url}. Secure email notification sent to ${schedule.email}.`
        );
      } else {
        successToast("Audit Complete", `Passed with score ${randomScore}/100 under ${schedule.standard} guidelines.`);
        setSimMessage(
          `✅ Compliance scan completed: Domain scored ${randomScore}/100. Posture remains secure under ${schedule.standard} guidelines.`
        );
      }
    }, 2000);
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)]" id="monitoring-scheduler-panel">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100">
              AUTOMATED MONITORING
            </span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Scheduled Compliance Audits
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure automatic periodic scans of your website assets. Receive email alerts if compliance issues are detected.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isPro && (
            <div className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-lg font-mono flex items-center gap-1.5 shadow-sm">
              <Sparkles className="h-3 w-3 text-amber-600 animate-pulse" />
              <span>Standard Plan: Limit 2 Schedules</span>
            </div>
          )}
        </div>
      </div>

      {/* Simulator Notification Toast */}
      {simMessage && (
        <div className={`p-4 rounded-xl border mb-6 text-xs font-medium leading-relaxed animate-fade-in transition-all ${
          typeof simMessage === 'string' && simMessage.includes('⚠️ Compliance alert') 
            ? 'bg-rose-50 text-rose-800 border-rose-200/80' 
            : 'bg-emerald-50 text-emerald-800 border-emerald-200/80'
        }`}>
          {simMessage}
        </div>
      )}

      {/* Scheduler Form */}
      <form onSubmit={handleAddSchedule} className="bg-[#fbfcfd] border border-slate-200/60 rounded-2xl p-5 mb-8">
        <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
          <Plus className="h-4 w-4 text-slate-400" /> Create Monitoring Schedule
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          {/* URL Input */}
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-750 mb-1.5">Website Address</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-mono">https://</span>
              <input
                type="text"
                placeholder="app.yourcompany.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                className="w-full bg-white border border-slate-200 rounded-xl pl-16 pr-3.5 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 shadow-sm"
              />
            </div>
          </div>

          {/* Standard Select */}
          <div>
            <label className="block text-xs font-semibold text-slate-755 mb-1.5">Compliance Standard</label>
            <select
              value={standard}
              onChange={(e) => setStandard(e.target.value as any)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-600 shadow-sm cursor-pointer"
            >
              <option value="GDPR">GDPR Compliance</option>
              <option value="SOC2">SOC 2 (Security)</option>
              <option value="HIPAA">HIPAA Compliance</option>
              <option value="CCPA">CCPA / CPRA</option>
              <option value="WCAG">WCAG (Accessibility)</option>
              <option value="COPPA">COPPA (Children)</option>
            </select>
          </div>

          {/* Frequency Select */}
          <div>
            <label className="block text-xs font-semibold text-slate-755 mb-1.5">Frequency</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value as any)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-600 shadow-sm cursor-pointer"
            >
              <option value="daily">Daily Scan</option>
              <option value="weekly">Weekly Scan</option>
              <option value="monthly">Monthly Scan</option>
            </select>
          </div>

          {/* Email Recipient */}
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-755 mb-1.5">Alert Notification Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="email"
                placeholder="compliance@yourcompany.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 shadow-sm"
              />
            </div>
          </div>

          {/* Threshold alert */}
          <div>
            <label className="block text-xs font-semibold text-slate-755 mb-1.5">Alert Trigger Threshold</label>
            <div className="relative">
              <input
                type="number"
                min="50"
                max="99"
                value={alertThreshold}
                onChange={(e) => setAlertThreshold(parseInt(e.target.value) || 90)}
                className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-600 shadow-sm"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 font-mono">Score</span>
            </div>
          </div>

          {/* Submit Trigger */}
          <div>
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-slate-100 hover:text-white text-xs font-semibold uppercase tracking-wider py-2.5 rounded-xl border border-slate-950 transition-all cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
            >
              <Plus className="h-4 w-4" /> Create Schedule
            </button>
          </div>
        </div>
      </form>

      {/* Active schedules List */}
      <div className="space-y-4">
        <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-slate-400" /> Active Schedules ({schedules.length})
        </h4>

        <div className="grid grid-cols-1 gap-4">
          {schedules.map((schedule) => {
            const isPending = simulatingId === schedule.id;

            return (
              <div
                key={schedule.id}
                className={`border rounded-2xl p-5 transition-all duration-200 ${
                  schedule.active
                    ? 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                    : 'bg-slate-50/50 border-slate-100 text-slate-400'
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-[11px] font-bold text-slate-900">
                        {schedule.url.replace(/^https?:\/\//, '')}
                      </span>
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-indigo-750 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                        {schedule.standard}
                      </span>
                      <span className="text-[9px] uppercase text-slate-500 font-semibold tracking-wider font-sans">
                        {schedule.frequency}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-slate-500 mt-2">
                      <div className="flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-slate-400" />
                        <span>Notifies: <strong className="text-slate-700 font-medium">{schedule.email}</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ShieldAlert className="h-3.5 w-3.5 text-slate-400" />
                        <span>Notification Threshold: <strong className="text-rose-600 font-semibold">&lt; {schedule.alertThreshold}</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        <span>Last Scan: <strong className="text-slate-650 font-medium">{schedule.lastRun || 'Never'}</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        <span>Next Scan: <strong className="text-indigo-600 font-medium">{schedule.nextRun}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 self-stretch sm:self-auto justify-end border-t border-slate-100 pt-3 sm:border-0 sm:pt-0">
                    {/* Toggle Switch */}
                    <div className="flex items-center gap-2 mr-2">
                      <span className="text-[9px] font-mono text-slate-400 font-bold uppercase">
                        {schedule.active ? 'Active' : 'Disabled'}
                      </span>
                      <button
                        onClick={() => handleToggleActive(schedule.id)}
                        type="button"
                        className={`w-9 h-5 rounded-full p-0.5 transition-all cursor-pointer ${
                          schedule.active ? 'bg-indigo-600' : 'bg-slate-300'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 bg-white rounded-full shadow transition-all transform ${
                            schedule.active ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Trigger Now Button */}
                    <button
                      onClick={() => triggerAuditNow(schedule)}
                      disabled={isPending || !schedule.active}
                      className={`flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-xl transition-all duration-150 ${
                        isPending 
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                          : !schedule.active
                            ? 'bg-slate-50 text-slate-300 cursor-not-allowed border border-slate-100'
                            : 'bg-white text-slate-700 hover:text-indigo-650 hover:bg-indigo-50/50 border border-slate-200 shadow-sm cursor-pointer'
                      }`}
                    >
                      {isPending ? (
                        <>
                          <RefreshCw className="h-3 w-3 animate-spin text-indigo-600" /> Running
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3 text-emerald-600" /> Trigger Scan
                        </>
                      )}
                    </button>

                    {/* Delete schedule */}
                    <button
                      onClick={() => handleDelete(schedule.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all border border-transparent hover:border-rose-100 cursor-pointer"
                      title="Delete schedule"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
