import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export type ToastType = "success" | "error" | "info" | "warning";

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
}

interface ToastContextType {
  showToast: (type: ToastType, title: string, message?: string) => void;
  successToast: (title: string, message?: string) => void;
  errorToast: (title: string, message?: string) => void;
  infoToast: (title: string, message?: string) => void;
  warningToast: (title: string, message?: string) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((type: ToastType, title: string, message?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: Toast = { id, type, title, message };
    
    setToasts((prev) => {
      // Limit to max 4 concurrent toasts to avoid cluttering screen
      const filtered = prev.length >= 4 ? prev.slice(1) : prev;
      return [...filtered, newToast];
    });

    // Auto-dismiss after 4.5 seconds
    setTimeout(() => {
      dismissToast(id);
    }, 4500);
  }, [dismissToast]);

  const successToast = useCallback((title: string, message?: string) => showToast("success", title, message), [showToast]);
  const errorToast = useCallback((title: string, message?: string) => showToast("error", title, message), [showToast]);
  const infoToast = useCallback((title: string, message?: string) => showToast("info", title, message), [showToast]);
  const warningToast = useCallback((title: string, message?: string) => showToast("warning", title, message), [showToast]);

  return (
    <ToastContext.Provider value={{ showToast, successToast, errorToast, infoToast, warningToast, dismissToast }}>
      {children}
      
      {/* Toast Render Node */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3.5 max-w-md w-full pointer-events-none px-4 sm:px-0">
        <AnimatePresence>
          {toasts.map((toast) => {
            const config = getToastConfig(toast.type);
            const Icon = config.Icon;
            
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 35, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: -15, transition: { duration: 0.15 } }}
                layout
                className={`w-full bg-[#050811] border ${config.borderColor} rounded-2xl shadow-xl shadow-black/40 overflow-hidden flex items-start p-4 gap-3.5 pointer-events-auto border-l-4 ${config.accentBorderColor}`}
              >
                <div className={`${config.iconColor} p-1 rounded-lg bg-slate-900/40 border border-slate-800/50 shrink-0`}>
                  <Icon className="h-5 w-5" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-100 font-sans tracking-tight">
                    {toast.title}
                  </h4>
                  {toast.message && (
                    <p className="text-[11px] text-slate-400 mt-1 font-light leading-relaxed">
                      {toast.message}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => dismissToast(toast.id)}
                  className="text-slate-500 hover:text-slate-300 transition-colors p-1 hover:bg-slate-900/60 rounded-lg shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

function getToastConfig(type: ToastType) {
  switch (type) {
    case "success":
      return {
        Icon: CheckCircle2,
        borderColor: "border-emerald-500/20",
        accentBorderColor: "border-l-emerald-500",
        iconColor: "text-emerald-400",
      };
    case "error":
      return {
        Icon: AlertCircle,
        borderColor: "border-rose-500/20",
        accentBorderColor: "border-l-rose-500",
        iconColor: "text-rose-400",
      };
    case "warning":
      return {
        Icon: AlertTriangle,
        borderColor: "border-amber-500/20",
        accentBorderColor: "border-l-amber-500",
        iconColor: "text-amber-400",
      };
    case "info":
    default:
      return {
        Icon: Info,
        borderColor: "border-indigo-500/20",
        accentBorderColor: "border-l-indigo-500",
        iconColor: "text-indigo-400",
      };
  }
}
