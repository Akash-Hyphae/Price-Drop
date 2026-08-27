import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { formatINR } from '../lib/utils';
import { Bell, X, Check, ArrowDown } from 'lucide-react';

interface PriceAlertModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const PriceAlertModal: React.FC<PriceAlertModalProps> = ({ product, isOpen, onClose }) => {
  const { addAlert } = useApp();
  const [targetPrice, setTargetPrice] = useState<number>(
    Math.round(product.currentPrice * 0.9) // default 10% lower
  );
  const [alertType, setAlertType] = useState<'price' | 'percentage'>('price');
  const [targetPercentage, setTargetPercentage] = useState<number>(15);
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (alertType === 'price') {
      addAlert(product.id, targetPrice, undefined);
    } else {
      addAlert(product.id, undefined, targetPercentage);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-md bg-white/85 backdrop-blur-2xl rounded-3xl p-6 sm:p-7 shadow-2xl border border-white/80">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-white/80 backdrop-blur-xs transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-xs">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-slate-900 leading-tight">Create Price Drop Alert</h3>
            <p className="text-xs text-slate-500">Get notified when this item gets cheaper</p>
          </div>
        </div>

        {/* Product Preview */}
        <div className="flex items-center gap-3 p-3 bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 mb-5 shadow-xs">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-12 h-12 rounded-xl object-cover bg-white border border-slate-200 flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-slate-900 truncate">{product.title}</div>
            <div className="text-xs text-slate-500">
              Current Price: <span className="font-bold text-slate-900">{formatINR(product.currentPrice)}</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Notify me when
            </label>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                type="button"
                onClick={() => setAlertType('price')}
                className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                  alertType === 'price'
                    ? 'bg-blue-50/90 border-blue-300 text-blue-700 ring-1 ring-blue-300 shadow-xs'
                    : 'bg-white/60 border-white/80 text-slate-600 hover:bg-white'
                }`}
              >
                Target Price (₹)
              </button>
              <button
                type="button"
                onClick={() => setAlertType('percentage')}
                className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                  alertType === 'percentage'
                    ? 'bg-blue-50/90 border-blue-300 text-blue-700 ring-1 ring-blue-300 shadow-xs'
                    : 'bg-white/60 border-white/80 text-slate-600 hover:bg-white'
                }`}
              >
                Percentage Drop (%)
              </button>
            </div>

            {alertType === 'price' ? (
              <div>
                <label className="block text-xs text-slate-500 mb-1">Alert when price drops below:</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                  <input
                    type="number"
                    min={1}
                    max={product.currentPrice - 1}
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(Number(e.target.value))}
                    required
                    className="w-full pl-8 pr-4 py-2.5 bg-white/70 border border-white/80 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>
                <div className="text-[11px] text-emerald-600 mt-1 font-medium">
                  Drops by {formatINR(product.currentPrice - targetPrice)} (
                  {Math.round(((product.currentPrice - targetPrice) / product.currentPrice) * 100)}% drop)
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs text-slate-500 mb-1">Alert on minimum price drop of:</label>
                <div className="flex gap-2">
                  {[10, 15, 20, 30].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setTargetPercentage(pct)}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                        targetPercentage === pct
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                          : 'bg-white/60 text-slate-700 border-white/80 hover:bg-white'
                      }`}
                    >
                      {pct}% Drop
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Notification Email (Optional)
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 text-sm bg-white/70 border border-white/80 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-full transition-colors shadow-md shadow-blue-500/20 flex items-center justify-center gap-2"
          >
            <Bell className="w-4 h-4" />
            <span>Set Price Alert</span>
          </button>
        </form>
      </div>
    </div>
  );
};
