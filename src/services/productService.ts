import { Product, Category, PriceHistoryPoint } from '../types';
import { CATEGORIES, MOCK_PRODUCTS, MOCK_PRICE_HISTORIES } from '../data/mockData';

export const getCategories = async (): Promise<Category[]> => {
  return [...CATEGORIES];
};

export const getCategoryBySlug = async (slug: string): Promise<Category | undefined> => {
  return CATEGORIES.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
};

export const getProducts = async (filters?: {
  categoryId?: string;
  categorySlug?: string;
  marketplace?: 'all' | 'amazon' | 'flipkart';
  minDiscount?: number;
  minPriceDropPercentage?: number;
  minPrice?: number;
  maxPrice?: number;
  searchQuery?: string;
  sortBy?: string;
  onlyPriceDrops?: boolean;
  featured?: boolean;
  todayBestDeal?: boolean;
  biggestDrop?: boolean;
  limit?: number;
}): Promise<Product[]> => {
  let list = [...MOCK_PRODUCTS];

  if (filters?.categoryId) {
    list = list.filter((p) => p.categoryId === filters.categoryId);
  }

  if (filters?.categorySlug) {
    list = list.filter((p) => p.categorySlug.toLowerCase() === filters.categorySlug?.toLowerCase());
  }

  if (filters?.marketplace && filters.marketplace !== 'all') {
    list = list.filter((p) => p.source === filters.marketplace);
  }

  if (filters?.onlyPriceDrops) {
    list = list.filter((p) => p.isPriceDrop && p.priceDropPercentage > 0);
  }

  if (filters?.minPriceDropPercentage) {
    list = list.filter((p) => p.priceDropPercentage >= (filters.minPriceDropPercentage || 0));
  }

  if (filters?.minPrice !== undefined) {
    list = list.filter((p) => p.currentPrice >= (filters.minPrice || 0));
  }

  if (filters?.maxPrice !== undefined) {
    list = list.filter((p) => p.currentPrice <= (filters.maxPrice || Infinity));
  }

  if (filters?.featured) {
    list = list.filter((p) => p.featured);
  }

  if (filters?.todayBestDeal) {
    list = list.filter((p) => p.todayBestDeal);
  }

  if (filters?.biggestDrop) {
    list = list.filter((p) => p.biggestDrop || p.priceDropPercentage >= 20);
  }

  if (filters?.searchQuery && filters.searchQuery.trim()) {
    const q = filters.searchQuery.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.categorySlug.toLowerCase().includes(q) ||
        p.source.toLowerCase().includes(q)
    );
  }

  // Sort
  if (filters?.sortBy) {
    switch (filters.sortBy) {
      case 'biggest_drop_percent':
      case 'biggest_drop':
        list.sort((a, b) => b.priceDropPercentage - a.priceDropPercentage);
        break;
      case 'biggest_savings':
        list.sort((a, b) => b.priceDropAmount - a.priceDropAmount);
        break;
      case 'lowest_price':
        list.sort((a, b) => a.currentPrice - b.currentPrice);
        break;
      case 'highest_price':
        list.sort((a, b) => b.currentPrice - a.currentPrice);
        break;
      case 'newest':
      default:
        list.sort((a, b) => new Date(b.priceDropDetectedAt).getTime() - new Date(a.priceDropDetectedAt).getTime());
        break;
    }
  }

  if (filters?.limit) {
    return list.slice(0, filters.limit);
  }

  return list;
};

export const getProductById = async (id: string): Promise<Product | undefined> => {
  return MOCK_PRODUCTS.find((p) => p.id === id);
};

export const getPriceHistory = async (productId: string, days = 30): Promise<PriceHistoryPoint[]> => {
  const history = MOCK_PRICE_HISTORIES[productId] || [];
  if (history.length > 0) return history;

  // Fallback realistic series based on current product prices
  const product = MOCK_PRODUCTS.find((p) => p.id === productId);
  if (!product) return [];

  const now = new Date();
  return [
    {
      id: `h-auto-1`,
      productId,
      source: product.source,
      price: product.mrp,
      mrp: product.mrp,
      checkedAt: new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: `h-auto-2`,
      productId,
      source: product.source,
      price: product.previousPrice,
      mrp: product.mrp,
      checkedAt: new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: `h-auto-3`,
      productId,
      source: product.source,
      price: product.currentPrice,
      mrp: product.mrp,
      checkedAt: product.priceDropDetectedAt,
      note: `Price dropped by ${product.priceDropPercentage}%`,
    },
  ];
};
