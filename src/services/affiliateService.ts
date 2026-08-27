import { MarketplaceSource, ClickRecord, Product } from '../types';

const AMAZON_TAG = 'pricedrop-21';
const FLIPKART_AFFID = 'pricedrop';

/**
 * Generate official formatted Affiliate link according to marketplace rules
 */
export function generateAffiliateUrl(source: MarketplaceSource, directProductUrl: string): string {
  try {
    const url = new URL(directProductUrl);
    if (source === 'amazon') {
      url.searchParams.set('tag', AMAZON_TAG);
      return url.toString();
    }
    if (source === 'flipkart') {
      url.searchParams.set('affid', FLIPKART_AFFID);
      return url.toString();
    }
    return directProductUrl;
  } catch {
    return directProductUrl;
  }
}

/**
 * Simulate the backend click record and redirect endpoint `/api/redirect/:productId`
 */
export function recordAffiliateClick(product: Product): ClickRecord {
  const record: ClickRecord = {
    id: `clk-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    productId: product.id,
    productTitle: product.title,
    source: product.source,
    timestamp: new Date().toISOString(),
  };

  try {
    const existing = JSON.parse(localStorage.getItem('pricedrop_click_logs') || '[]');
    existing.unshift(record);
    localStorage.setItem('pricedrop_click_logs', JSON.stringify(existing.slice(0, 100)));
  } catch (err) {
    console.error('Failed to log click', err);
  }

  return record;
}
