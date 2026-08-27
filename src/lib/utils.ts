import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format Indian Rupee Currency (e.g. ₹16,999)
 */
export function formatINR(amount: number | undefined | null): string {
  if (amount === undefined || amount === null || isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Calculate price drop amount & percentage
 */
export function calculatePriceDrop(previousPrice: number, currentPrice: number) {
  if (!previousPrice || previousPrice <= currentPrice) {
    return { dropAmount: 0, dropPercentage: 0, isDrop: false };
  }
  const dropAmount = previousPrice - currentPrice;
  const dropPercentage = Math.round(((previousPrice - currentPrice) / previousPrice) * 100);
  return {
    dropAmount,
    dropPercentage,
    isDrop: dropAmount > 0,
  };
}

/**
 * Price drop tier classification
 */
export function getPriceDropTier(percentage: number): {
  label: string;
  badgeClass: string;
  icon: string;
  isMassive: boolean;
} {
  if (percentage >= 30) {
    return {
      label: `${percentage}% MASSIVE DROP`,
      badgeClass: 'bg-rose-500 text-white shadow-sm ring-1 ring-rose-600/30 font-bold',
      icon: '🔥',
      isMassive: true,
    };
  }
  if (percentage >= 20) {
    return {
      label: `${percentage}% GREAT DROP`,
      badgeClass: 'bg-amber-500 text-white shadow-sm font-semibold',
      icon: '⚡',
      isMassive: false,
    };
  }
  if (percentage >= 10) {
    return {
      label: `${percentage}% GOOD DROP`,
      badgeClass: 'bg-emerald-600 text-white shadow-sm font-semibold',
      icon: '↓',
      isMassive: false,
    };
  }
  return {
    label: `${percentage}% PRICE DROP`,
    badgeClass: 'bg-slate-800 text-white shadow-sm font-medium',
    icon: '↓',
    isMassive: false,
  };
}

/**
 * Format relative time
 */
export function getTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 30) return `${diffInDays}d ago`;
  return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
}
