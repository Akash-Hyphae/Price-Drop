import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../types';
import { getCategories } from '../services/productService';
import { Layers, ArrowRight, Sparkles, Smartphone, Shirt, Home, Activity, BookOpen } from 'lucide-react';

export const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  const getCategoryIcon = (slug: string) => {
    switch (slug) {
      case 'electronics':
        return <Smartphone className="w-6 h-6 text-indigo-500" />;
      case 'fashion':
        return <Shirt className="w-6 h-6 text-pink-500" />;
      case 'home-kitchen':
        return <Home className="w-6 h-6 text-amber-500" />;
      case 'beauty':
        return <Sparkles className="w-6 h-6 text-emerald-500" />;
      case 'sports':
        return <Activity className="w-6 h-6 text-cyan-500" />;
      case 'books':
        return <BookOpen className="w-6 h-6 text-purple-500" />;
      default:
        return <Layers className="w-6 h-6 text-slate-500" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header */}
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
          <Layers className="w-3.5 h-3.5 text-blue-600" />
          <span>Category Directory</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
          Explore Product Categories
        </h1>
        <p className="text-sm text-slate-600">
          Discover vetted price drops organized across major Indian shopping departments.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/80 p-6 shadow-lg shadow-slate-200/40 hover:shadow-xl hover:bg-white/85 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3.5 rounded-2xl bg-white/80 border border-white group-hover:scale-110 transition-transform shadow-xs">
                  {getCategoryIcon(category.slug)}
                </div>
                <span className="text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1 rounded-full">
                  {category.productCount}+ Drops
                </span>
              </div>

              <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                {category.name}
              </h2>
              <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                {category.description}
              </p>

              {/* Subcategories Pills */}
              <div className="mb-6">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Popular Subcategories
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.subcategories.slice(0, 6).map((sub) => (
                    <Link
                      key={sub}
                      to={`/category/${category.slug}?sub=${encodeURIComponent(sub)}`}
                      className="text-xs bg-white/60 hover:bg-blue-50 hover:text-blue-600 border border-white/80 px-3 py-1 rounded-full text-slate-600 font-medium transition-colors"
                    >
                      {sub}
                    </Link>
                  ))}
                  {category.subcategories.length > 6 && (
                    <span className="text-xs text-slate-400 self-center px-1">
                      +{category.subcategories.length - 6} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Link CTA */}
            <Link
              to={`/category/${category.slug}`}
              className="w-full py-3 bg-white/80 hover:bg-blue-600 hover:text-white border border-white/90 text-slate-800 text-xs font-bold rounded-full transition-all flex items-center justify-center gap-2 shadow-xs group-hover:bg-blue-600 group-hover:text-white"
            >
              <span>Explore {category.name} Deals</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
};
