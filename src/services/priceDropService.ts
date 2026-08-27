import { Product } from '../types';

/**
 * Core Price Drop Algorithm (Section #21)
 *
 * When a new marketplace price arrives:
 * if (newPrice < previousPrice) {
 *    priceDropAmount = previousPrice - newPrice
 *    priceDropPercentage = ((previousPrice - newPrice) / previousPrice) * 100
 *    is_price_drop = true
 * }
 */
export function evaluatePriceChange(
  previousPrice: number,
  newPrice: number
): {
  isPriceDrop: boolean;
  priceDropAmount: number;
  priceDropPercentage: number;
  direction: 'drop' | 'increase' | 'unchanged';
} {
  if (newPrice < previousPrice) {
    const priceDropAmount = previousPrice - newPrice;
    const priceDropPercentage = Math.round(((previousPrice - newPrice) / previousPrice) * 100);
    return {
      isPriceDrop: true,
      priceDropAmount,
      priceDropPercentage,
      direction: 'drop',
    };
  }

  if (newPrice > previousPrice) {
    return {
      isPriceDrop: false,
      priceDropAmount: 0,
      priceDropPercentage: 0,
      direction: 'increase',
    };
  }

  return {
    isPriceDrop: false,
    priceDropAmount: 0,
    priceDropPercentage: 0,
    direction: 'unchanged',
  };
}

/**
 * Cross-marketplace price comparison evaluator (Section #16)
 * Only returns comparison if confident match data exists
 */
export function getProductComparison(product: Product) {
  if (!product.comparisonData) return null;

  const { amazonPrice, flipkartPrice, bestSource, savingsDifference } = product.comparisonData;
  if (!amazonPrice || !flipkartPrice) return null;

  return {
    amazonPrice,
    flipkartPrice,
    bestSource: bestSource || (amazonPrice <= flipkartPrice ? 'amazon' : 'flipkart'),
    savingsDifference: savingsDifference || Math.abs(amazonPrice - flipkartPrice),
  };
}
