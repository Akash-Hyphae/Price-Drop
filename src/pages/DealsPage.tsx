import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { Product, Category } from '../types';
import { getProducts, getCategories } from '../services/productService';
import { Flame, Filter, SlidersHorizontal, ArrowUpDown, X, Check, Search } from 'lucide-react';

export const DealsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Filter States from Query or Local
  const marketplaceParam = (searchParams.get('marketplace') || 'all') as 'all' | 'amazon' | 'flipkart';
  const categoryParam = searchParams.get('category') || 'all';
  const minDropParam = Number(searchParams.get('minDrop') || 0);
  const sortParam = searchParams.get('sort') || 'biggest_drop_percent';
  const priceMaxParam = Number(searchParams.get('maxPrice') || 300000);
  const quickFilter = searchParams.get('filter'); // 'today' | 'biggest' | 'massive'

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [cats, prodList] = await Promise.all([
          getCategories(),
          getProducts({
            marketplace: marketplaceParam !== 'all' ? marketplaceParam : undefined,
            categorySlug: categoryParam !== 'all' ? categoryParam : undefined,
            minPriceDropPercentage: quickFilter === 'massive' ? 30 : minDropParam || undefined,
            todayBestDeal: quickFilter === 'today' ? true : undefined,
            biggestDrop: quickFilter === 'biggest' ? true : undefined,
            maxPrice: priceMaxParam < 300000 ? priceMaxParam : undefined,
            sortBy: sortParam,
            onlyPriceDrops: true,
          }),
        ]);
        setCategories(cats);
        setProducts(prodList);
      } catch (err) {
        console.error('Failed to load deals', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [marketplaceParam, categoryParam, minDropParam, sortParam, priceMaxParam, quickFilter]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all' || value === '0' || !value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  const hasActiveFilters =
    marketplaceParam !== 'all' ||
    categoryParam !== 'all' ||
    minDropParam > 0 ||
    priceMaxParam < 300000 ||
    !!quickFilter;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header Banner */}
      <div className="bg-slate-900/80 backdrop-blur-xl text-white rounded-3xl p-6 sm:p-10 mb-8 shadow-xl border border-slate-700/80 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-blue-500/10 blur-2xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold uppercase tracking-wider mb-3 backdrop-blur-xs">
            <Flame className="w-4 h-4 text-blue-400" />
            <span>Verified Marketplace Drops</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight mb-2">
            🔥 Latest Price Drops
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Real products. Real price changes. Our automated crawler scans Amazon India and Flipkart price feeds to uncover genuine discounts.
          </p>
        </div>
      </div>

      {/* Main Filter & Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block space-y-6">
          <div className="bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-white/80 shadow-lg shadow-slate-200/40 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200/60 pb-4">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                <span>Filters</span>
              </div>
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  Reset All
                </button>
              )}
            </div>

            {/* Marketplace Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Marketplace
              </label>
              <div className="space-y-1.5">
                {[
                  { id: 'all', label: 'All Marketplaces' },
                  { id: 'amazon', label: 'Amazon India' },
                  { id: 'flipkart', label: 'Flipkart' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => updateParam('marketplace', item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors ${
                      marketplaceParam === item.id
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-white/60 text-slate-700 hover:bg-white border border-white/70'
                    }`}
                  >
                    <span>{item.label}</span>
                    {marketplaceParam === item.id && <Check className="w-3.5 h-3.5 text-blue-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Category
              </label>
              <div className="space-y-1">
                <button
                  onClick={() => updateParam('category', 'all')}
                  className={`w-full text-left px-3.5 py-2 text-xs font-medium rounded-xl transition-colors ${
                    categoryParam === 'all'
                      ? 'bg-blue-50/80 text-blue-700 font-bold border border-blue-200/80'
                      : 'text-slate-600 hover:bg-white/80'
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => updateParam('category', cat.slug)}
                    className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-medium rounded-xl transition-colors ${
                      categoryParam === cat.slug
                        ? 'bg-blue-50/80 text-blue-700 font-bold border border-blue-200/80'
                        : 'text-slate-600 hover:bg-white/80'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-slate-400">{cat.productCount}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Minimum Price Drop Percentage */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Minimum Drop %
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { value: '0', label: 'All Drops' },
                  { value: '10', label: '10%+ Drop' },
                  { value: '20', label: '20%+ Drop' },
                  { value: '30', label: '🔥 30%+ Massive' },
                ].map((tier) => (
                  <button
                    key={tier.value}
                    onClick={() => updateParam('minDrop', tier.value)}
                    className={`p-2 text-xs font-semibold rounded-xl border text-center transition-all ${
                      minDropParam.toString() === tier.value
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-white/60 text-slate-700 border-white/80 hover:bg-white'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Maximum Price Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                <span>Max Price</span>
                <span className="text-slate-900 font-extrabold">
                  {priceMaxParam >= 300000 ? 'Any' : `₹${priceMaxParam.toLocaleString('en-IN')}`}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="300000"
                step="5000"
                value={priceMaxParam}
                onChange={(e) => updateParam('maxPrice', e.target.value)}
                className="w-full accent-blue-600"
              />
            </div>

          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Controls Bar: Mobile filter button + Sort Dropdown + Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white/80 shadow-xs">
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsFilterDrawerOpen(true)}
                className="lg:hidden flex items-center gap-1.5 px-3 py-2 bg-white/80 hover:bg-white border border-white/80 rounded-xl text-xs font-bold text-slate-800"
              >
                <Filter className="w-4 h-4 text-blue-600" />
                <span>Filters {hasActiveFilters && '• Active'}</span>
              </button>

              <div className="text-xs sm:text-sm text-slate-600 font-medium">
                Showing <span className="font-bold text-slate-900">{products.length}</span> verified price drops
              </div>
            </div>

            {/* Sort Options */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Sort By:</span>
              <select
                value={sortParam}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="bg-white/80 border border-white/80 text-xs font-bold text-slate-800 rounded-xl py-2 px-3 focus:outline-hidden shadow-2xs"
              >
                <option value="biggest_drop_percent">Biggest % Drop</option>
                <option value="biggest_savings">Biggest ₹ Savings</option>
                <option value="lowest_price">Lowest Price</option>
                <option value="newest">Newest Detected</option>
              </select>
            </div>

          </div>

          {/* Active Filter Chips */}
          {hasActiveFilters && (
            <div className="flex items-center flex-wrap gap-2">
              <span className="text-xs text-slate-400 font-semibold">Active:</span>
              {marketplaceParam !== 'all' && (
                <span className="inline-flex items-center gap-1 text-xs bg-white/80 border border-white/80 text-slate-800 font-semibold px-3 py-1 rounded-full backdrop-blur-xs shadow-2xs">
                  Marketplace: {marketplaceParam}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateParam('marketplace', 'all')} />
                </span>
              )}
              {categoryParam !== 'all' && (
                <span className="inline-flex items-center gap-1 text-xs bg-white/80 border border-white/80 text-slate-800 font-semibold px-3 py-1 rounded-full backdrop-blur-xs shadow-2xs">
                  Category: {categoryParam}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateParam('category', 'all')} />
                </span>
              )}
              {minDropParam > 0 && (
                <span className="inline-flex items-center gap-1 text-xs bg-blue-50 border border-blue-200 text-blue-800 font-semibold px-3 py-1 rounded-full shadow-2xs">
                  Drop &gt;= {minDropParam}%
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateParam('minDrop', '0')} />
                </span>
              )}
              {quickFilter && (
                <span className="inline-flex items-center gap-1 text-xs bg-amber-50 border border-amber-200 text-amber-800 font-semibold px-3 py-1 rounded-full shadow-2xs">
                  Tag: {quickFilter}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateParam('filter', '')} />
                </span>
              )}
            </div>
          )}

          {/* Product Grid / Empty State */}
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white/70 backdrop-blur-md rounded-3xl p-12 text-center border border-white/80 shadow-lg shadow-slate-200/40 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center text-2xl shadow-xs">
                🔍
              </div>
              <h3 className="text-lg font-bold text-slate-900">No price drops found</h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                Try reducing your minimum discount filter or selecting another marketplace category.
              </p>
              <button
                onClick={clearAllFilters}
                className="mt-2 inline-flex items-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-full shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </div>

      </div>

      {/* Mobile Filter Drawer */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs lg:hidden">
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 max-h-[85vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900">Filter Price Drops</h3>
              <button onClick={() => setIsFilterDrawerOpen(false)} className="p-1 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Marketplace */}
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase mb-2 block">Marketplace</label>
              <div className="grid grid-cols-3 gap-1.5">
                {['all', 'amazon', 'flipkart'].map((m) => (
                  <button
                    key={m}
                    onClick={() => updateParam('marketplace', m)}
                    className={`py-2 text-xs font-bold rounded-xl border ${
                      marketplaceParam === m ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700'
                    }`}
                  >
                    {m.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase mb-2 block">Category</label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => updateParam('category', 'all')}
                  className={`p-2 text-xs font-semibold rounded-xl border text-left ${
                    categoryParam === 'all' ? 'bg-blue-50 border-blue-300 text-blue-700' : 'bg-slate-50'
                  }`}
                >
                  All
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => updateParam('category', c.slug)}
                    className={`p-2 text-xs font-semibold rounded-xl border text-left truncate ${
                      categoryParam === c.slug ? 'bg-blue-50 border-blue-300 text-blue-700' : 'bg-slate-50'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setIsFilterDrawerOpen(false)}
              className="w-full py-3 bg-blue-600 text-white font-bold text-sm rounded-full shadow-md"
            >
              Show {products.length} Deals
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
