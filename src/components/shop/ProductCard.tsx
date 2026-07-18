import { Link } from 'react-router-dom';
import { Product } from '../../types/product';
import { PriceTag } from '../common/PriceTag';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group cursor-pointer active:scale-[0.97] transition-smooth"
    >
      <div className="relative overflow-hidden rounded-sm mb-2.5 aspect-[4/5] bg-stone-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-300"
        />
        <span className="absolute bottom-2 left-2 bg-ivory/90 text-charcoal text-[10px] font-medium px-2 py-0.5 rounded-full">
          {product.style[0]}
        </span>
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
