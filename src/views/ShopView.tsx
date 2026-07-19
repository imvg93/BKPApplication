import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { Product } from '../types/product';
import { ProductCard } from '../components/shop/ProductCard';
import { FilterBar } from '../components/shop/FilterBar';
import { SectionHeading } from '../components/common/SectionHeading';
import { QuickViewModal } from '../components/product/QuickViewModal';

export default function ShopView() {
  const [searchParams] = useSearchParams();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const category = searchParams.get('category') || '';
  const style = searchParams.get('style') || '';
  const material = searchParams.get('material') || '';
  const priceRange = searchParams.get('price') || '';
  const query = searchParams.get('q') || '';

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (category && product.category !== category) return false;
      if (style && !(product.style as string[]).includes(style)) return false;
      if (material && !product.material.some((m) => m.toLowerCase().includes(material.toLowerCase()))) {
        return false;
      }

      if (priceRange) {
        const [minStr, maxStr] = priceRange.split('-');
        const min = parseInt(minStr, 10);
        const max = maxStr === '+' ? Infinity : parseInt(maxStr, 10);
        if (product.price < min || product.price > max) return false;
      }

      if (query && !product.name.toLowerCase().includes(query.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [category, style, material, priceRange, query]);

  return (
    <div className="px-5 py-8">
      <SectionHeading title="Shop" subtitle="Discover our curated selection of furniture and interiors." />

      <div className="mb-6">
        <FilterBar />
      </div>

      <p className="text-xs text-taupe-600 mb-4">
        {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
      </p>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-taupe-600 mb-4">No products found matching your filters.</p>
          <button
            onClick={() => window.location.hash = '#/shop'}
            className="text-charcoal underline hover:text-taupe-600 transition-smooth"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
          ))}
        </div>
      )}

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}
