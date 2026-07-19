import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { Product } from '../../types/product';
import { PriceTag } from '../common/PriceTag';
import { ImageWithSkeleton } from '../common/ImageWithSkeleton';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group cursor-pointer active:scale-[0.97] transition-smooth"
    >
      <div className="relative rounded-sm mb-2.5 aspect-[4/5]">
        <ImageWithSkeleton
          src={product.imageUrl}
          alt={product.name}
          wrapperClassName="w-full h-full rounded-sm bg-stone-100"
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-300"
        />
        <span className="absolute bottom-2 left-2 bg-ivory/90 text-charcoal text-[10px] font-medium px-2 py-0.5 rounded-full">
          {product.style[0]}
        </span>
        {onQuickView && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-ivory/90 flex items-center justify-center text-charcoal shadow-subtle active:scale-90 hover:bg-ivory transition-smooth"
          >
            <Eye size={15} />
          </button>
        )}
      </div>
      <div>
        <h3 className="font-display text-sm font-semibold leading-snug line-clamp-1">
          {product.name}
        </h3>
        <p className="mt-1">
          <PriceTag price={product.price} size="sm" />
        </p>
      </div>
    </Link>
  );
}
