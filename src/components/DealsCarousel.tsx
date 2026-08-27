import React, { useRef } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DealsCarouselProps {
  title: string;
  icon?: React.ReactNode;
  subtitle?: string;
  products: Product[];
  categorySlug?: string;
  viewAllLink?: string;
}

export const DealsCarousel: React.FC<DealsCarouselProps> = ({
  title,
  icon,
  subtitle,
  products,
  categorySlug,
  viewAllLink,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!products || products.length === 0) return null;

  const targetLink = viewAllLink || (categorySlug ? `/category/${categorySlug}` : '/deals');

  return (
    <div className="my-10">
      
      {/* Section Header */}
      <div className="flex items-end justify-between mb-4 px-1">
        <div>
          <div className="flex items-center gap-2">
            {icon && <span className="text-xl sm:text-2xl">{icon}</span>}
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{subtitle}</p>
          )}
        </div>

        {/* Carousel Navigation Buttons & View All */}
        <div className="flex items-center gap-3">
          <Link
            to={targetLink}
            className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group bg-blue-50/70 border border-blue-100/60 px-3 py-1.5 rounded-full backdrop-blur-xs"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <div className="hidden sm:flex items-center gap-1.5">
            <button
              onClick={() => scroll('left')}
              className="p-2 rounded-full bg-white/70 hover:bg-white backdrop-blur-md border border-white/80 text-slate-700 transition-all shadow-xs"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 rounded-full bg-white/70 hover:bg-white backdrop-blur-md border border-white/80 text-slate-700 transition-all shadow-xs"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 pt-1 px-1 no-scrollbar snap-x snap-mandatory scroll-smooth"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[260px] sm:w-[290px] flex-shrink-0 snap-start"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

    </div>
  );
};
