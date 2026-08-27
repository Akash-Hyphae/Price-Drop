import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Heart, Menu, X, ArrowDown, Flame, Sparkles, Layers, Bell, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';

export const Navbar: React.FC = () => {
  const { favorites, addRecentSearch, recentSearches } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      addRecentSearch(searchQuery.trim());
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchFocused(false);
      setIsMobileMenuOpen(false);
    }
  };

  const handleQuickTagClick = (tag: string) => {
    setSearchQuery(tag);
    addRecentSearch(tag);
    navigate(`/search?q=${encodeURIComponent(tag)}`);
    setIsSearchFocused(false);
    setIsMobileMenuOpen(false);
  };

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-md border-b border-white/40 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0" id="brand-logo">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex flex-col items-center justify-center font-bold tracking-tight shadow-md shadow-blue-500/20 group-hover:bg-blue-700 transition-colors">
              <ArrowDown className="w-4 h-4 text-white stroke-[3] -mb-1 animate-bounce" />
              <span className="text-[9px] uppercase tracking-wider font-extrabold">DROP</span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 leading-none">
                Price<span className="text-blue-600">Drop</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wide">
                Amazon & Flipkart Deals
              </span>
            </div>
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            <Link
              to="/deals"
              className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-1.5 ${
                location.pathname === '/deals'
                  ? 'text-blue-600 bg-blue-50/80 border border-blue-200/50 shadow-xs'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-white/60'
              }`}
            >
              <Flame className="w-4 h-4 text-red-500" />
              <span>Price Drops</span>
            </Link>

            <Link
              to="/deals?filter=today"
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                location.pathname === '/deals' && location.search.includes('today')
                  ? 'text-blue-600 bg-blue-50/80 border border-blue-200/50 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-white/60'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Best Deals</span>
            </Link>

            <Link
              to="/categories"
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                location.pathname.startsWith('/categories') || location.pathname.startsWith('/category')
                  ? 'text-blue-600 bg-blue-50/80 border border-blue-200/50 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-white/60'
              }`}
            >
              <Layers className="w-4 h-4 text-slate-500" />
              <span>Categories</span>
            </Link>
          </nav>

          {/* Search Bar (Desktop) */}
          <div ref={searchContainerRef} className="hidden md:block flex-1 max-w-md relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                id="desktop-search-input"
                placeholder="Search products across Amazon & Flipkart..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100/60 backdrop-blur-xs border border-slate-200/80 rounded-full focus:bg-white/90 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </form>

            {/* Live Search Quick Suggestion Dropdown */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white/90 backdrop-blur-xl rounded-2xl border border-white/80 shadow-xl p-4 z-50 animate-in fade-in-50 zoom-in-95">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Popular Price Drop Searches
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {['iPhone', 'Laptop', 'Nike Shoes', 'Sony Headphones', 'OLED TV', 'Air Fryer'].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleQuickTagClick(tag)}
                      className="text-xs bg-slate-100/80 hover:bg-blue-50 hover:text-blue-600 px-3 py-1 rounded-full text-slate-700 font-medium transition-colors border border-slate-200/50"
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                {recentSearches.length > 0 && (
                  <>
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 border-t border-slate-100 pt-2">
                      Recent
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {recentSearches.slice(0, 5).map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => handleQuickTagClick(q)}
                          className="text-xs bg-slate-100/60 hover:bg-slate-200/80 px-3 py-1 rounded-full text-slate-600 transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right Action Icons (Desktop & Mobile Header) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Favorites Link */}
            <Link
              to="/favorites"
              id="nav-favorites-link"
              aria-label="Favorites"
              className="relative p-2 sm:px-3 sm:py-2 text-slate-700 hover:text-red-600 hover:bg-white/80 rounded-full transition-colors flex items-center gap-1.5 text-sm font-semibold border border-transparent hover:border-white"
            >
              <Heart className="w-4 h-4 text-red-500 fill-red-500/20" />
              <span className="hidden sm:inline">Favorites</span>
              {favorites.length > 0 && (
                <span className="bg-red-500 text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full shadow-xs">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Price Alerts Link */}
            <Link
              to="/alerts"
              id="nav-alerts-link"
              aria-label="Price Alerts"
              className="hidden sm:flex p-2 text-slate-700 hover:text-blue-600 hover:bg-white/80 rounded-full transition-colors items-center border border-transparent hover:border-white"
            >
              <Bell className="w-4 h-4" />
            </Link>

            {/* Login / Profile */}
            <Link
              to="/login"
              id="nav-login-btn"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded-full transition-all shadow-md shadow-blue-500/20 active:scale-95"
            >
              Login
            </Link>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-white/80 rounded-full lg:hidden"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Row (When on mobile screens) */}
        <div className="pb-3 md:hidden">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              id="mobile-search-input"
              placeholder="Search products across Amazon & Flipkart..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100/70 backdrop-blur-xs border border-slate-200/80 rounded-full focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </form>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-white/40 bg-white/90 backdrop-blur-xl px-4 pt-4 pb-8 space-y-4 shadow-xl">
          <div className="space-y-1">
            <Link
              to="/deals"
              className="flex items-center gap-3 px-3 py-2.5 rounded-2xl font-semibold text-slate-900 hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              <Flame className="w-5 h-5 text-red-500" />
              <span>🔥 Latest Price Drops</span>
            </Link>
            <Link
              to="/deals?filter=today"
              className="flex items-center gap-3 px-3 py-2.5 rounded-2xl font-medium text-slate-700 hover:bg-slate-100/80 transition-colors"
            >
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>⚡ Today's Best Deals</span>
            </Link>
            <Link
              to="/categories"
              className="flex items-center gap-3 px-3 py-2.5 rounded-2xl font-medium text-slate-700 hover:bg-slate-100/80 transition-colors"
            >
              <Layers className="w-5 h-5 text-slate-500" />
              <span>Browse Categories</span>
            </Link>
            <Link
              to="/alerts"
              className="flex items-center gap-3 px-3 py-2.5 rounded-2xl font-medium text-slate-700 hover:bg-slate-100/80 transition-colors"
            >
              <Bell className="w-5 h-5 text-slate-500" />
              <span>Price Alerts</span>
            </Link>
            <Link
              to="/favorites"
              className="flex items-center gap-3 px-3 py-2.5 rounded-2xl font-medium text-slate-700 hover:bg-slate-100/80 transition-colors"
            >
              <Heart className="w-5 h-5 text-red-500" />
              <span>Saved Favorites ({favorites.length})</span>
            </Link>
          </div>

          <div className="border-t border-slate-200/60 pt-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">
              Top Categories
            </div>
            <div className="grid grid-cols-2 gap-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  className="px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-white/80 hover:text-slate-900 transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-200/60 pt-3 text-xs text-slate-500 space-y-1 px-3">
            <div className="flex gap-4">
              <Link to="/about" className="hover:text-slate-900">About</Link>
              <Link to="/affiliate-disclosure" className="hover:text-slate-900">Affiliate Disclosure</Link>
              <Link to="/contact" className="hover:text-slate-900">Contact</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
