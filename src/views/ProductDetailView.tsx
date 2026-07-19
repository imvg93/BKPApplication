import { useRef, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { ProductGallery } from '../components/product/ProductGallery';
import { SwatchSelector } from '../components/product/SwatchSelector';
import { ARPreview } from '../components/product/ARPreview';
import { PriceTag } from '../components/common/PriceTag';
import { Tag } from '../components/common/Tag';
import { Button } from '../components/common/Button';
import { flyToCart } from '../lib/flyToCart';

export default function ProductDetailView() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const mainImageRef = useRef<HTMLImageElement>(null);

  const [selectedColor, setSelectedColor] = useState(product?.swatches[0]?.name || '');
  const [quantity, setQuantity] = useState(1);
  const [showARPreview, setShowARPreview] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="px-5 py-16 text-center">
        <h1 className="text-2xl font-display font-semibold mb-4">Product not found</h1>
        <Link to="/shop" className="text-charcoal underline hover:text-taupe-600">
          Back to shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    const cartIcon = document.getElementById('cart-tab-icon');
    if (mainImageRef.current && cartIcon) {
      flyToCart(mainImageRef.current, cartIcon);
    }
    addItem(product.id, selectedColor, quantity);
    setAddedToCart(true);
    showToast(`${product.name} added to cart`);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="pb-2">
      <div className="px-5 pt-4 pb-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-sm text-taupe-600 hover:text-charcoal transition-smooth"
        >
          <ChevronLeft size={16} /> Back
        </button>
      </div>

      <div className="px-5">
        <ProductGallery
          images={product.galleryImages}
          productName={product.name}
          mainImageRef={mainImageRef}
        />
      </div>

      <div className="px-5 mt-6 space-y-6">
        <div>
          <p className="eyebrow mb-1.5">{product.category.toUpperCase()}</p>
          <h1 className="text-2xl font-display font-semibold mb-2">{product.name}</h1>
          <PriceTag price={product.price} size="lg" />
        </div>

        <p className="text-taupe-600 text-sm leading-relaxed">{product.description}</p>

        <div className="space-y-5 border-y border-stone-300 py-5">
          <div>
            <p className="text-xs font-semibold text-taupe-600 mb-2 uppercase tracking-wider">Dimensions</p>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div>
                <p className="text-taupe-600 text-xs">Width</p>
                <p className="font-medium">{product.dimensionsCm.w} cm</p>
              </div>
              <div>
                <p className="text-taupe-600 text-xs">Depth</p>
                <p className="font-medium">{product.dimensionsCm.d} cm</p>
              </div>
              <div>
                <p className="text-taupe-600 text-xs">Height</p>
                <p className="font-medium">{product.dimensionsCm.h} cm</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-taupe-600 mb-2 uppercase tracking-wider">Materials</p>
            <div className="flex flex-wrap gap-2">
              {product.material.map((mat) => (
                <Tag key={mat} variant="material">
                  {mat}
                </Tag>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-taupe-600 mb-2 uppercase tracking-wider">Styles</p>
            <div className="flex flex-wrap gap-2">
              {product.style.map((s) => (
                <Tag key={s} variant="style">
                  {s}
                </Tag>
              ))}
            </div>
          </div>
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

        <Button
          variant="secondary"
          size="md"
          onClick={() => setShowARPreview(true)}
          className="w-full"
        >
          View in Your Room
        </Button>
      </div>

      {/* Sticky add-to-cart bar */}
      <div className="sticky bottom-0 mt-6 px-5 py-3.5 bg-ivory/95 backdrop-blur border-t border-stone-300 flex items-center gap-4 z-20">
        <div>
          <p className="text-[10px] text-taupe-600 uppercase tracking-wider">Total</p>
          <PriceTag price={product.price * quantity} size="md" />
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={handleAddToCart}
          className="flex-1 active:scale-[0.98]"
        >
          {addedToCart ? (
            <span className="flex items-center justify-center gap-2">
              <Check size={16} /> Added to cart
            </span>
          ) : (
            'Add to Cart'
          )}
        </Button>
      </div>

      {showARPreview && (
        <ARPreview
          productImage={product.imageUrl}
          productName={product.name}
          category={product.category}
          onClose={() => setShowARPreview(false)}
        />
      )}
    </div>
  );
}
