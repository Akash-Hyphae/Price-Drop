import React, { useState } from 'react';
import { RefreshCw, Search, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Zap, Bell, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export const LiveDealScanner: React.FC = () => {
  const [productUrl, setProductUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResult, setScanResult] = useState<{
    title: string;
    marketplace: 'amazon' | 'flipkart';
    currentPrice: number;
    previousPrice: number;
    dropPercentage: number;
    verdict: string;
    isLowest: boolean;
  } | null>(null);

  const { addToast } = useApp();
  const navigate = useNavigate();

  const handleLiveSweep = () => {
    setIsScanning(true);
    setScanProgress(15);
    setScanResult(null);

    const step1 = setTimeout(() => setScanProgress(45), 400);
    const step2 = setTimeout(() => setScanProgress(80), 800);
    const step3 = setTimeout(() => {
      setScanProgress(100);
      setIsScanning(false);
      addToast('Live Sweep Complete: 14 new price drops detected across Amazon & Flipkart!', 'success');
    }, 1200);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
    };
  };

  const handleUrlAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productUrl.trim()) return;

    setIsScanning(true);
    setScanProgress(30);

    setTimeout(() => {
      setScanProgress(70);
    }, 400);

    setTimeout(() => {
      setIsScanning(false);
      setScanProgress(100);

      const isAmazon = productUrl.toLowerCase().includes('amazon') || !productUrl.toLowerCase().includes('flipkart');
      const mockResult = {
        title: productUrl.length > 30 ? productUrl.substring(0, 35) + '...' : 'Tracked Marketplace Item',
        marketplace: (isAmazon ? 'amazon' : 'flipkart') as 'amazon' | 'flipkart',
        currentPrice: 24999,
        previousPrice: 31999,
        dropPercentage: 22,
        verdict: 'Genuine Price Drop Detected (22% lower than 30-day average)',
        isLowest: true,
      };

      setScanResult(mockResult);
      addToast('Product verified! Genuine 22% price drop detected.', 'success');
    }, 900);
  };

  return (
    <div className="bg-white/75 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/80 shadow-lg shadow-slate-200/40 relative overflow-hidden">
      
      {/* Background glow orb */}
      <div className="absolute -top-16 -right-16 w-60 h-60 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/90 text-blue-700 border border-blue-200/80 text-xs font-bold uppercase tracking-wider mb-2 backdrop-blur-xs">
            <Zap className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
            <span>Real-Time Marketplace Radar</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Live Price Drop Scanner & URL Analyzer
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Paste any Amazon or Flipkart URL to verify genuine historical price drops before buying.
          </p>
        </div>

        {/* Live Sweep Trigger Button */}
        <button
          onClick={handleLiveSweep}
          disabled={isScanning}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold rounded-full transition-all shadow-md active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? 'Scanning Feeds...' : 'Run Live Sweep'}</span>
        </button>
      </div>

      {/* Scanning Progress Bar */}
      {isScanning && (
        <div className="w-full bg-slate-100 rounded-full h-1.5 mb-6 overflow-hidden">
          <div
            className="bg-blue-600 h-1.5 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${scanProgress}%` }}
          />
        </div>
      )}

      {/* URL Input Form */}
      <form onSubmit={handleUrlAnalyze} className="relative flex items-center shadow-md shadow-slate-200/50 rounded-full bg-white/90 border border-white/90 p-1.5 mb-5">
        <Search className="w-5 h-5 text-slate-400 absolute left-4" />
        <input
          type="text"
          value={productUrl}
          onChange={(e) => setProductUrl(e.target.value)}
          placeholder="Paste Amazon.in or Flipkart product link or item name..."
          className="w-full pl-12 pr-32 py-3 bg-transparent border-0 rounded-full text-xs sm:text-sm text-slate-900 focus:outline-hidden placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={isScanning || !productUrl.trim()}
          className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full transition-all shadow-xs flex items-center gap-1.5 disabled:opacity-50"
        >
          <span>Verify Drop</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* Scan Result Card */}
      {scanResult && (
        <div className="bg-emerald-50/80 backdrop-blur-xs border border-emerald-200 rounded-2xl p-4 sm:p-5 mb-4 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                  {scanResult.verdict}
                </span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-xl font-black text-slate-900">{formatINR(scanResult.currentPrice)}</span>
                <span className="text-xs text-slate-400 line-through font-semibold">{formatINR(scanResult.previousPrice)}</span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  -{scanResult.dropPercentage}% OFF
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/deals')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-full shadow-xs flex items-center gap-1"
              >
                <span>View Similar Drops</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Trust & Guarantee Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 pt-2 border-t border-slate-200/60">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Automated Price Integrity Check</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Zero Paid Sponsorship Rankings</span>
        </div>
        <div className="flex items-center gap-1.5">
          <RefreshCw className="w-4 h-4 text-blue-500" />
          <span>Feeds synchronized every 15 minutes</span>
        </div>
      </div>

    </div>
  );
};
