'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Compass,
  Lock,
  Unlock,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  Building2,
  Sparkles,
  LayoutDashboard,
} from 'lucide-react';
import { SalesDashboard } from '@/components/sales/sales-dashboard';

export default function WanderphiliaSalesDashboardPage() {
  const router = useRouter();

  const [isSalesAuthenticated, setIsSalesAuthenticated] = useState<boolean>(false);
  const [salesPinInput, setSalesPinInput] = useState<string>('');
  const [salesPinError, setSalesPinError] = useState<string | null>(null);
  const [isVerifyingSalesPin, setIsVerifyingSalesPin] = useState<boolean>(false);

  useEffect(() => {
    const token =
      localStorage.getItem('wanderphilia_sales_token') ||
      sessionStorage.getItem('wanderphilia_sales_token') ||
      '';
    if (token) {
      setIsSalesAuthenticated(true);
    }
  }, []);

  const handleVerifySalesPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!salesPinInput.trim()) return;
    setIsVerifyingSalesPin(true);
    setSalesPinError(null);

    try {
      const res = await fetch('/api/operations/verify-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: salesPinInput.trim(), portal: 'sales' }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.token) {
        localStorage.setItem('wanderphilia_sales_token', data.token);
        setIsSalesAuthenticated(true);
        setSalesPinInput('');
      } else {
        setSalesPinError(data.error || 'Invalid Sales Passcode. Access denied.');
      }
    } catch {
      setSalesPinError('Network connection error. Try again.');
    } finally {
      setIsVerifyingSalesPin(false);
    }
  };

  const handleSalesLogout = () => {
    localStorage.removeItem('wanderphilia_sales_token');
    sessionStorage.removeItem('wanderphilia_sales_token');
    setIsSalesAuthenticated(false);
  };

  const handleOpenGenerator = (inquiryIdToLoad?: string) => {
    const targetUrl = inquiryIdToLoad
      ? `/wanderphilia-sales/generator?inquiry=${encodeURIComponent(inquiryIdToLoad)}`
      : '/wanderphilia-sales/generator';
    router.push(targetUrl);
  };

  if (!isSalesAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 selection:bg-orange-500 selection:text-white">
        <div className="w-full max-w-md">
          <div className="text-center mb-8 space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 shadow-xl shadow-orange-500/20 mb-2">
              <Compass className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">Wanderphilia Sales Portal</h1>
            <p className="text-slate-400 text-xs">
              Sales Accountability &bull; Zoho CRM Pipeline &bull; Itinerary Studio
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800 text-slate-300">
              <Lock className="w-5 h-5 text-orange-500" />
              <div>
                <h2 className="text-sm font-bold text-white">Sales Team Access Gateway</h2>
                <p className="text-[11px] text-slate-400">Enter your secure Sales PIN to open the Sales Dashboard</p>
              </div>
            </div>

            <form onSubmit={handleVerifySalesPin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Sales Access PIN
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Enter Sales PIN code"
                    value={salesPinInput}
                    onChange={e => setSalesPinInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all font-mono tracking-widest"
                    autoFocus
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                    <ShieldCheck className="w-5 h-5 text-emerald-500/80" />
                  </div>
                </div>
              </div>

              {salesPinError && (
                <div className="p-3 bg-red-950/50 border border-red-800/80 rounded-xl text-xs text-red-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{salesPinError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isVerifyingSalesPin}
                className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isVerifyingSalesPin ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying Access...</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    <span>Unlock Sales Dashboard</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <a href="/wanderphilia-operations" className="text-orange-400 hover:underline flex items-center gap-1 font-semibold">
                Switch to Operations Portal &rarr;
              </a>
              <span>Wanderphilia &copy; {new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-orange-500 selection:text-white">
      {/* TOP BAR */}
      <div className="bg-slate-900/90 border-b border-slate-800 backdrop-blur-xl text-white py-3 px-4 sm:px-8 sticky top-0 z-30 shadow-lg">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center font-black text-white text-sm shadow-md">
              W
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-white text-sm tracking-tight">WANDERPHILIA</span>
                <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider text-[10px] inline-flex items-center gap-1">
                  <LayoutDashboard className="w-3 h-3" />
                  Sales Dashboard
                </span>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold px-2 py-0.5 rounded-full hidden md:inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Zoho CRM Connected
                </span>
              </div>
              <span className="text-[10px] text-slate-400 hidden sm:block">
                Pipeline Accountability &bull; Hot Lead Tracking &bull; Instant Zoho Sync
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/wanderphilia-sales/generator"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold transition-all shadow-md shadow-orange-600/25 cursor-pointer text-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Itinerary Generator &rarr;</span>
            </Link>

            <a
              href="/wanderphilia-operations"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-orange-400 border border-slate-700 font-bold transition-all shadow-sm cursor-pointer text-xs"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Operations Hub &#8644;</span>
            </a>

            <button
              type="button"
              onClick={handleSalesLogout}
              className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-red-950/60 text-slate-400 hover:text-red-400 font-medium transition-all cursor-pointer border border-slate-800 text-xs"
              title="Lock Sales Portal"
            >
              Lock &#128274;
            </button>
          </div>
        </div>
      </div>

      {/* SALES DASHBOARD BODY */}
      <SalesDashboard
        onOpenGenerator={handleOpenGenerator}
        onSessionExpired={handleSalesLogout}
      />
    </div>
  );
}
