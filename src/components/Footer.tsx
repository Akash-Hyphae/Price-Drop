import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ShieldCheck, Zap, RefreshCw } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950/85 backdrop-blur-xl text-slate-300 pt-16 pb-12 border-t border-slate-800/80 shadow-2xl relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Proposition Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 mb-12 border-b border-slate-800/80">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-2xl text-blue-400">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm mb-1">Automated Price Tracking</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Real-time price drop detection across official Amazon India & Flipkart feeds.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-2xl text-amber-400">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm mb-1">Instant Deal Discovery</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                No manual posting or fake deals. Only verified mathematical price decreases.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-2xl text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm mb-1">Direct Marketplace Purchase</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                We never store your payment info. You purchase securely on Amazon and Flipkart.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 rounded-2xl bg-blue-600 text-white flex flex-col items-center justify-center font-bold tracking-tight shadow-md shadow-blue-500/20">
                <ArrowDown className="w-4 h-4 text-white stroke-[3] -mb-0.5" />
                <span className="text-[8px] uppercase tracking-wider font-black">DROP</span>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Price<span className="text-blue-500">Drop</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed mb-4 max-w-sm">
              Catch the drop. Grab the deal. Discover real price reductions on India’s leading marketplaces without the noise.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Syncing live feeds for Amazon & Flipkart</span>
            </div>
          </div>

          {/* Deals Navigation */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Deals</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/deals" className="hover:text-blue-400 transition-colors">🔥 Latest Price Drops</Link>
              </li>
              <li>
                <Link to="/deals?filter=today" className="hover:text-blue-400 transition-colors">⚡ Today's Best Deals</Link>
              </li>
              <li>
                <Link to="/deals?filter=massive" className="hover:text-blue-400 transition-colors">💥 Massive Drops (30%+)</Link>
              </li>
              <li>
                <Link to="/favorites" className="hover:text-blue-400 transition-colors">❤️ Saved Deals</Link>
              </li>
              <li>
                <Link to="/alerts" className="hover:text-blue-400 transition-colors">🔔 Price Alerts</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Categories</h4>
            <ul className="space-y-2.5 text-xs">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link to={`/category/${cat.slug}`} className="hover:text-blue-400 transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/categories" className="text-blue-400 hover:text-blue-300 font-medium">
                  View All →
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Legal & Trust</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors">About PriceDrop</Link>
              </li>
              <li>
                <Link to="/affiliate-disclosure" className="hover:text-blue-400 transition-colors">Affiliate Disclosure</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Support</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Affiliate Disclosure Box (Section #35) */}
        <div className="bg-slate-900/60 backdrop-blur-xs rounded-2xl p-4 mb-8 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
          <p className="font-semibold text-slate-300 mb-1">Affiliate Disclosure:</p>
          <p>
            PriceDrop participates in affiliate programs including the Amazon Associates Program and Flipkart Affiliate Program. We may earn an advertising or affiliate commission when you purchase through links on our website, at no additional cost to you. Product prices, availability, and discounts are accurate as of the date/time indicated and are subject to change by respective merchants.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 pt-6 border-t border-slate-800/80 gap-4">
          <p>© {new Date().getFullYear()} PriceDrop. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-slate-400">Privacy</Link>
            <Link to="/terms" className="hover:text-slate-400">Terms</Link>
            <Link to="/affiliate-disclosure" className="hover:text-slate-400">Affiliate</Link>
            <Link to="/contact" className="hover:text-slate-400">Contact</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
