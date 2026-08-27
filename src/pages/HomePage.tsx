import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { ProductCard } from '../components/ProductCard';
import { DealsCarousel } from '../components/DealsCarousel';
import { HowItWorks } from '../components/HowItWorks';
import { LiveDealScanner } from '../components/LiveDealScanner';
import { Product, Category } from '../types';
import { getProducts, getCategories } from '../services/productService';
import { Flame, Sparkles, Smartphone, Shirt, Home, ArrowRight, ShieldCheck, Zap, TrendingDown } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [biggestDrops, setBiggestDrops] = useState<Product[]>([]);
  const [todayBestDeals, setTodayBestDeals] = useState<Product[]>([]);
  const [electronics, setElectronics] = useState<Product[]>([]);
  const [fashion, setFashion] = useState<Product[]>([]);
  const [homeKitchen, setHomeKitchen] = useState<Product[]>([]);
  const [recentlyDropped, setRecentlyDropped] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [allDrops, allDeals, elecList, fashList, homeList, recentList, catList] =
          await Promise.all([
            getProducts({ biggestDrop: true, limit: 6, sortBy: 'biggest_drop_percent' }),
            getProducts({ todayBestDeal: true, limit: 6, sortBy: 'biggest_savings' }),
            getProducts({ categorySlug: 'electronics', limit: 8 }),
            getProducts({ categorySlug: 'fashion', limit: 8 }),
            getProducts({ categorySlug: 'home-kitchen', limit: 8 }),
            getProducts({ onlyPriceDrops: true, limit: 8, sortBy: 'newest' }),
            getCategories(),
          ]);

        setBiggestDrops(allDrops);
        setTodayBestDeals(allDeals);
        setElectronics(elecList);
        setFashion(fashList);
        setHomeKitchen(homeList);
        setRecentlyDropped(recentList);
        setCategories(catList);
      } catch (err) {
        console.error('Failed to load homepage data', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="space-y-10 pb-16">
      
      {/* 1. Hero Section */}
      <HeroSection />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        
        {/* Real-time Scanner & URL Analyzer Tool */}
        <LiveDealScanner />

        {/* 2. Section 1: 🔥 Biggest Price Drops (Responsive Grid) */}
        <section id="biggest-price-drops" className="scroll-mt-24">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-full bg-blue-100 text-blue-600">
                  <Flame className="w-5 h-5 text-red-500" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Biggest Price Drops
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                See products with the largest recent price reductions across Amazon and Flipkart.
              </p>
            </div>

            <Link
              to="/deals?filter=biggest"
              className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group"
            >
              <span>Explore All Drops</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {biggestDrops.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* 3. Section 2: ⚡ Today's Best Deals */}
        <section id="todays-best-deals" className="scroll-mt-24">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-full bg-amber-100 text-amber-600">
                  <Sparkles className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Today's Best Deals
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                High-quality verified deals ranked by percentage drop, total money saved, and recency.
              </p>
            </div>

            <Link
              to="/deals?filter=today"
              className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group"
            >
              <span>View All Best Deals</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {todayBestDeals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* 4. Section 3: 📱 Electronics (Horizontal Carousel) */}
        <DealsCarousel
          title="Electronics"
          icon={<Smartphone className="w-6 h-6 text-indigo-600" />}
          subtitle="Smartphones, laptops, noise-cancelling headphones, TVs and gadgets"
          products={electronics}
          categorySlug="electronics"
        />

        {/* 5. Section 4: 👕 Fashion (Horizontal Carousel) */}
        <DealsCarousel
          title="Fashion & Lifestyle"
          icon={<Shirt className="w-6 h-6 text-pink-600" />}
          subtitle="Sneakers, premium watches, branded denim, jackets & accessories"
          products={fashion}
          categorySlug="fashion"
        />

        {/* 6. Section 5: 🏠 Home & Kitchen (Horizontal Carousel) */}
        <DealsCarousel
          title="Home & Kitchen"
          icon={<Home className="w-6 h-6 text-amber-600" />}
          subtitle="Air fryers, smart vacuums, stainless cookware & appliances"
          products={homeKitchen}
          categorySlug="home-kitchen"
        />

        {/* 7. Section 6: 🔥 Recently Dropped */}
        <section id="recently-dropped" className="scroll-mt-24">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-full bg-blue-100 text-blue-600">
                  <TrendingDown className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Recently Dropped
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Latest price decreases detected by our automated marketplace crawlers.
              </p>
            </div>

            <Link
              to="/deals"
              className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group"
            >
              <span>See Feed</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {recentlyDropped.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* 8. Browse All Categories Section */}
        <section className="bg-white/60 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/80 shadow-lg shadow-slate-200/40">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-1">
                Browse All Categories
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Explore price drops organized by your favorite shopping segments
              </p>
            </div>
            <Link
              to="/categories"
              className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 bg-blue-50/80 px-3.5 py-1.5 rounded-full border border-blue-100/60"
            >
              <span>All ({categories.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="group flex flex-col p-4 bg-white/80 hover:bg-white backdrop-blur-xs rounded-2xl border border-white/80 hover:border-blue-200 shadow-sm hover:shadow-md transition-all text-center"
              >
                <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white text-blue-600 flex items-center justify-center font-bold text-xl mb-3 transition-colors">
                  {cat.slug === 'electronics' && '📱'}
                  {cat.slug === 'fashion' && '👕'}
                  {cat.slug === 'home-kitchen' && '🏠'}
                  {cat.slug === 'beauty' && '✨'}
                  {cat.slug === 'sports' && '⚡'}
                  {cat.slug === 'books' && '📚'}
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {cat.name}
                </h3>
                <span className="text-[11px] text-slate-400 mt-0.5">
                  {cat.productCount}+ Drops
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 9. How PriceDrop Works */}
        <HowItWorks />

      </div>
    </div>
  );
};
