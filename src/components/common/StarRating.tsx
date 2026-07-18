import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: 'sm' | 'md';
}

export function StarRating({ rating, size = 'md' }: StarRatingProps) {
  const starSize = size === 'sm' ? 14 : 18;
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;

  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={starSize}
          className={`${
            i < fullStars
              ? 'fill-charcoal text-charcoal'
              : i === fullStars && hasHalf
              ? 'fill-charcoal text-charcoal opacity-50'
              : 'text-stone-300'
          }`}
        />
      ))}
      <span className="ml-2 text-sm text-taupe-600">{rating}</span>
    </div>
  );
}
