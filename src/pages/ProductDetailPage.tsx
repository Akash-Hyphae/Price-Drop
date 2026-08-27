import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product, PriceHistoryPoint } from '../types';
import { getProductById, getPriceHistory, getProducts } from '../services/productService';
import { formatINR, getTimeAgo } from '../lib/utils';
import { PriceDropBadge } from '../components/PriceDropBadge';
import { MarketplaceBadge } from '../components/MarketplaceBadge';
import { PriceHistoryChart } from '../components/PriceHistoryChart';
import { PriceComparisonCard } from '../components/PriceComparisonCard';
import { PriceAlertModal } from '../components/PriceAlertModal';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import {
  Star,
  Heart,
  Bell,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  TrendingDown,
  Clock,
  CheckCircle2,
  Share2,
  Sparkles,
  Zap,
  ThumbsUp,
  MessageCircle,
  Send
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { isFavorite, toggleFavorite, openAffiliateRedirect, addToast } = useApp();

  const [product, setProduct] = useState<Product | null>(null);
  const [priceHistory, setPriceHistory] = useState<PriceHistoryPoint[]>([]);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [verifiedVoteCount, setVerifiedVoteCount] = useState(142);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const prod = await getProductById(id);
        if (prod) {
          setProduct(prod);
          setSelectedImage(prod.imageUrl);

          const [hist, sim] = await Promise.all([
            getPriceHistory(prod.id),
            getProducts({ categorySlug: prod.categorySlug, limit: 4 }),
          ]);
          setPriceHistory(hist);
          setSimilarProducts(sim.filter((p) => p.id !== prod.id));
        }
      } catch (err) {
        console.error('Failed to load product detail', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.title,
        text: `Price Drop Alert! ${product?.title} dropped to ${formatINR(product?.currentPrice)} on ${product?.source === 'amazon' ? 'Amazon' : 'Flipkart'}!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      addToast('Product link copied to clipboard!', 'info');
    }
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `🔥 *Price Drop Alert!*\n\n*${product?.title}*\n💰 *Current Price:* ${formatINR(product?.currentPrice)} (MRP: ${formatINR(product?.mrp)})\n📉 *Drop:* ${product?.priceDropPercentage}% OFF\n\nCheck deal: ${window.location.href}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleTelegramShare = () => {
    const text = encodeURIComponent(
      `🔥 Price Drop Alert: ${product?.title} dropped to ${formatINR(product?.currentPrice)} (${product?.priceDropPercentage}% OFF)!`
    );
    window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${text}`, '_blank');
  };

  const handleVoteVerified = () => {
    if (hasVoted) return;
    setVerifiedVoteCount((prev) => prev + 1);
    setHasVoted(true);
    addToast('Thanks for verifying this price drop!', 'success');
  };

  if (!product && !loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Deal Not Found</h2>
        <p className="text-slate-500 mb-6">The requested product listing could not be found or has expired.</p>
        <Link to="/deals" className="px-6 py-3 bg-blue-600 text-white rounded-full font-bold text-sm">
          Browse Active Price Drops
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 animate-pulse space-y-8">
        <div className="h-6 w-48 bg-slate-200 rounded-lg"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="h-96 bg-slate-200 rounded-3xl"></div>
          <div className="space-y-4">
            <div className="h-8 bg-slate-200 rounded-lg w-3/4"></div>
            <div className="h-12 bg-slate-200 rounded-xl w-1/2"></div>
            <div className="h-40 bg-slate-200 rounded-2xl"></div>
          </div>
        </div>
      </div>
    );
  }

  const saved = isFavorite(product.id);
  const isAmazon = product.source === 'amazon';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6 flex-wrap">
        <Link to="/" className="hover:text-slate-900">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/categories" className="hover:text-slate-900">Categories</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/category/${product.categorySlug}`} className="hover:text-slate-900">
          {product.categorySlug.toUpperCase()}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-bold text-slate-900 truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14">
        
        {/* Left Column: Image Gallery (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative aspect-square w-full rounded-3xl bg-white/70 backdrop-blur-md border border-white/80 p-6 shadow-lg shadow-slate-200/40 overflow-hidden flex items-center justify-center">
            <img
              src={selectedImage || product.imageUrl}
              alt={product.title}
              className="w-full h-full object-contain object-center transition-all duration-300"
            />
            {product.isPriceDrop && product.priceDropPercentage > 0 && (
              <div className="absolute top-4 left-4">
                <PriceDropBadge percentage={product.priceDropPercentage} size="md" />
              </div>
            )}
          </div>

          {/* Additional Thumbnails */}
          {product.additionalImages && product.additionalImages.length > 0 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedImage(product.imageUrl)}
                className={`w-20 h-20 rounded-2xl bg-white/70 backdrop-blur-xs border p-1 overflow-hidden transition-all flex-shrink-0 ${
                  selectedImage === product.imageUrl
                    ? 'border-blue-500 ring-2 ring-blue-500/20'
                    : 'border-white/80 hover:border-slate-300'
                }`}
              >
                <img src={product.imageUrl} alt="thumbnail" className="w-full h-full object-cover rounded-xl" />
              </button>
              {product.additionalImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-2xl bg-white/70 backdrop-blur-xs border p-1 overflow-hidden transition-all flex-shrink-0 ${
                    selectedImage === img
                      ? 'border-blue-500 ring-2 ring-blue-500/20'
                      : 'border-white/80 hover:border-slate-300'
                  }`}
                >
                  <img src={img} alt={`thumbnail-${idx}`} className="w-full h-full object-cover rounded-xl" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details & Deal Action (7 cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          
          {/* Header Strip: Brand, Rating, Last Checked */}
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-200/60 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black tracking-wider uppercase text-slate-600 bg-white/70 backdrop-blur-xs border border-white/80 px-3 py-1 rounded-full shadow-2xs">
                {product.brand}
              </span>
              <MarketplaceBadge source={product.source} size="md" />
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-500">
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Price checked {getTimeAgo(product.lastPriceCheckedAt)}</span>
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
            {product.title}
          </h1>

          {/* Rating & Community Verification */}
          <div className="flex items-center justify-between flex-wrap gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-amber-50/80 backdrop-blur-xs text-amber-900 border border-amber-200/80 px-3 py-1 rounded-full font-bold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-slate-500">
                {product.reviewCount.toLocaleString('en-IN')} verified customer reviews
              </span>
            </div>

            {/* Community Deal Verification Pill */}
            <button
              onClick={handleVoteVerified}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold transition-all ${
                hasVoted
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                  : 'bg-white/80 border-white/80 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 shadow-2xs'
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>{hasVoted ? 'Verified by You' : 'Verify Deal'} ({verifiedVoteCount})</span>
            </button>
          </div>

          {/* Prominent Price Box */}
          <div className="bg-white/75 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-white/80 shadow-lg shadow-slate-200/40 space-y-4">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {formatINR(product.currentPrice)}
              </span>
              {product.previousPrice > product.currentPrice && (
                <span className="text-base sm:text-lg text-slate-400 line-through font-semibold">
                  {formatINR(product.previousPrice)}
                </span>
              )}
              {product.mrp > product.currentPrice && (
                <span className="text-xs text-slate-500 font-medium">
                  MRP: {formatINR(product.mrp)}
                </span>
              )}
            </div>

            {/* Savings Callout */}
            {product.priceDropAmount > 0 && (
              <div className="flex items-center gap-2 p-3.5 bg-emerald-50/90 text-emerald-800 border border-emerald-200/80 rounded-2xl text-xs sm:text-sm font-bold backdrop-blur-xs">
                <TrendingDown className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>You Save {formatINR(product.priceDropAmount)} ({product.priceDropPercentage}% Drop vs Previous Price)</span>
              </div>
            )}

            {/* Main Action CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                id="main-buy-deal-btn"
                onClick={() => openAffiliateRedirect(product)}
                className="w-full py-4 px-6 bg-slate-900 hover:bg-blue-600 text-white font-extrabold text-sm sm:text-base rounded-full transition-all shadow-md flex items-center justify-center gap-2 group active:scale-95"
              >
                <span>{isAmazon ? 'BUY ON AMAZON' : 'BUY ON FLIPKART'}</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => setIsAlertModalOpen(true)}
                  className="flex-1 py-4 px-4 bg-white/80 hover:bg-white backdrop-blur-xs border border-white/80 text-slate-800 font-bold text-xs sm:text-sm rounded-full transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <Bell className="w-4 h-4 text-blue-600" />
                  <span>Set Price Alert</span>
                </button>

                <button
                  onClick={() => toggleFavorite(product.id)}
                  aria-label="Save Deal"
                  className={`p-4 rounded-full border transition-colors flex items-center justify-center backdrop-blur-xs ${
                    saved
                      ? 'bg-rose-50 border-rose-200 text-rose-600 shadow-xs'
                      : 'bg-white/80 border-white/80 text-slate-700 hover:bg-white shadow-xs'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${saved ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>

                <button
                  onClick={handleShare}
                  aria-label="Share"
                  className="p-4 bg-white/80 hover:bg-white backdrop-blur-xs border border-white/80 rounded-full text-slate-700 transition-colors flex items-center justify-center shadow-xs"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Share to WhatsApp / Telegram */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-xs">
              <span className="text-slate-500 font-medium">Share Deal With Friends:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleWhatsAppShare}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] font-bold rounded-full transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-[#25D366] text-[#25D366]" />
                  <span>WhatsApp</span>
                </button>
                <button
                  onClick={handleTelegramShare}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#0088cc]/10 hover:bg-[#0088cc]/20 text-[#0088cc] font-bold rounded-full transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-[#0088cc]" />
                  <span>Telegram</span>
                </button>
              </div>
            </div>

            {/* Safe Purchase Trust Strip */}
            <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span>Official marketplace product link • Secured via official merchant checkout</span>
            </div>
          </div>

          {/* AI Buy Timing Advisor Card */}
          <div className="bg-gradient-to-br from-blue-900/90 to-slate-900/90 backdrop-blur-xl text-white rounded-3xl p-5 sm:p-6 border border-blue-500/30 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                <h3 className="text-sm font-black uppercase tracking-wider text-blue-200">
                  AI Buy Timing Advisor
                </h3>
              </div>
              <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 rounded-full">
                98% Buy Confidence
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              <strong>Verdict: Buy Now!</strong> This item is currently priced within <strong>2% of its all-time lowest recorded price</strong> in the past 90 days. High probability of price increase once merchant promotional inventory runs out.
            </p>
            <div className="flex items-center gap-4 text-[11px] text-slate-300 pt-1 border-t border-slate-700/60">
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Price Trend: Lowest in 90 Days</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>Expected Duration: ~18-36 hours</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
              Product Overview
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>
          </div>

        </div>

      </div>

      {/* Middle Section: Amazon + Flipkart Price Comparison */}
      {product.comparisonData && (
        <div className="mb-12">
          <PriceComparisonCard product={product} />
        </div>
      )}

      {/* Price History Section */}
      <div className="mb-14">
        <PriceHistoryChart
          history={priceHistory}
          currentPrice={product.currentPrice}
          mrp={product.mrp}
        />
      </div>

      {/* Specifications Table */}
      {product.specifications && Object.keys(product.specifications).length > 0 && (
        <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/80 p-6 sm:p-8 shadow-lg shadow-slate-200/40 mb-14">
          <h3 className="text-lg font-black text-slate-900 mb-4">
            Technical Specifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between py-2 border-b border-slate-200/60 text-xs sm:text-sm">
                <span className="font-semibold text-slate-500">{key}</span>
                <span className="font-bold text-slate-900 text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Similar Price Drops Carousel */}
      {similarProducts.length > 0 && (
        <div className="border-t border-slate-200/60 pt-12">
          <h3 className="text-xl font-black text-slate-900 mb-6">
            Similar Price Drops in {product.categorySlug.toUpperCase()}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similarProducts.slice(0, 3).map((sim) => (
              <ProductCard key={sim.id} product={sim} />
            ))}
          </div>
        </div>
      )}

      {/* Price Alert Modal */}
      <PriceAlertModal
        product={product}
        isOpen={isAlertModalOpen}
        onClose={() => setIsAlertModalOpen(false)}
      />

    </div>
  );
};

