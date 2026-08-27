import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, ArrowRight, TrendingDown } from 'lucide-react';
import { Product } from '../types';
import { formatINR, cn } from '../lib/utils';
import { PriceDropBadge } from './PriceDropBadge';
import { MarketplaceBadge } from './MarketplaceBadge';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  const { isFavorite, toggleFavorite, openAffiliateRedirect } = useApp();
  const saved = isFavorite(product.id);

  const handleDealClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openAffiliateRedirect(product);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className={cn(
        'group relative flex flex-col bg-white/70 hover:bg-white/90 backdrop-blur-md rounded-3xl border border-white/80 hover:border-blue-200/80 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-blue-200/30 transition-all duration-300 overflow-hidden',
        className
      )}
    >
      {/* Top Image Container */}
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] w-full bg-slate-100/40 backdrop-blur-xs overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-contain p-4 object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Favorite Button */}
        <button
          id={`fav-btn-${product.id}`}
          onClick={handleFavoriteClick}
          aria-label={saved ? 'Remove from favorites' : 'Save to favorites'}
          className={cn(
            'absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 shadow-xs',
            saved
              ? 'bg-rose-500 text-white shadow-rose-500/30'
              : 'bg-white/80 text-slate-600 hover:bg-white hover:text-rose-500 border border-white/80'
          )}
        >
          <Heart className={cn('w-4 h-4 transition-transform active:scale-125', saved && 'fill-white text-white')} />
        </button>

        {/* Floating Price Drop Badge */}
        {product.isPriceDrop && product.priceDropPercentage > 0 && (
          <div className="absolute top-3 left-3 z-10">
            <PriceDropBadge percentage={product.priceDropPercentage} size="sm" />
          </div>
        )}
      </Link>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        {/* Brand & Rating Header */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
          <span className="font-semibold uppercase tracking-wider text-slate-400 text-[11px]">{product.brand}</span>
          {product.rating > 0 && (
            <div className="flex items-center gap-1 font-medium text-slate-700 bg-slate-100/80 px-2 py-0.5 rounded-full">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* Product Title */}
        <Link to={`/product/${product.id}`} className="group-hover:text-blue-600 transition-colors">
          <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug mb-3">
            {product.title}
          </h3>
        </Link>

        {/* Price Section */}
        <div className="mt-auto pt-2 border-t border-slate-100/80">
          <div className="flex items-baseline gap-2 flex-wrap mb-1">
            <span className="text-xl font-black text-slate-900 tracking-tight">
              {formatINR(product.currentPrice)}
            </span>
            {product.previousPrice > product.currentPrice && (
              <span className="text-xs text-slate-400 line-through font-medium">
                {formatINR(product.previousPrice)}
              </span>
            )}
          </div>

          {/* Amount Saved / Drop Amount */}
          <div className="flex items-center justify-between gap-2 mb-3">
            {product.priceDropAmount > 0 ? (
              <span className="inline-flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50/80 border border-emerald-100 px-2 py-0.5 rounded-full">
                <TrendingDown className="w-3 h-3 mr-1" />
                Save {formatINR(product.priceDropAmount)}
              </span>
            ) : (
              <span className="text-xs text-slate-500">Regular Deal</span>
            )}

            {/* Marketplace Badge */}
            <MarketplaceBadge source={product.source} size="sm" />
          </div>

          {/* View Deal Button */}
          <button
            id={`view-deal-${product.id}`}
            onClick={handleDealClick}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-blue-600 text-white font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-2xl transition-all duration-200 shadow-md shadow-slate-900/10 active:scale-[0.98]"
          >
            <span>View Deal</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
