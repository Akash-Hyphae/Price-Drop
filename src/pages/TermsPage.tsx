import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Terms of Service</h1>
        <p className="text-xs text-slate-500">Effective Date: August 2025</p>
      </div>

      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/80 shadow-lg shadow-slate-200/40 space-y-6 text-slate-700 text-sm leading-relaxed">
        <h2 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h2>
        <p>
          By accessing and using PriceDrop, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use the service.
        </p>

        <h2 className="text-base font-bold text-slate-900">2. Service Description</h2>
        <p>
          PriceDrop provides price drop alerts, deal discovery, and referral links to third-party marketplaces. PriceDrop is not an online store, merchant, or seller of the items displayed on the platform. All transactions, product warranties, and return policies remain solely between you and the respective marketplace merchant (Amazon.in or Flipkart.com).
        </p>

        <h2 className="text-base font-bold text-slate-900">3. Disclaimer of Warranties</h2>
        <p>
          Price information is provided on an "as is" basis. While we strive to maintain accurate, up-to-the-minute price data, prices fluctuate rapidly and PriceDrop does not guarantee that a price shown on our site will be valid at the moment of checkout on third-party stores.
        </p>
      </div>
    </div>
  );
};
