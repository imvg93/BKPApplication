import { formatINR } from '../../lib/currency';

interface PriceTagProps {
  price: number;
  size?: 'sm' | 'md' | 'lg';
}

export function PriceTag({ price, size = 'md' }: PriceTagProps) {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl font-semibold',
  };

  return <span className={`font-sans ${sizeClasses[size]}`}>{formatINR(price)}</span>;
}
