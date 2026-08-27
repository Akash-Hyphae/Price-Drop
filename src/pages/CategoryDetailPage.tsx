import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { Product, Category } from '../types';
import { getCategoryBySlug, getProducts } from '../services/productService';
import { Search, Filter, ArrowUpDown, ChevronRight, SlidersHorizontal, Check, X } from 'lucide-react';

export const CategoryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter params
  const activeSubcategory = searchParams.get('sub') || '';
  const searchWithin = searchParams.get('q') || '';
  const marketplace = (searchParams.get('marketplace') || 'all') as 'all' | 'amazon' | 'flipkart';
  const priceBracket = searchParams.get('priceBracket') || 'all';
  const minDrop = Number(searchParams.get('minDrop') || 0);
  const sortBy = searchParams.get('sort') || 'biggest_drop_percent';

  useEffect(() => {
    const fetchData = async () => {
      if (!slug) return;
      setLoading(true);
      try {
        const cat = await getCategoryBySlug(slug);
        setCategory(cat || null);

        let minPrice: number | undefined;
        let maxPrice: number | undefined;

        if (priceBracket === 'under5k') {
          maxPrice = 5000;
        } else if (priceBracket === '5k-10k') {
          minPrice = 5000;
          maxPrice = 10000;
        } else if (priceBracket === '10k-25k') {
          minPrice = 10000;
          maxPrice = 25000;
        } else if (priceBracket === 'above25k') {
          minPrice = 25000;
        }

        const prodList = await getProducts({
          categorySlug: slug,
          marketplace: marketplace !== 'all' ? marketplace : undefined,
          minPriceDropPercentage: minDrop || undefined,
          minPrice,
          maxPrice,
          searchQuery: searchWithin || undefined,
          sortBy,
        });

        // Filter by subcategory if active
        let filtered = prodList;
        if (activeSubcategory) {
          filtered = filtered.filter(
            (p) => p.subcategory.toLowerCase() === activeSubcategory.toLowerCase()
          );
        }

        setProducts(filtered);
      } catch (err) {
        console.error('Failed to load category deals', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug, activeSubcategory, searchWithin, marketplace, priceBracket, minDrop, sortBy]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all' || value === '0' || !value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const handleSubcategoryToggle = (sub: string) => {
    if (activeSubcategory === sub) {
      updateParam('sub', '');
    } else {
      updateParam('sub', sub);
    }
  };

  if (!category && !loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Category Not Found</h2>
        <p className="text-slate-500 mb-6">The category you requested could not be located.</p>
        <Link to="/categories" className="px-5 py-2.5 bg-rose-600 text-white rounded-xl font-bold text-sm">
          Back to Categories
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
        <Link to="/" className="hover:text-slate-900">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/categories" className="hover:text-slate-900">Categories</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-bold text-slate-900">{category?.name}</span>
      </nav>

      {/* Category Header Banner */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/80 shadow-lg shadow-slate-200/40 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
              {category?.name} Deals & Price Drops
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl">
              {category?.description}
            </p>
          </div>

          {/* Search within Category Input */}
          <div className="w-full md:w-80">
            <div className="relative">
              <input
                type="text"
                placeholder={`Search within ${category?.name}...`}
                value={searchWithin}
                onChange={(e) => updateParam('q', e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-white/70 backdrop-blur-xs border border-white/80 rounded-full focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 shadow-2xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Subcategories Horizontal Scroll Row */}
        {category?.subcategories && (
          <div className="flex items-center gap-2 overflow-x-auto pt-6 pb-1 border-t border-slate-200/60 mt-6 no-scrollbar">
            <button
              onClick={() => updateParam('sub', '')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-colors ${
                !activeSubcategory
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white/60 text-slate-700 hover:bg-white border border-white/80'
              }`}
            >
              All {category.name}
            </button>
            {category.subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => handleSubcategoryToggle(sub)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-colors ${
                  activeSubcategory === sub
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white/60 text-slate-700 hover:bg-white border border-white/80'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filter Chips & Sorting Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filters */}
        <aside className="space-y-6">
          <div className="bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-white/80 shadow-lg shadow-slate-200/40 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                <span>Filters</span>
              </div>
            </div>

            {/* Marketplace */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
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
                      marketplace === item.id
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-white/60 text-slate-700 hover:bg-white border border-white/70'
                    }`}
                  >
                    <span>{item.label}</span>
                    {marketplace === item.id && <Check className="w-3.5 h-3.5 text-blue-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Brackets (Section #12) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Price
              </label>
              <div className="space-y-1">
                {[
                  { id: 'all', label: 'Any Price' },
                  { id: 'under5k', label: '₹0 - ₹5,000' },
                  { id: '5k-10k', label: '₹5,000 - ₹10,000' },
                  { id: '10k-25k', label: '₹10,000 - ₹25,000' },
                  { id: 'above25k', label: '₹25,000+' },
                ].map((bracket) => (
                  <button
                    key={bracket.id}
                    onClick={() => updateParam('priceBracket', bracket.id)}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium rounded-xl transition-colors ${
                      priceBracket === bracket.id
                        ? 'bg-blue-50/80 text-blue-700 font-bold border border-blue-200/80'
                        : 'text-slate-600 hover:bg-white/80'
                    }`}
                  >
                    {bracket.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Drop % */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Price Drop
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { value: '0', label: 'All' },
                  { value: '5', label: '5%+' },
                  { value: '10', label: '10%+' },
                  { value: '20', label: '20%+' },
                  { value: '30', label: '30%+' },
                ].map((tier) => (
                  <button
                    key={tier.value}
                    onClick={() => updateParam('minDrop', tier.value)}
                    className={`p-2 text-xs font-semibold rounded-xl border text-center transition-all ${
                      minDrop.toString() === tier.value
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-white/60 text-slate-700 border-white/80 hover:bg-white'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          
          <div className="flex items-center justify-between bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white/80 shadow-xs">
            <div className="text-xs sm:text-sm text-slate-600 font-medium">
              Showing <span className="font-bold text-slate-900">{products.length}</span> products in {category?.name}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="bg-white/80 border border-white/80 text-xs font-bold text-slate-800 rounded-xl py-2 px-3 focus:outline-hidden shadow-2xs"
              >
                <option value="biggest_drop_percent">Biggest Price Drop</option>
                <option value="biggest_savings">Biggest Savings</option>
                <option value="lowest_price">Lowest Price</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
              <p className="text-slate-500 text-sm">No price drops found matching these filters.</p>
              <button
                onClick={() => setSearchParams({})}
                className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
