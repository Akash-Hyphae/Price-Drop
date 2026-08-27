import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { getProducts } from '../services/productService';
import { Search, SlidersHorizontal, Flame, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { recentSearches, addRecentSearch } = useApp();

  const [searchInput, setSearchInput] = useState(query);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [marketplace, setMarketplace] = useState<'all' | 'amazon' | 'flipkart'>('all');

  useEffect(() => {
    setSearchInput(query);
    if (!query.trim()) {
      setProducts([]);
      return;
    }

    const doSearch = async () => {
      setLoading(true);
      try {
        const results = await getProducts({
          searchQuery: query,
          marketplace: marketplace !== 'all' ? marketplace : undefined,
        });
        setProducts(results);
      } catch (err) {
        console.error('Search failed', err);
      } finally {
        setLoading(false);
      }
    };

    doSearch();
  }, [query, marketplace]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      addRecentSearch(searchInput.trim());
      setSearchParams({ q: searchInput.trim() });
    }
  };

  const handleQuickKeyword = (kw: string) => {
    setSearchInput(kw);
    addRecentSearch(kw);
    setSearchParams({ q: kw });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Search Header Bar */}
      <div className="max-w-3xl mx-auto mb-10 text-center">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
          Search Price Drops
        </h1>

        <form onSubmit={handleFormSubmit} className="relative flex items-center shadow-lg shadow-slate-200/50 rounded-full mb-4">
          <Search className="w-5 h-5 text-slate-400 absolute left-4" />
          <input
            type="text"
            placeholder="Search products by name, brand, or model..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-12 pr-28 py-4 bg-white/80 backdrop-blur-md border border-white/80 rounded-full text-sm sm:text-base text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
          <button
            type="submit"
            className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-full transition-all shadow-xs"
          >
            Search
          </button>
        </form>

        {/* Recent Searches / Suggestions */}
        {recentSearches.length > 0 && (
          <div className="flex items-center justify-center flex-wrap gap-1.5 text-xs text-slate-500">
            <span className="font-semibold text-slate-400">Recent:</span>
            {recentSearches.map((term) => (
              <button
                key={term}
                onClick={() => handleQuickKeyword(term)}
                className="bg-white/70 hover:bg-white backdrop-blur-xs border border-white/80 text-slate-700 px-3 py-1 rounded-full transition-colors font-medium shadow-2xs"
              >
                {term}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Marketplace Filter Pills */}
      {query && (
        <div className="flex items-center justify-between flex-wrap gap-4 bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white/80 mb-8 shadow-xs">
          <div className="text-xs sm:text-sm text-slate-600 font-medium">
            Results for "<span className="font-bold text-slate-900">{query}</span>" ({products.length} found)
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Marketplace:</span>
            <div className="flex gap-1 bg-white/60 p-1 rounded-full border border-white/80">
              {(['all', 'amazon', 'flipkart'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMarketplace(m)}
                  className={`px-3 py-1 text-xs font-bold rounded-full transition-colors capitalize ${
                    marketplace === m
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : query && !loading ? (
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-12 text-center border border-white/80 shadow-lg shadow-slate-200/40 space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center text-3xl shadow-xs">
            📦
          </div>
          <h3 className="text-lg font-bold text-slate-900">No matching price drops</h3>
          <p className="text-xs text-slate-500">
            We couldn't find any recorded price drops for "{query}". Try searching for broader terms like "iPhone", "Sony", or "Laptop".
          </p>
          <div className="flex justify-center gap-2 pt-2">
            {['Apple', 'Samsung', 'Nike', 'Sony'].map((sug) => (
              <button
                key={sug}
                onClick={() => handleQuickKeyword(sug)}
                className="text-xs bg-white/80 hover:bg-blue-50 hover:text-blue-600 border border-white/80 px-3 py-1.5 rounded-full font-semibold text-slate-700 shadow-2xs transition-colors"
              >
                {sug}
              </button>
            ))}
          </div>
        </div>
      ) : !query ? (
        <div className="text-center py-16 text-slate-400">
          <Flame className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <p className="text-sm font-medium">Type a product name above to discover verified deals.</p>
        </div>
      ) : null}

    </div>
  );
};
