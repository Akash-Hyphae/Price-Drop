import React from 'react';
import { ArrowDown } from 'lucide-react';
import { HowItWorks } from '../components/HowItWorks';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header */}
      <div className="text-center mb-12">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-blue-600 text-white flex flex-col items-center justify-center mb-4 shadow-md shadow-blue-500/30">
          <ArrowDown className="w-5 h-5 text-white stroke-[3] -mb-0.5" />
          <span className="text-[9px] uppercase tracking-wider font-black">DROP</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
          About PriceDrop
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
          India's dedicated price drop discovery platform. Finding verified discounts on Amazon India and Flipkart with zero artificial hype.
        </p>
      </div>

      {/* Mission Content */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/80 shadow-lg shadow-slate-200/40 space-y-6 text-slate-700 text-sm leading-relaxed mb-12">
        <h2 className="text-xl font-bold text-slate-900">Our Core Philosophy</h2>
        <p>
          Online shopping in India is filled with fake “discounts” where sellers artificially mark up MRP before showing a standard price as a deal. At <strong>PriceDrop</strong>, we believe in mathematical truth.
        </p>
        <p>
          Our platform does not accept paid promotional placements for fake discounts. Instead, we continuously track verified product feeds from <strong>Amazon India</strong> and <strong>Flipkart</strong>. When a product's price genuinely drops below its previous verified price point, our algorithms surface it immediately to our users.
        </p>
        <p>
          We are not a storefront and we never handle your credit card or payment data. When you find a price drop you love, you buy directly on Amazon or Flipkart with your own existing account.
        </p>
      </div>

      <HowItWorks />

    </div>
  );
};
