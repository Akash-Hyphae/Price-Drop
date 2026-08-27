import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Flame, ArrowRight, Layers, TrendingDown, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HeroSection: React.FC = () => {
  const [searchVal, setSearchVal] = useState('');
  const { addRecentSearch } = useApp();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      addRecentSearch(searchVal.trim());
      navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  const handlePillClick = (keyword: string) => {
    addRecentSearch(keyword);
    navigate(`/search?q=${encodeURIComponent(keyword)}`);
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
        
        {/* Deal Ticker Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-5 shadow-xs animate-in fade-in slide-in-from-top-2 duration-300">
          <Flame className="w-4 h-4 text-red-500 animate-pulse" />
          <span>Real-Time Price Drop Detection Engine</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] mb-4">
          Catch the Drop. <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-rose-500">
            Grab the Deal.
          </span>
        </h1>

        {/* Supporting Subtitle */}
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
          Find real price drops across <span className="font-semibold text-slate-900">Amazon India</span> and <span className="font-semibold text-slate-900">Flipkart</span>. When prices decrease, our engine detects them instantly.
        </p>

        {/* Hero Search Bar */}
        <div className="max-w-2xl mx-auto mb-6">
          <form onSubmit={handleSearch} className="relative flex items-center shadow-lg shadow-slate-200/50 rounded-full bg-white/80 backdrop-blur-md border border-white/90 p-1.5">
            <div className="absolute left-4 text-slate-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Search for products (e.g. iPhone, Sony Headphones, Laptop)..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full pl-12 pr-32 py-3.5 bg-transparent border-0 rounded-full text-sm sm:text-base text-slate-900 focus:outline-hidden placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-full transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5"
            >
              <span>Search</span>
              <ArrowRight className="w-4 h-4 hidden sm:inline" />
            </button>
          </form>
        </div>

        {/* Example Search Chips */}
        <div className="flex items-center justify-center flex-wrap gap-2 text-xs text-slate-500 mb-8">
          <span className="font-medium text-slate-400">Examples:</span>
          {['iPhone', 'Laptop', 'Nike Shoes', 'Headphones', 'TV'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handlePillClick(item)}
              className="bg-white/60 hover:bg-white/90 backdrop-blur-xs hover:text-blue-600 border border-white/80 px-3.5 py-1 rounded-full text-slate-700 font-medium transition-colors shadow-2xs"
            >
              {item}
            </button>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            to="/deals"
            id="hero-explore-drops-btn"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-blue-600 text-white font-bold text-sm sm:text-base py-3.5 px-8 rounded-full transition-all shadow-lg shadow-slate-900/10 active:scale-95"
          >
            <Flame className="w-5 h-5 text-red-500" />
            <span>Explore Price Drops</span>
          </Link>

          <Link
            to="/categories"
            id="hero-browse-categories-btn"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/70 hover:bg-white/90 backdrop-blur-md border border-white/80 text-slate-800 font-bold text-sm sm:text-base py-3.5 px-8 rounded-full transition-all shadow-md shadow-slate-200/40 active:scale-95"
          >
            <Layers className="w-5 h-5 text-slate-600" />
            <span>Browse Categories</span>
          </Link>
        </div>

      </div>
    </section>
  );
};
