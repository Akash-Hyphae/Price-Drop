import React from 'react';
import { getPriceDropTier } from '../lib/utils';
import { cn } from '../lib/utils';

interface PriceDropBadgeProps {
  percentage: number;
  amountSaved?: number;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export const PriceDropBadge: React.FC<PriceDropBadgeProps> = ({
  percentage,
  size = 'md',
  showIcon = true,
  className,
}) => {
  const tier = getPriceDropTier(percentage);

  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 rounded-md gap-1',
    md: 'text-xs px-2.5 py-1 rounded-md gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 rounded-lg gap-2',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center tracking-wide uppercase font-bold select-none transition-transform duration-200',
        tier.badgeClass,
        sizeClasses[size],
        className
      )}
    >
      {showIcon && <span>{tier.icon}</span>}
      <span>{tier.label}</span>
    </div>
  );
};
