import React from "react";
import { Server, Database, Cloud, Lock, ExternalLink, AlertTriangle, CheckCircle, MapPin } from "lucide-react";

const VENDORS = [
  { id: 1, name: "Amazon Web Services", category: "Cloud Infrastructure", risk: "low", location: "US-East (N. Virginia)", compliant: true },
  { id: 2, name: "Stripe", category: "Payment Processing", risk: "low", location: "Global / US", compliant: true },
  { id: 3, name: "Mailchimp", category: "Marketing Communications", risk: "medium", location: "US", compliant: false, issue: "Missing updated DPA for EU region" },
  { id: 4, name: "Google Analytics", category: "Traffic Analytics", risk: "medium", location: "Global", compliant: true },
  { id: 5, name: "Legacy DB Hosting", category: "Data Storage", risk: "high", location: "Unknown", compliant: false, issue: "No SOC2 report available, unencrypted at rest" },
];

export default function VendorRisk() {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.02)]">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-amber-600 shrink-0">
            <Server className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Third-Party Vendor Risk Management</h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed max-w-2xl">
              Under GDPR and CCPA, you are responsible for the data practices of your sub-processors. Track vendor compliance status, active Data Processing Agreements (DPAs), and identify high-risk supply chain links.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-[0_8px_30px_rgba(15,23,42,0.02)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Vendor Name</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Service Category</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Data Residency</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Risk Level</th>
                <th className="px-6 py-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Compliance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {VENDORS.map((vendor) => (
                <tr key={vendor.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-sm text-slate-800">{vendor.name}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      {vendor.category.includes("Cloud") ? <Cloud className="h-3.5 w-3.5" /> : <Database className="h-3.5 w-3.5" />}
                      {vendor.category}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {vendor.location}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                      vendor.risk === "low" ? "bg-emerald-50 text-emerald-600" :
                      vendor.risk === "medium" ? "bg-amber-50 text-amber-600" :
                      "bg-rose-50 text-rose-600"
                    }`}>
                      {vendor.risk} Risk
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {vendor.compliant ? (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                        <CheckCircle className="h-4 w-4" /> Compliant
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1 text-xs">
                        <div className="flex items-center gap-1.5 font-semibold text-rose-600">
                          <AlertTriangle className="h-4 w-4" /> Action Needed
                        </div>
                        <span className="text-[10px] text-slate-500">{vendor.issue}</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
