import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, PriceAlert } from '../types';
import { recordAffiliateClick } from '../services/affiliateService';

interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'alert';
  message: string;
}

interface AppContextType {
  favorites: string[]; // product IDs
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  alerts: PriceAlert[];
  addAlert: (productId: string, targetPrice?: number, targetPercentage?: number) => void;
  removeAlert: (alertId: string) => void;
  activeRedirectProduct: Product | null;
  openAffiliateRedirect: (product: Product) => void;
  closeAffiliateRedirect: () => void;
  toasts: ToastMessage[];
  addToast: (message: string, type?: 'success' | 'info' | 'alert') => void;
  removeToast: (id: string) => void;
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pricedrop_favorites');
      return saved ? JSON.parse(saved) : ['prod-sony-wh1000xm5', 'prod-airpods-pro-2'];
    } catch {
      return ['prod-sony-wh1000xm5', 'prod-airpods-pro-2'];
    }
  });

  const [alerts, setAlerts] = useState<PriceAlert[]>(() => {
    try {
      const saved = localStorage.getItem('pricedrop_alerts');
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: 'alt-1',
              userId: 'guest-user',
              productId: 'prod-samsung-s24-ultra',
              productTitle: 'Samsung Galaxy S24 Ultra 5G',
              productImage: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700&auto=format&fit=crop&q=80',
              source: 'amazon',
              currentPrice: 109999,
              targetPrice: 99999,
              isActive: true,
              createdAt: '2026-08-25T10:00:00Z',
            },
          ];
    } catch {
      return [];
    }
  });

  const [activeRedirectProduct, setActiveRedirectProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pricedrop_recent_searches');
      return saved ? JSON.parse(saved) : ['AirPods', 'Sony Headphones', 'Laptop', 'OLED TV'];
    } catch {
      return ['AirPods', 'Sony Headphones', 'Laptop', 'OLED TV'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('pricedrop_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('pricedrop_alerts', JSON.stringify(alerts));
    } catch (e) {
      console.error(e);
    }
  }, [alerts]);

  useEffect(() => {
    try {
      localStorage.setItem('pricedrop_recent_searches', JSON.stringify(recentSearches));
    } catch (e) {
      console.error(e);
    }
  }, [recentSearches]);

  const addToast = (message: string, type: 'success' | 'info' | 'alert' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast('Removed from saved deals', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        addToast('Saved to your favorites ❤️', 'success');
        return [...prev, productId];
      }
    });
  };

  const isFavorite = (productId: string) => favorites.includes(productId);

  const addAlert = (productId: string, targetPrice?: number, targetPercentage?: number) => {
    const newAlert: PriceAlert = {
      id: `alt-${Date.now()}`,
      userId: 'guest-user',
      productId,
      productTitle: 'Selected Product',
      productImage: '',
      source: 'amazon',
      currentPrice: 0,
      targetPrice,
      targetPercentage,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    setAlerts((prev) => [newAlert, ...prev]);
    addToast('Price drop alert created! We will notify you when price hits target.', 'success');
  };

  const removeAlert = (alertId: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
    addToast('Price alert removed', 'info');
  };

  const openAffiliateRedirect = (product: Product) => {
    recordAffiliateClick(product);
    setActiveRedirectProduct(product);
  };

  const closeAffiliateRedirect = () => {
    setActiveRedirectProduct(null);
  };

  const addRecentSearch = (query: string) => {
    const clean = query.trim();
    if (!clean) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== clean.toLowerCase());
      return [clean, ...filtered].slice(0, 8);
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  return (
    <AppContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        alerts,
        addAlert,
        removeAlert,
        activeRedirectProduct,
        openAffiliateRedirect,
        closeAffiliateRedirect,
        toasts,
        addToast,
        removeToast,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
