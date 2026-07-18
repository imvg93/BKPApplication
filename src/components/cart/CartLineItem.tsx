import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { CartLine } from '../../types/cart';
import { products } from '../../data/products';
import { PriceTag } from '../common/PriceTag';
import { useCart } from '../../context/CartContext';

interface CartLineItemProps {
  line: CartLine;
}

export function CartLineItem({ line }: CartLineItemProps) {
  const product = products.find((p) => p.id === line.productId);
  const { removeItem, setQuantity } = useCart();

  if (!product) return null;

  const lineTotal = product.price * line.quantity;

  return (
    <div className="flex gap-4 py-5 border-b border-stone-300 last:border-0">
      <Link to={`/product/${product.id}`} className="flex-shrink-0 w-20 h-20 bg-stone-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover active:opacity-80 transition-smooth"
        />
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to={`/product/${product.id}`}
              className="block font-display text-sm font-semibold leading-snug line-clamp-1 hover:text-taupe-600 transition-smooth"
            >
              {product.name}
            </Link>
            <p className="text-xs text-taupe-600 mt-0.5">{line.colorName}</p>
          </div>
          <button
            onClick={() => removeItem(product.id, line.colorName)}
            className="p-1 text-taupe-600 hover:text-charcoal active:scale-90 transition-smooth flex-shrink-0"
            aria-label="Remove item"
          >
            <Trash2 size={16} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center border border-stone-300">
            <button
              onClick={() => setQuantity(product.id, line.colorName, Math.max(1, line.quantity - 1))}
              className="w-8 h-8 hover:bg-stone-100 active:scale-90 transition-smooth"
            >
              −
            </button>
            <span className="w-7 text-center text-sm font-medium">{line.quantity}</span>
            <button
              onClick={() => setQuantity(product.id, line.colorName, line.quantity + 1)}
              className="w-8 h-8 hover:bg-stone-100 active:scale-90 transition-smooth"
            >
              +
            </button>
          </div>
          <PriceTag price={lineTotal} size="sm" />
        </div>
      </div>
    </div>
  );
}
