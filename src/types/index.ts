export type MarketplaceSource = 'amazon' | 'flipkart';

export interface Category {
  id: string;
  slug: string;
  name: string;
  iconName: string;
  description: string;
  subcategories: string[];
  productCount: number;
  featured?: boolean;
}

export interface PriceHistoryPoint {
  id: string;
  productId: string;
  source: MarketplaceSource;
  price: number;
  mrp: number;
  checkedAt: string; // ISO date string
  note?: string;
}

export interface Product {
  id: string;
  source: MarketplaceSource;
  externalProductId: string;
  title: string;
  description: string;
  brand: string;
  categoryId: string;
  categorySlug: string;
  subcategory: string;
  imageUrl: string;
  additionalImages?: string[];
  productUrl: string;
  affiliateUrl: string;
  mrp: number;
  currentPrice: number;
  previousPrice: number;
  lowestPrice: number;
  highestPrice: number;
  discountPercentage: number; // vs MRP
  priceDropAmount: number; // previousPrice - currentPrice
  priceDropPercentage: number; // (previousPrice - currentPrice) / previousPrice * 100
  currency: string;
  inStock: boolean;
  availability: 'In Stock' | 'Limited Stock' | 'Out of Stock';
  rating: number;
  reviewCount: number;
  isPriceDrop: boolean;
  priceDropDetectedAt: string;
  lastPriceCheckedAt: string;
  specifications: Record<string, string>;
  comparisonProductId?: string; // ID of counterpart listing on other marketplace if matched
  comparisonData?: {
    amazonPrice?: number;
    flipkartPrice?: number;
    amazonUrl?: string;
    flipkartUrl?: string;
    bestSource?: MarketplaceSource;
    savingsDifference?: number;
  };
  featured?: boolean;
  todayBestDeal?: boolean;
  biggestDrop?: boolean;
}

export interface PriceAlert {
  id: string;
  userId: string;
  productId: string;
  productTitle: string;
  productImage: string;
  source: MarketplaceSource;
  currentPrice: number;
  targetPrice?: number;
  targetPercentage?: number;
  isActive: boolean;
  createdAt: string;
}

export interface FilterState {
  searchQuery: string;
  marketplace: 'all' | 'amazon' | 'flipkart';
  categoryId: string;
  subcategory: string;
  minPriceDropPercentage: number; // e.g. 0, 5, 10, 20, 30
  priceRange: [number, number];
  sortBy: 'newest' | 'biggest_drop_percent' | 'biggest_savings' | 'lowest_price' | 'highest_price';
}

export interface ClickRecord {
  id: string;
  productId: string;
  productTitle: string;
  source: MarketplaceSource;
  userId?: string;
  timestamp: string;
}
