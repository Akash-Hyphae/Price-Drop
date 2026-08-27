import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../lib/utils';
import { ExternalLink, ShieldCheck, X, ArrowRight } from 'lucide-react';
import { generateAffiliateUrl } from '../services/affiliateService';

export const AffiliateRedirectModal: React.FC = () => {
  const { activeRedirectProduct, closeAffiliateRedirect } = useApp();
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (!activeRedirectProduct) {
      setCountdown(3);
      return;
    }

    setCountdown(3);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          const targetUrl = generateAffiliateUrl(
            activeRedirectProduct.source,
            activeRedirectProduct.affiliateUrl || activeRedirectProduct.productUrl
          );
          // Auto-trigger tab open securely
          window.open(targetUrl, '_blank', 'noopener,noreferrer');
          return 0;
        }
        return prev - 1;
      });
    }, 900);

    return () => clearInterval(interval);
  }, [activeRedirectProduct]);

  if (!activeRedirectProduct) return null;

  const isAmazon = activeRedirectProduct.source === 'amazon';
  const targetUrl = generateAffiliateUrl(
    activeRedirectProduct.source,
    activeRedirectProduct.affiliateUrl || activeRedirectProduct.productUrl
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/80 overflow-hidden text-center">
        
        {/* Close Button */}
        <button
          onClick={closeAffiliateRedirect}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-white/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Pulsing Header */}
        <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-4 relative shadow-xs">
          <span className="text-2xl animate-bounce">
            {isAmazon ? '📦' : '🛍️'}
          </span>
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-600 text-[9px] text-white font-bold items-center justify-center">
              ↓
            </span>
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-extrabold text-slate-900 mb-1">
          Redirecting to {isAmazon ? 'Amazon India' : 'Flipkart'}
        </h3>
        <p className="text-xs text-slate-500 mb-6">
          Taking you to the official merchant product page to secure the deal price.
        </p>

        {/* Product Snapshot Card */}
        <div className="bg-white/70 backdrop-blur-xs rounded-2xl p-4 border border-white/80 mb-6 text-left flex gap-3.5 items-center shadow-xs">
          <img
            src={activeRedirectProduct.imageUrl}
            alt={activeRedirectProduct.title}
            className="w-16 h-16 rounded-xl object-contain bg-white border border-white/80 p-1 flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-slate-900 line-clamp-1 mb-1">
              {activeRedirectProduct.title}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-base font-black text-blue-600">
                {formatINR(activeRedirectProduct.currentPrice)}
              </span>
              {activeRedirectProduct.previousPrice > activeRedirectProduct.currentPrice && (
                <span className="text-xs text-slate-400 line-through">
                  {formatINR(activeRedirectProduct.previousPrice)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Countdown & Action */}
        <div className="mb-4">
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => closeAffiliateRedirect()}
            className="w-full py-3.5 px-5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-full transition-all shadow-md shadow-blue-500/25 flex items-center justify-center gap-2 group"
          >
            <span>{countdown > 0 ? `Opening Deal in ${countdown}s...` : 'Continue to Merchant'}</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Affiliate Disclosure Notice */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Affiliate link: PriceDrop may earn a commission with no extra cost to you.</span>
        </div>
      </div>
    </div>
  );
};
