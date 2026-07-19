import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, TrendingUp } from 'lucide-react';
import { products } from '../../data/products';
import { PriceTag } from './PriceTag';

interface SearchOverlayProps {
  onClose: () => void;
}

const trending = ['Sofas', 'Lighting', 'Rugs', 'Dining Tables', 'Scandinavian'];

export function SearchOverlay({ onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [closing, setClosing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClose = () => {
    setClosing(true);
    setTimeout(onClose, 220);
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.style.some((s) => s.toLowerCase().includes(q)) ||
          p.material.some((m) => m.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [query]);

  const goToProduct = (id: string) => {
    navigate(`/product/${id}`);
    handleClose();
  };

  const goToShop = (q: string) => {
    navigate(`/shop?q=${encodeURIComponent(q)}`);
    handleClose();
  };

  return (
    <div
      className={`fixed inset-0 z-[55] flex flex-col bg-ivory transition-all duration-200 ${
        closing ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
      }`}
    >
      <div
        className={`flex-shrink-0 flex items-center gap-2 px-5 pt-4 pb-3 border-b border-stone-300 ${
          closing ? '' : 'animate-overlay-down'
        }`}
      >
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-taupe-600" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) goToShop(query.trim());
            }}
            placeholder="Search sofas, lighting, rugs..."
            className="w-full pl-9 pr-3 py-2.5 bg-stone-100 border border-stone-300 text-charcoal text-sm placeholder:text-taupe-400 focus:outline-none focus:border-charcoal transition-smooth"
          />
        </div>
        <button
          onClick={handleClose}
          aria-label="Close search"
          className="p-2 text-charcoal active:scale-90 transition-smooth"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-5">
        {!query.trim() && (
          <div className="animate-fade-in">
            <p className="text-xs font-semibold text-taupe-600 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <TrendingUp size={13} /> Trending Searches
            </p>
            <div className="flex flex-wrap gap-2">
              {trending.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-3.5 py-2 bg-stone-100 hover:bg-stone-300/60 text-sm rounded-full transition-smooth active:scale-95"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {query.trim() && results.length === 0 && (
          <p className="text-taupe-600 text-sm text-center py-10 animate-fade-in">
            No results for &ldquo;{query}&rdquo;
          </p>
        )}

        {results.length > 0 && (
          <div className="space-y-1 animate-fade-in">
            {results.map((product) => (
              <button
                key={product.id}
                onClick={() => goToProduct(product.id)}
                className="w-full flex items-center gap-3 py-2.5 hover:bg-stone-100 rounded-sm transition-smooth text-left active:scale-[0.99]"
              >
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-14 h-14 rounded-sm object-cover flex-shrink-0 bg-stone-100"
                />
                <span className="flex-1 min-w-0">
                  <span className="block font-display text-sm font-semibold line-clamp-1">
                    {product.name}
                  </span>
                  <span className="block mt-0.5">
                    <PriceTag price={product.price} size="sm" />
                  </span>
                </span>
                <ArrowRight size={15} className="text-taupe-600 flex-shrink-0" />
              </button>
            ))}

            <button
              onClick={() => goToShop(query.trim())}
              className="w-full text-center text-sm text-charcoal underline hover:text-taupe-600 transition-smooth py-3"
            >
              See all results for &ldquo;{query}&rdquo;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
