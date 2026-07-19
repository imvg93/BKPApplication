import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Check, ArrowRight } from 'lucide-react';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { flyToCart } from '../../lib/flyToCart';
import { PriceTag } from '../common/PriceTag';
import { Tag } from '../common/Tag';
import { Button } from '../common/Button';
import { ImageWithSkeleton } from '../common/ImageWithSkeleton';
import { SwatchSelector } from './SwatchSelector';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const imageRef = useRef<HTMLImageElement>(null);

  const [selectedColor, setSelectedColor] = useState(product.swatches[0]?.name || '');
  const [quantity, setQuantity] = useState(1);
  const [closing, setClosing] = useState(false);
  const [added, setAdded] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(onClose, 260);
  };

  const handleAddToCart = () => {
    const cartIcon = document.getElementById('cart-tab-icon');
    if (imageRef.current && cartIcon) {
      flyToCart(imageRef.current, cartIcon);
    }
    addItem(product.id, selectedColor, quantity);
    showToast(`${product.name} added to cart`);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const goToDetails = () => {
    setClosing(true);
    setTimeout(() => {
      onClose();
      navigate(`/product/${product.id}`);
    }, 220);
  };

  return (
    <div className="fixed inset-0 z-[55] flex flex-col justify-end">
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          closing ? 'opacity-0' : 'opacity-100 animate-scrim-in'
        }`}
        onClick={handleClose}
      />
      <div
        className={`relative bg-ivory rounded-t-2xl max-h-[88%] overflow-y-auto no-scrollbar ${
          closing ? 'animate-sheet-down' : 'animate-sheet-up'
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 pt-4 pb-2 bg-ivory">
          <p className="eyebrow">Quick View</p>
          <button
            onClick={handleClose}
            aria-label="Close quick view"
            className="p-1.5 rounded-full hover:bg-stone-100 active:scale-90 transition-smooth"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-5 pb-3">
          <ImageWithSkeleton
            ref={imageRef}
            src={product.imageUrl}
            alt={product.name}
            wrapperClassName="w-full aspect-[5/4] rounded-sm bg-stone-100"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>

        <div className="px-5 pb-6 space-y-5">
          <div>
            <p className="eyebrow mb-1.5">{product.category.toUpperCase()}</p>
            <h2 className="text-xl font-display font-semibold mb-1.5">{product.name}</h2>
            <PriceTag price={product.price} size="lg" />
          </div>

          <p className="text-taupe-600 text-sm leading-relaxed line-clamp-3">
            {product.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {product.style.map((s) => (
              <Tag key={s} variant="style">
                {s}
              </Tag>
            ))}
          </div>

          <SwatchSelector
            swatches={product.swatches}
            selected={selectedColor}
            onSelect={setSelectedColor}
          />

          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-taupe-600 uppercase tracking-wider">Quantity</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-9 h-9 border border-stone-300 hover:bg-stone-100 active:scale-90 transition-smooth"
              >
                −
              </button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-9 h-9 border border-stone-300 hover:bg-stone-100 active:scale-90 transition-smooth"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={handleAddToCart}
              className="flex-1 active:scale-[0.98]"
            >
              {added ? (
                <span className="flex items-center justify-center gap-2">
                  <Check size={16} /> Added
                </span>
              ) : (
                'Add to Cart'
              )}
            </Button>
          </div>

          <Link
            to={`/product/${product.id}`}
            onClick={(e) => {
              e.preventDefault();
              goToDetails();
            }}
            className="flex items-center justify-center gap-1.5 text-sm text-charcoal underline hover:text-taupe-600 transition-smooth"
          >
            View full details <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
