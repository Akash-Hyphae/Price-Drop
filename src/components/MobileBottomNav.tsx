import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Flame, Layers, Heart, Bell, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();
  const { favorites } = useApp();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Drops', path: '/deals', icon: Flame, isHot: true },
    { label: 'Categories', path: '/categories', icon: Layers },
    {
      label: 'Favorites',
      path: '/favorites',
      icon: Heart,
      badge: favorites.length > 0 ? favorites.length : undefined,
    },
    { label: 'Alerts', path: '/alerts', icon: Bell },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-t border-white/60 py-1.5 px-3 lg:hidden shadow-lg">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path);

          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-full transition-all relative ${
                isActive
                  ? 'text-blue-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-900 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2.5 bg-red-500 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
