import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Product, PriceAlert } from '../types';
import { getProductById } from '../services/productService';
import { formatINR } from '../lib/utils';
import { Bell, Trash2, ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';
import { MarketplaceBadge } from '../components/MarketplaceBadge';

interface EnrichedAlert {
  alert: PriceAlert;
  product?: Product;
}

export const AlertsPage: React.FC = () => {
  const { alerts, removeAlert, openAffiliateRedirect } = useApp();
  const [enrichedList, setEnrichedList] = useState<EnrichedAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const enrich = async () => {
      setLoading(true);
      try {
        const list: EnrichedAlert[] = [];
        for (const al of alerts) {
          const prod = await getProductById(al.productId);
          list.push({ alert: al, product: prod });
        }
        setEnrichedList(list);
      } catch (err) {
        console.error('Failed to load alert details', err);
      } finally {
        setLoading(false);
      }
    };

    enrich();
  }, [alerts]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Bell className="w-6 h-6 text-blue-600" />
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Active Price Drop Alerts
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Automated alerts that trigger when products cross your threshold
          </p>
        </div>

        <span className="text-xs font-bold bg-white/70 backdrop-blur-xs text-slate-700 border border-white/80 px-3.5 py-1.5 rounded-full shadow-2xs">
          {alerts.length} Alerts
        </span>
      </div>

      {/* Alerts List */}
      {enrichedList.length > 0 ? (
        <div className="space-y-4">
          {enrichedList.map(({ alert, product }) => {
            if (!product) return null;

            const isPriceReached =
              (alert.targetPrice && product.currentPrice <= alert.targetPrice) ||
              (alert.targetPercentage && product.priceDropPercentage >= alert.targetPercentage);

            return (
              <div
                key={alert.id}
                className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/80 p-5 sm:p-6 shadow-lg shadow-slate-200/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                {/* Product Info */}
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-16 h-16 rounded-2xl object-contain bg-white border border-white/80 p-1 flex-shrink-0 shadow-2xs"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <MarketplaceBadge source={product.source} size="sm" />
                      <span className="text-[11px] text-slate-400">
                        Added {new Date(alert.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <Link
                      to={`/product/${product.id}`}
                      className="text-sm font-bold text-slate-900 hover:text-blue-600 truncate block transition-colors"
                    >
                      {product.title}
                    </Link>
                    <div className="flex items-center gap-3 text-xs mt-1">
                      <span className="text-slate-500">
                        Current: <strong className="text-slate-900">{formatINR(product.currentPrice)}</strong>
                      </span>
                      <span className="text-blue-600 font-bold">
                        Target: {alert.targetPrice ? formatINR(alert.targetPrice) : `${alert.targetPercentage}% Drop`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  {isPriceReached ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Target Met!
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold bg-white/80 text-slate-600 border border-white/80 px-3 py-1 rounded-full">
                      Monitoring
                    </span>
                  )}

                  <button
                    onClick={() => openAffiliateRedirect(product)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-full shadow-md flex items-center gap-1 transition-colors"
                  >
                    <span>View Deal</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => removeAlert(alert.id)}
                    aria-label="Remove alert"
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-full hover:bg-white/80 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-12 text-center border border-white/80 shadow-lg shadow-slate-200/40 space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center shadow-xs">
            <Bell className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No Alerts Created</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Set custom target price thresholds on any product detail page to monitor price reductions.
          </p>
          <Link
            to="/deals"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full shadow-md transition-colors"
          >
            <span>Explore Deals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

    </div>
  );
};
