import React from 'react';
import { Product } from '../types';
import { formatINR } from '../lib/utils';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface PriceComparisonCardProps {
  product: Product;
}

export const PriceComparisonCard: React.FC<PriceComparisonCardProps> = ({ product }) => {
  const { openAffiliateRedirect } = useApp();

  if (!product.comparisonData) return null;

  const { amazonPrice, flipkartPrice, bestSource, savingsDifference } = product.comparisonData;
  if (!amazonPrice || !flipkartPrice) return null;

  const isAmazonBest = bestSource === 'amazon' || amazonPrice <= flipkartPrice;

  return (
    <div className="bg-slate-900/80 backdrop-blur-xl text-white rounded-3xl p-5 sm:p-7 shadow-xl border border-slate-700/80">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="font-bold text-base text-white">Compare Marketplace Prices</h3>
        </div>
        <span className="text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-0.5 rounded-full backdrop-blur-xs">
          Verified Match
        </span>
      </div>

      <p className="text-xs text-slate-300 mb-5 leading-relaxed">
        We cross-referenced verified product identifiers across both Amazon India and Flipkart to find the absolute lowest price right now.
      </p>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        
        {/* Amazon Card */}
        <div
          className={`p-4 rounded-2xl border backdrop-blur-xs transition-all ${
            isAmazonBest
              ? 'bg-amber-500/15 border-amber-500/60 ring-1 ring-amber-500/40 shadow-md shadow-amber-950/20'
              : 'bg-slate-800/50 border-slate-700/60'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 font-bold text-sm text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF9900]" />
              <span>Amazon India</span>
            </div>
            {isAmazonBest && (
              <span className="text-[10px] uppercase font-extrabold bg-amber-500 text-slate-900 px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Best Price
              </span>
            )}
          </div>
          <div className="text-2xl font-black text-white">{formatINR(amazonPrice)}</div>
          {isAmazonBest && savingsDifference && savingsDifference > 0 && (
            <div className="text-xs font-semibold text-emerald-400 mt-1">
              Save {formatINR(savingsDifference)} extra vs Flipkart
            </div>
          )}
        </div>

        {/* Flipkart Card */}
        <div
          className={`p-4 rounded-2xl border backdrop-blur-xs transition-all ${
            !isAmazonBest
              ? 'bg-blue-500/15 border-blue-500/60 ring-1 ring-blue-500/40 shadow-md shadow-blue-950/20'
              : 'bg-slate-800/50 border-slate-700/60'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 font-bold text-sm text-blue-400">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2874F0]" />
              <span>Flipkart</span>
            </div>
            {!isAmazonBest && (
              <span className="text-[10px] uppercase font-extrabold bg-blue-500 text-white px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Best Price
              </span>
            )}
          </div>
          <div className="text-2xl font-black text-white">{formatINR(flipkartPrice)}</div>
          {!isAmazonBest && savingsDifference && savingsDifference > 0 && (
            <div className="text-xs font-semibold text-emerald-400 mt-1">
              Save {formatINR(savingsDifference)} extra vs Amazon
            </div>
          )}
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={() => openAffiliateRedirect(product)}
        className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-full transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-900/50"
      >
        <span>Grab Best Deal on {isAmazonBest ? 'Amazon India' : 'Flipkart'} ({formatINR(isAmazonBest ? amazonPrice : flipkartPrice)})</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
