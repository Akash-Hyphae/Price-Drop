import React from 'react';
import { RefreshCw, TrendingDown, ExternalLink, ShieldCheck } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-14 sm:py-18 my-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
            <span>Pure Discovery Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
            How PriceDrop Works
          </h2>
          <p className="text-sm text-slate-600">
            We are not a shopping cart or storefront. We are an automated intelligence system built to save you real money.
          </p>
        </div>

        {/* 3 Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Step 1 */}
          <div className="relative p-6 sm:p-8 bg-white/70 hover:bg-white/90 backdrop-blur-md rounded-3xl border border-white/80 shadow-lg shadow-slate-200/40 flex flex-col items-start transition-all">
            <div className="flex items-center justify-between w-full mb-6">
              <span className="text-3xl sm:text-4xl font-black text-blue-600 font-brand">
                01
              </span>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-xs">
                <RefreshCw className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">We Track Prices</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We continuously monitor thousands of products across Amazon India and Flipkart through official marketplace API feeds.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative p-6 sm:p-8 bg-white/70 hover:bg-white/90 backdrop-blur-md rounded-3xl border border-white/80 shadow-lg shadow-slate-200/40 flex flex-col items-start transition-all">
            <div className="flex items-center justify-between w-full mb-6">
              <span className="text-3xl sm:text-4xl font-black text-amber-600 font-brand">
                02
              </span>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shadow-xs">
                <TrendingDown className="w-5 h-5 text-amber-500" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">We Detect Drops</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our automated price-change algorithm compares current vs previous prices. When prices decrease, deals publish immediately.
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative p-6 sm:p-8 bg-white/70 hover:bg-white/90 backdrop-blur-md rounded-3xl border border-white/80 shadow-lg shadow-slate-200/40 flex flex-col items-start transition-all">
            <div className="flex items-center justify-between w-full mb-6">
              <span className="text-3xl sm:text-4xl font-black text-emerald-600 font-brand">
                03
              </span>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-xs">
                <ExternalLink className="w-5 h-5 text-emerald-500" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">You Grab The Deal</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Click “View Deal” to jump directly to Amazon or Flipkart to checkout at the discounted price using official verified links.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
