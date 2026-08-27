import React from 'react';
import { MarketplaceSource } from '../types';
import { cn } from '../lib/utils';
import { ExternalLink } from 'lucide-react';

interface MarketplaceBadgeProps {
  source: MarketplaceSource;
  size?: 'sm' | 'md';
  showLinkIcon?: boolean;
  className?: string;
}

export const MarketplaceBadge: React.FC<MarketplaceBadgeProps> = ({
  source,
  size = 'sm',
  showLinkIcon = false,
  className,
}) => {
  const isAmazon = source === 'amazon';

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-md tracking-tight transition-colors',
        size === 'sm' ? 'text-[11px] px-2 py-0.5 gap-1.5' : 'text-xs px-2.5 py-1 gap-1.5',
        isAmazon
          ? 'bg-amber-50 text-amber-900 border border-amber-200/80 font-semibold'
          : 'bg-blue-50 text-blue-900 border border-blue-200/80 font-semibold',
        className
      )}
    >
      <span
        className={cn(
          'w-2 h-2 rounded-full',
          isAmazon ? 'bg-[#FF9900]' : 'bg-[#2874F0]'
        )}
      />
      <span>{isAmazon ? 'Amazon India' : 'Flipkart'}</span>
      {showLinkIcon && <ExternalLink className="w-3 h-3 opacity-60 ml-0.5" />}
    </span>
  );
};
