import React from 'react';
import { ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AffiliateDisclosurePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Transparency & Compliance</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
          Affiliate Disclosure
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          Clear, open transparency on how PriceDrop operates and monetizes without charging users.
        </p>
      </div>

      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/80 shadow-lg shadow-slate-200/40 space-y-6 text-slate-700 text-sm leading-relaxed">
        
        <div className="p-4 bg-white/80 rounded-2xl border border-white/80 text-slate-800 font-medium shadow-2xs backdrop-blur-xs">
          <strong>Summary:</strong> PriceDrop participates in affiliate marketing programs. When you click “View Deal” or “Buy on Amazon/Flipkart” and complete a purchase, we may receive a referral commission from the merchant at <strong>absolutely zero additional cost to you</strong>.
        </div>

        <h2 className="text-lg font-bold text-slate-900 pt-2">1. Amazon Associates Program Disclosure</h2>
        <p>
          PriceDrop is a participant in the <strong>Amazon Associates Program</strong>, an affiliate advertising program designed to provide a means for websites to earn advertising fees by advertising and linking to Amazon.in.
        </p>
        <p>
          As an Amazon Associate, PriceDrop earns from qualifying purchases made through our referral links.
        </p>

        <h2 className="text-lg font-bold text-slate-900 pt-2">2. Flipkart Affiliate Program Disclosure</h2>
        <p>
          PriceDrop is also an approved publisher in the <strong>Flipkart Affiliate Program</strong>. We may receive commissions for purchases originating from PriceDrop outbound referral links to Flipkart.com.
        </p>

        <h2 className="text-lg font-bold text-slate-900 pt-2">3. Price & Stock Accuracy</h2>
        <p>
          All product prices, discounts, coupons, and availability displayed on PriceDrop are pulled from merchant feeds and are subject to immediate change by Amazon, Flipkart, or third-party sellers without prior notice. The price shown at the time of purchase on the merchant's checkout page is the final binding price.
        </p>

        <h2 className="text-lg font-bold text-slate-900 pt-2">4. Editorial Independence</h2>
        <p>
          Our price drop algorithm surfaces deals automatically based on mathematical price drops. We do not accept payment to rank low-quality products higher or manufacture artificial discounts.
        </p>

        <div className="pt-6 border-t border-slate-200/60 flex items-center justify-between">
          <span className="text-xs text-slate-400">Last updated: August 2025</span>
          <Link to="/deals" className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
            <span>Explore Active Deals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>

    </div>
  );
};
