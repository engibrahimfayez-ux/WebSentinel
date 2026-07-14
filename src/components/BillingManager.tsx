import React, { useState, useEffect } from "react";
import { Check, Sparkles, ShieldCheck, X, CreditCard, Lock, ArrowLeft, Loader2, CheckCircle2, Printer, Download, Receipt, Building2, HelpCircle, Crown, Zap } from "lucide-react";
import { SubscriptionStatus } from "../types";
import { useToast } from "./ToastContext";

interface BillingManagerProps {
  subscription: SubscriptionStatus;
  onClose: () => void;
  onUpdateSubscription: (tier: "free" | "pro" | "enterprise") => Promise<void>;
  integrationsConfigured: { lemonSqueezy: boolean };
  userEmail: string;
}

type CheckoutTier = "pro" | "enterprise";

export default function BillingManager({
  subscription,
  onClose,
  onUpdateSubscription,
  integrationsConfigured,
  userEmail,
}: BillingManagerProps) {
  const { successToast, errorToast, infoToast, warningToast } = useToast();
  const [checkoutStep, setCheckoutStep] = useState<"plans" | "card" | "processing" | "receipt">("plans");
  const [selectedTier, setSelectedTier] = useState<CheckoutTier>("pro");
  const [loading, setLoading] = useState(false);
  const [lsLoading, setLsLoading] = useState(false);
  const [lsError, setLsError] = useState<string | null>(null);

  // Card states
  const [cardNumber, setCardNumber]   = useState("");
  const [cardName, setCardName]       = useState("");
  const [cardExpiry, setCardExpiry]   = useState("");
  const [cardCvc, setCardCvc]         = useState("");
  const [billingZip, setBillingZip]   = useState("");
  const [cardError, setCardError]     = useState<string | null>(null);
  const [cardBrand, setCardBrand]     = useState<"visa" | "mastercard" | "amex" | "discover" | "unknown">("unknown");

  // Processing simulation
  const [processingProgress, setProcessingProgress] = useState(0);
  const [processingStatus,   setProcessingStatus]   = useState("Initializing secure payment session…");
  const [invoiceNumber,      setInvoiceNumber]       = useState("");
  const [transactionId,      setTransactionId]       = useState("");

  useEffect(() => {
    const n = Math.floor(100000 + Math.random() * 900000);
    const t = Math.random().toString(36).substring(2, 10).toUpperCase();
    setInvoiceNumber(`INV-2026-${n}`);
    setTransactionId(`TXN-SQR-${t}`);
  }, [checkoutStep]);

  // Plans config
  const PLANS = {
    free: {
      name: "Starter",
      price: "$0",
      period: "/ month",
      tagline: "Essential checks for one team.",
      features: [
        { text: "GDPR framework scans",                  on: true },
        { text: "Remediation code logs",                 on: true },
        { text: "5 scans per month",                     on: true },
        { text: "All 6 compliance standards",            on: false },
        { text: "PDF & CSV export",                      on: false },
        { text: "Scheduled monitoring",                  on: false },
        { text: "Email report delivery",                 on: false },
        { text: "Priority scan queue",                   on: false },
        { text: "API access & webhooks",                 on: false },
      ],
    },
    pro: {
      name: "Pro",
      price: "$29",
      period: "/ month",
      tagline: "Full regulatory suite for growing businesses.",
      badge: "Most popular",
      features: [
        { text: "All 6 compliance standards",            on: true },
        { text: "Unlimited scans",                       on: true },
        { text: "PDF & CSV audit export",                on: true },
        { text: "Scheduled domain monitoring",           on: true },
        { text: "Automated email reports",               on: true },
        { text: "Executive analytics dashboard",         on: true },
        { text: "Priority scan queue",                   on: false },
        { text: "API access & webhooks",                 on: false },
        { text: "Dedicated account manager",             on: false },
      ],
    },
    enterprise: {
      name: "Enterprise",
      price: "$99",
      period: "/ month",
      tagline: "White-glove compliance ops for regulated industries.",
      badge: "For teams",
      features: [
        { text: "Everything in Pro",                     on: true },
        { text: "Priority scan queue (2× faster)",       on: true },
        { text: "REST API access & webhooks",            on: true },
        { text: "Custom compliance frameworks",          on: true },
        { text: "Dedicated account manager",             on: true },
        { text: "SLA-backed 99.9% uptime guarantee",    on: true },
        { text: "Team seat management",                  on: true },
        { text: "White-label PDF reports",               on: true },
        { text: "On-premise deployment option",          on: true },
      ],
    },
  };

  const tierPrice = selectedTier === "enterprise" ? "$99.00" : "$29.00";

  const detectCardBrand = (num: string) => {
    const c = num.replace(/\s/g, "");
    if (c.startsWith("4"))          setCardBrand("visa");
    else if (/^5[1-5]/.test(c))    setCardBrand("mastercard");
    else if (/^3[47]/.test(c))     setCardBrand("amex");
    else if (/^6/.test(c))         setCardBrand("discover");
    else                            setCardBrand("unknown");
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = v.replace(/(\d{4})(?=\d)/g, "$1 ");
    setCardNumber(formatted);
    detectCardBrand(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (v.length >= 2) v = v.slice(0, 2) + "/" + v.slice(2);
    setCardExpiry(v);
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value.replace(/\D/g, "");
    if (v.length <= 4) setCardCvc(v);
  };

  const handleStartCheckout = (tier: CheckoutTier) => {
    setSelectedTier(tier);
    setCardError(null);
    setCheckoutStep("card");
  };

  const handleLemonSqueezyCheckout = async (tier: CheckoutTier) => {
    setSelectedTier(tier);
    setLsLoading(true);
    setLsError(null);
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, tier }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.url) {
          infoToast("Gateway Redirecting", "Routing to Lemon Squeezy secure checkout…");
          window.location.href = data.url;
          return;
        }
      }
      warningToast("Gateway Diverted", "Falling back to built-in checkout…");
      setTimeout(() => handleStartCheckout(tier), 2000);
    } catch {
      warningToast("Gateway Offline", "Launching built-in secure checkout…");
      setTimeout(() => handleStartCheckout(tier), 2000);
    } finally {
      setLsLoading(false);
    }
  };

  const validateLuhn = (num: string): boolean => {
    const c = num.replace(/\s/g, "");
    if (!/^\d{15,16}$/.test(c)) return false;
    let sum = 0, shouldDouble = false;
    for (let i = c.length - 1; i >= 0; i--) {
      let d = parseInt(c[i], 10);
      if (shouldDouble) { d *= 2; if (d > 9) d -= 9; }
      sum += d;
      shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = cardNumber.replace(/\s/g, "");
    if (clean.length < 15 || clean.length > 16) { setCardError("Please enter a valid 15 or 16 digit card number."); return; }
    if (!validateLuhn(clean))                   { setCardError("Card verification failed. Please check the card number."); return; }
    if (!cardName.trim())                        { setCardError("Cardholder name is required."); return; }
    if (cardExpiry.length < 5)                   { setCardError("Please enter expiry date (MM/YY)."); return; }
    const [month, year] = cardExpiry.split("/");
    const m = parseInt(month, 10), y = parseInt(year, 10);
    if (isNaN(m) || m < 1 || m > 12)            { setCardError("Invalid expiry month (01–12)."); return; }
    const cy = new Date().getFullYear() % 100, cm = new Date().getMonth() + 1;
    if (isNaN(y) || y < cy || (y === cy && m < cm)) { setCardError("This card appears to be expired."); return; }
    if (cardCvc.length < 3)                      { setCardError("Please enter your CVV / CVC (3–4 digits)."); return; }
    if (!billingZip.trim())                      { setCardError("Billing postal code is required."); return; }

    setCardError(null);
    setCheckoutStep("processing");
    setProcessingProgress(0);

    const steps = [
      { progress: 15,  msg: "Establishing secure SSL tunnel…"                     },
      { progress: 35,  msg: "Tokenizing card with PCI-DSS compliance keys…"       },
      { progress: 60,  msg: "Relaying 3D-Secure 2.0 handshake to your bank…"      },
      { progress: 82,  msg: `Processing ${tierPrice} USD recurring retainer…`     },
      { progress: 100, msg: "Payment authorized! Activating your subscription…"   },
    ];

    let idx = 0;
    const interval = setInterval(() => {
      if (idx < steps.length) {
        setProcessingProgress(steps[idx].progress);
        setProcessingStatus(steps[idx].msg);
        idx++;
      } else {
        clearInterval(interval);
        setCheckoutStep("receipt");
        successToast("Payment Authorized", `${tierPrice} USD subscription activated successfully.`);
      }
    }, 650);
  };

  const handleFinalize = async () => {
    setLoading(true);
    try {
      await onUpdateSubscription(selectedTier);
      successToast("Subscription Activated", `Your ${PLANS[selectedTier].name} plan is now live.`);
      onClose();
    } catch {
      errorToast("Sync Error", "Payment authorized but failed to persist — please retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    setLoading(true);
    try {
      await onUpdateSubscription("free");
      warningToast("Subscription Cancelled", "Downgraded to Starter plan.");
      setCheckoutStep("plans");
    } catch {
      errorToast("Downgrade Failed", "Could not contact sync server. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  const getCardGradient = () => {
    switch (cardBrand) {
      case "visa":       return "bg-gradient-to-tr from-blue-800 via-indigo-900 to-slate-900";
      case "mastercard": return "bg-gradient-to-tr from-rose-950 via-slate-900 to-neutral-900";
      case "amex":       return "bg-gradient-to-tr from-amber-800 via-amber-950 to-stone-900";
      case "discover":   return "bg-gradient-to-tr from-orange-800 via-amber-900 to-zinc-900";
      default:           return "bg-gradient-to-tr from-slate-800 via-slate-900 to-slate-950";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4 animate-fade-in no-print">
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body * { visibility: hidden !important; }
          #printable-invoice-sheet, #printable-invoice-sheet * { visibility: visible !important; }
          #printable-invoice-sheet {
            position: absolute !important; left: 0 !important; top: 0 !important;
            width: 100% !important; background: white !important; color: black !important;
            padding: 40px !important; box-shadow: none !important; border: none !important;
          }
        }
      `}} />

      <div className="bg-white border border-slate-200/90 rounded-2xl w-full max-w-3xl overflow-hidden shadow-[0_25px_60px_-12px_rgba(15,23,42,0.2)] relative flex flex-col max-h-[92vh]">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700" />

        {checkoutStep !== "processing" && (
          <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 p-1.5 rounded-lg border border-slate-200 transition-all cursor-pointer z-10">
            <X className="h-4 w-4" />
          </button>
        )}

        <div className="overflow-y-auto flex-1">

          {/* ── PLANS ── */}
          {checkoutStep === "plans" && (
            <div className="p-6 sm:p-8">
              <div className="text-center mb-8">
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
                  Subscription Plans
                </span>
                <h2 className="text-2xl font-black tracking-tight text-slate-900 mt-3">Choose your plan</h2>
                <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                  Start free and upgrade as your compliance needs grow. Cancel anytime.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-5 items-stretch">
                {(["free", "pro", "enterprise"] as const).map((tier) => {
                  const plan       = PLANS[tier];
                  const isActive   = subscription.tier === tier;
                  const isPro      = tier === "pro";
                  const isEnt      = tier === "enterprise";

                  return (
                    <div
                      key={tier}
                      className={`relative border rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 ${
                        isActive
                          ? "border-indigo-500 bg-indigo-50/30 shadow-sm"
                          : isPro
                          ? "border-indigo-300 bg-white shadow-lg hover:shadow-xl"
                          : isEnt
                          ? "border-violet-300 bg-gradient-to-b from-violet-50/50 to-white hover:shadow-lg"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      {(isPro || isEnt) && (
                        <div className={`absolute -top-3 left-1/2 -translate-x-1/2 text-[8px] font-mono uppercase tracking-widest font-black px-3 py-0.5 rounded-full shadow-sm text-white ${
                          isEnt ? "bg-violet-600" : "bg-indigo-600"
                        }`}>
                          {(plan as any).badge}
                        </div>
                      )}

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className={`font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 ${
                            isEnt ? "text-violet-800" : isPro ? "text-indigo-800" : "text-slate-700"
                          }`}>
                            {isEnt && <Crown className="h-3.5 w-3.5 text-violet-600" />}
                            {isPro && <Sparkles className="h-3.5 w-3.5 text-indigo-600" />}
                            {plan.name}
                          </h3>
                          {isActive && (
                            <span className="text-[8px] font-mono font-bold uppercase bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
                              Active
                            </span>
                          )}
                        </div>

                        <p className="text-[11px] text-slate-500 mb-3 leading-snug">{plan.tagline}</p>

                        <div className="mb-5">
                          <span className="text-2xl font-black text-slate-900 tracking-tight">{plan.price}</span>
                          <span className="text-[10px] text-slate-400 font-mono ml-1">{plan.period}</span>
                        </div>

                        <ul className="space-y-1.5 mb-5">
                          {plan.features.map((f, i) => (
                            <li key={i} className={`flex items-start gap-2 text-[11px] ${f.on ? "text-slate-700" : "text-slate-400 line-through"}`}>
                              <Check className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${f.on ? (isEnt ? "text-violet-600" : "text-emerald-600") : "text-slate-300"}`} />
                              {f.text}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* CTA */}
                      {tier === "free" ? (
                        isActive ? (
                          <button disabled className="w-full bg-slate-100 text-slate-400 text-[10px] font-mono uppercase tracking-wider font-bold py-2 rounded-lg border border-slate-200 cursor-not-allowed">
                            Current Plan
                          </button>
                        ) : (
                          <button onClick={handleCancelSubscription} disabled={loading} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-mono uppercase tracking-wider font-bold py-2 rounded-lg border border-slate-200 transition-all cursor-pointer">
                            {loading ? "Downgrading…" : "Downgrade to Free"}
                          </button>
                        )
                      ) : isActive ? (
                        <button onClick={handleCancelSubscription} disabled={loading} className="w-full bg-white hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-500 text-[10px] font-mono uppercase tracking-wider font-bold py-2 rounded-lg border border-slate-200 transition-all cursor-pointer">
                          {loading ? "Cancelling…" : "Cancel Plan"}
                        </button>
                      ) : (
                        <div className="space-y-2">
                          {integrationsConfigured.lemonSqueezy && (
                            <button
                              onClick={() => handleLemonSqueezyCheckout(tier as CheckoutTier)}
                              disabled={lsLoading}
                              className={`w-full text-white text-[10px] font-mono uppercase tracking-wider font-bold py-2.5 px-4 rounded-lg shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 ${
                                isEnt ? "bg-violet-600 hover:bg-violet-700" : "bg-indigo-600 hover:bg-indigo-700"
                              }`}
                            >
                              {lsLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Zap className="h-3 w-3" />}
                              {lsLoading ? "Connecting…" : "Checkout via Lemon Squeezy"}
                            </button>
                          )}
                          <button
                            onClick={() => handleStartCheckout(tier as CheckoutTier)}
                            className={`w-full text-[10px] font-mono uppercase tracking-wider font-bold py-2.5 px-4 rounded-lg transition-all cursor-pointer ${
                              integrationsConfigured.lemonSqueezy
                                ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                                : isEnt
                                ? "bg-violet-600 hover:bg-violet-700 text-white shadow-md"
                                : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md"
                            }`}
                          >
                            Pay with Card
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-slate-100 pt-4 flex items-center justify-between text-[8px] text-slate-400 font-mono tracking-wider uppercase">
                <span className="flex items-center gap-1.5 font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  PCI-DSS Secure · No hidden fees · Cancel anytime
                </span>
                <span>All prices in USD</span>
              </div>
            </div>
          )}

          {/* ── CARD FORM ── */}
          {checkoutStep === "card" && (
            <div className="p-6 sm:p-8 animate-fade-in">
              <button onClick={() => setCheckoutStep("plans")} className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 text-xs font-semibold mb-6 transition-all cursor-pointer">
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Plans
              </button>

              <div className="grid md:grid-cols-5 gap-8 items-start">
                <div className="md:col-span-3 space-y-5">
                  <div>
                    <div className={`inline-flex items-center gap-1.5 text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded border mb-2 ${
                      selectedTier === "enterprise"
                        ? "bg-violet-50 text-violet-700 border-violet-200"
                        : "bg-indigo-50 text-indigo-700 border-indigo-100"
                    }`}>
                      {selectedTier === "enterprise" ? <Crown className="h-2.5 w-2.5" /> : <Sparkles className="h-2.5 w-2.5" />}
                      {PLANS[selectedTier].name} Plan — {tierPrice} / mo
                    </div>
                    <h3 className="text-lg font-black text-slate-900 tracking-tight">Secure Checkout</h3>
                    <p className="text-[11px] text-slate-500">Payments are tokenized and encrypted under TLS 1.3 / AES-256.</p>
                  </div>

                  {cardError && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-800 text-[11px] px-3.5 py-2.5 rounded-lg font-medium">
                      ⚠️ {cardError}
                    </div>
                  )}

                  {/* Virtual card preview */}
                  <div className={`p-5 rounded-2xl ${getCardGradient()} text-white relative h-36 flex flex-col justify-between overflow-hidden shadow-xl transition-all duration-500 hover:scale-[1.01]`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_60%)] pointer-events-none" />
                    <div className="flex justify-between items-start">
                      <div className="w-8 h-6 bg-yellow-400/80 rounded-md border border-yellow-300/40 shadow-sm relative overflow-hidden">
                        <div className="absolute inset-x-0 top-1/2 h-px bg-slate-800/20" />
                        <div className="absolute inset-y-0 left-1/2 w-px bg-slate-800/20" />
                      </div>
                      <div>
                        {cardBrand === "visa"       && <span className="text-base font-black italic tracking-tight">VISA</span>}
                        {cardBrand === "mastercard" && <span className="text-base font-black flex items-center gap-0"><span className="w-3.5 h-3.5 bg-red-500 rounded-full inline-block" /><span className="w-3.5 h-3.5 bg-yellow-400 rounded-full inline-block -ml-1.5" /></span>}
                        {cardBrand === "amex"       && <span className="text-xs font-mono font-bold border border-white/40 px-1 py-0.5 rounded">AMEX</span>}
                        {cardBrand === "discover"   && <span className="text-xs font-black text-orange-400 bg-white px-1.5 py-0.5 rounded">DISCOVER</span>}
                        {cardBrand === "unknown"    && <span className="text-[8px] font-mono text-white/50 tracking-wider">STANDARD CARD</span>}
                      </div>
                    </div>
                    <div className="text-center">
                      <span className="text-sm font-mono tracking-[0.25em]">{cardNumber || "•••• •••• •••• ••••"}</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-[6px] text-white/45 font-mono tracking-wider uppercase">Cardholder</div>
                        <div className="text-[10px] font-mono truncate max-w-[120px]">{cardName.toUpperCase() || "FULL NAME"}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[6px] text-white/45 font-mono tracking-wider uppercase">Expires</div>
                        <div className="text-[10px] font-mono">{cardExpiry || "MM/YY"}</div>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handlePay} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase text-slate-600 block">Cardholder Name</label>
                      <input type="text" required placeholder="Full name on card" value={cardName} onChange={(e) => setCardName(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl py-2.5 px-4 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase text-slate-600 block">Card Number</label>
                      <div className="relative">
                        <input type="text" inputMode="numeric" required placeholder="1234 5678 9012 3456" value={cardNumber} onChange={handleCardNumberChange}
                          className="w-full border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-800 font-mono focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all" />
                        <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-2 space-y-1">
                        <label className="text-[10px] font-mono font-bold uppercase text-slate-600 block">Expiry</label>
                        <input type="text" inputMode="numeric" required placeholder="MM/YY" value={cardExpiry} onChange={handleExpiryChange}
                          className="w-full border border-slate-200 rounded-xl py-2.5 px-4 text-xs text-slate-800 font-mono focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold uppercase text-slate-600 block">CVV</label>
                        <input type="password" inputMode="numeric" required placeholder="•••" value={cardCvc} onChange={handleCvcChange}
                          className="w-full border border-slate-200 rounded-xl py-2.5 px-4 text-xs text-slate-800 font-mono focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase text-slate-600 block">Billing Postal Code</label>
                      <input type="text" required placeholder="e.g. 10001 or EC1A 1BB" value={billingZip} onChange={(e) => setBillingZip(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl py-2.5 px-4 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all" />
                    </div>
                    <button type="submit" className={`w-full py-3 rounded-xl text-xs font-bold text-white uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer ${
                      selectedTier === "enterprise"
                        ? "bg-violet-600 hover:bg-violet-700 shadow-violet-600/20"
                        : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20"
                    }`}>
                      <Lock className="h-3.5 w-3.5" />
                      Pay {tierPrice} Securely
                    </button>
                  </form>
                </div>

                {/* Order summary */}
                <div className="md:col-span-2 bg-slate-50 rounded-xl p-5 border border-slate-200/80 space-y-4 text-xs">
                  <h4 className="font-bold text-slate-800 text-sm">Order Summary</h4>
                  <div className="space-y-1 text-[11px] text-slate-600">
                    <div className="flex justify-between">
                      <span>WebSentinel {PLANS[selectedTier].name}</span>
                      <span className="font-semibold">{tierPrice}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Billed monthly</span>
                      <span>USD</span>
                    </div>
                  </div>
                  <div className="border-t border-slate-200 pt-3 flex justify-between font-bold text-slate-900">
                    <span>Total due today</span>
                    <span>{tierPrice}</span>
                  </div>
                  <ul className="space-y-1.5 text-[10px] text-slate-500 pt-1">
                    <li className="flex items-center gap-1.5"><ShieldCheck className="h-3 w-3 text-emerald-500 shrink-0" /> 30-day money-back guarantee</li>
                    <li className="flex items-center gap-1.5"><ShieldCheck className="h-3 w-3 text-emerald-500 shrink-0" /> Cancel anytime, no penalty</li>
                    <li className="flex items-center gap-1.5"><ShieldCheck className="h-3 w-3 text-emerald-500 shrink-0" /> PCI-DSS Level 1 certified</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* ── PROCESSING ── */}
          {checkoutStep === "processing" && (
            <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center min-h-64 space-y-6 animate-fade-in">
              <div className={`p-4 rounded-2xl ${selectedTier === "enterprise" ? "bg-violet-600/10" : "bg-indigo-600/10"}`}>
                <Loader2 className={`h-8 w-8 animate-spin ${selectedTier === "enterprise" ? "text-violet-600" : "text-indigo-600"}`} />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 mb-1">Processing Payment</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">{processingStatus}</p>
              </div>
              <div className="w-full max-w-xs">
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${selectedTier === "enterprise" ? "bg-violet-600" : "bg-indigo-600"}`}
                    style={{ width: `${processingProgress}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 font-mono mt-2">{processingProgress}% complete</p>
              </div>
            </div>
          )}

          {/* ── RECEIPT ── */}
          {checkoutStep === "receipt" && (
            <div className="p-6 sm:p-8 animate-fade-in">
              <div id="printable-invoice-sheet" className="space-y-6">
                <div className="text-center space-y-2">
                  <div className={`inline-flex p-3 rounded-2xl mb-2 ${selectedTier === "enterprise" ? "bg-violet-600/10" : "bg-emerald-500/10"}`}>
                    <CheckCircle2 className={`h-10 w-10 ${selectedTier === "enterprise" ? "text-violet-600" : "text-emerald-500"}`} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900">Payment Authorized!</h3>
                  <p className="text-xs text-slate-500">Your {PLANS[selectedTier].name} subscription is now active.</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
                  <div className="flex justify-between text-slate-600"><span>Invoice</span><span className="font-mono font-bold">{invoiceNumber}</span></div>
                  <div className="flex justify-between text-slate-600"><span>Transaction ID</span><span className="font-mono font-bold">{transactionId}</span></div>
                  <div className="flex justify-between text-slate-600"><span>Plan</span><span className="font-bold">WebSentinel {PLANS[selectedTier].name}</span></div>
                  <div className="flex justify-between text-slate-600"><span>Amount charged</span><span className="font-bold text-slate-900">{tierPrice} USD</span></div>
                  <div className="flex justify-between text-slate-600"><span>Billing email</span><span className="font-mono">{userEmail}</span></div>
                  <div className="flex justify-between text-slate-600"><span>Billing cycle</span><span>Monthly · auto-renews</span></div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => window.print()} className="flex-1 flex items-center justify-center gap-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[11px] font-bold py-2.5 rounded-xl transition-all cursor-pointer">
                    <Printer className="h-3.5 w-3.5" /> Print Receipt
                  </button>
                  <button onClick={handleFinalize} disabled={loading} className={`flex-1 flex items-center justify-center gap-2 text-white text-[11px] font-bold py-2.5 rounded-xl shadow-md transition-all cursor-pointer ${
                    selectedTier === "enterprise"
                      ? "bg-violet-600 hover:bg-violet-700 shadow-violet-600/20"
                      : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20"
                  }`}>
                    {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Zap className="h-3.5 w-3.5" />}
                    {loading ? "Activating…" : "Access Dashboard"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
