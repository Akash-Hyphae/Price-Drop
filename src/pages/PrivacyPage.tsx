import React from 'react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Privacy Policy</h1>
        <p className="text-xs text-slate-500">Effective Date: August 2025</p>
      </div>

      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/80 shadow-lg shadow-slate-200/40 space-y-6 text-slate-700 text-sm leading-relaxed">
        <h2 className="text-base font-bold text-slate-900">1. Information We Collect</h2>
        <p>
          PriceDrop collects minimal personal data. If you create an account, we store your name and email address solely to sync your saved favorites and send opted-in price alert notifications. We do NOT collect payment card details, billing addresses, or shopping cart passwords.
        </p>

        <h2 className="text-base font-bold text-slate-900">2. Cookies and Affiliate Tracking</h2>
        <p>
          When you click on an affiliate deal link directing you to Amazon India or Flipkart, the merchant places a cookie on your browser to attribute qualifying purchases. Please consult Amazon's and Flipkart's respective privacy statements for their cookie policies.
        </p>

        <h2 className="text-base font-bold text-slate-900">3. Data Security</h2>
        <p>
          We employ industry-standard encryption protocols to protect your email and account preferences. We never sell your personal information to third parties.
        </p>
      </div>
    </div>
  );
};
