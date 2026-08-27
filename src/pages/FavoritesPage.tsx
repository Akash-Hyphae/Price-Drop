import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { getProductById } from '../services/productService';
import { Heart, Flame, ArrowRight } from 'lucide-react';

export const FavoritesPage: React.FC = () => {
  const { favorites } = useApp();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavs = async () => {
      setLoading(true);
      try {
        const list: Product[] = [];
        for (const id of favorites) {
          const item = await getProductById(id);
          if (item) list.push(item);
        }
        setProducts(list);
      } catch (err) {
        console.error('Failed to load favorites', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFavs();
  }, [favorites]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Saved Price Drops
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Products you are watching for upcoming discounts and deals
          </p>
        </div>

        <span className="text-xs font-bold bg-white/70 backdrop-blur-xs text-slate-700 border border-white/80 px-3.5 py-1.5 rounded-full shadow-2xs">
          {favorites.length} Saved
        </span>
      </div>

      {/* Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-12 text-center border border-white/80 shadow-lg shadow-slate-200/40 space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 mx-auto flex items-center justify-center shadow-xs">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No Saved Deals Yet</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Click the heart icon on any product card or detail page to track it here.
          </p>
          <Link
            to="/deals"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full shadow-md transition-colors"
          >
            <Flame className="w-4 h-4" />
            <span>Discover Price Drops</span>
          </Link>
        </div>
      )}

    </div>
  );
};
