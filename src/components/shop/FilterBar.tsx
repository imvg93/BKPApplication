import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { FilterChip } from './FilterChip';

export function FilterBar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const category = searchParams.get('category') || '';
  const style = searchParams.get('style') || '';
  const material = searchParams.get('material') || '';
  const priceRange = searchParams.get('price') || '';
  const query = searchParams.get('q') || '';

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setSearchParams(params);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  const activeFilters: Array<{ key: string; label: string }> = [];
  if (category) activeFilters.push({ key: 'category', label: category });
  if (style) activeFilters.push({ key: 'style', label: style });
  if (material) activeFilters.push({ key: 'material', label: material });
  if (priceRange) activeFilters.push({ key: 'price', label: `₹${priceRange}` });

  const selectClass =
    'w-full px-3 py-2.5 bg-ivory border border-stone-300 text-charcoal rounded-none text-sm font-sans';

  return (
    <div className="bg-stone-100 p-4 rounded-sm space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => updateParam('q', e.target.value)}
            className="w-full pl-3 pr-9 py-2.5 bg-ivory border border-stone-300 text-charcoal rounded-none text-sm font-sans placeholder:text-taupe-400"
          />
          <Search
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-taupe-600"
          />
        </div>
        <button
          onClick={() => setShowFilters((prev) => !prev)}
          aria-label="Toggle filters"
          className={`relative px-3.5 border transition-smooth active:scale-95 ${
            showFilters || activeFilters.length > 0
              ? 'bg-charcoal text-ivory border-charcoal'
              : 'bg-ivory text-charcoal border-stone-300'
          }`}
        >
          <SlidersHorizontal size={18} />
          {activeFilters.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-taupe-600 text-ivory text-[10px] font-bold w-4.5 h-4.5 min-w-[18px] min-h-[18px] rounded-full flex items-center justify-center">
              {activeFilters.length}
            </span>
          )}
        </button>
      </div>

      {showFilters && (
        <div className="grid grid-cols-2 gap-3 animate-fade-in">
          <div>
            <label className="block text-[10px] font-semibold text-taupe-600 mb-1.5 uppercase tracking-wider">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => updateParam('category', e.target.value)}
              className={selectClass}
            >
              <option value="">All Categories</option>
              <option value="sofa">Sofas</option>
              <option value="lounge-chair">Lounge Chairs</option>
              <option value="dining-table">Dining Tables</option>
              <option value="bed">Beds</option>
              <option value="lighting">Lighting</option>
              <option value="rug">Rugs</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-semibold text-taupe-600 mb-1.5 uppercase tracking-wider">
              Style
            </label>
            <select
              value={style}
              onChange={(e) => updateParam('style', e.target.value)}
              className={selectClass}
            >
              <option value="">All Styles</option>
              <option value="Scandinavian">Scandinavian</option>
              <option value="Japandi">Japandi</option>
              <option value="Mid-Century">Mid-Century</option>
              <option value="Contemporary">Contemporary</option>
              <option value="Classic">Classic</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-semibold text-taupe-600 mb-1.5 uppercase tracking-wider">
              Material
            </label>
            <select
              value={material}
              onChange={(e) => updateParam('material', e.target.value)}
              className={selectClass}
            >
              <option value="">All Materials</option>
              <option value="oak">Oak</option>
              <option value="walnut">Walnut</option>
              <option value="marble">Marble</option>
              <option value="brass">Brass</option>
              <option value="wool">Wool</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-semibold text-taupe-600 mb-1.5 uppercase tracking-wider">
              Price Range
            </label>
            <select
              value={priceRange}
              onChange={(e) => updateParam('price', e.target.value)}
              className={selectClass}
            >
              <option value="">All Prices</option>
              <option value="0-40000">Under ₹40,000</option>
              <option value="40000-80000">₹40,000 - ₹80,000</option>
              <option value="80000-160000">₹80,000 - ₹1,60,000</option>
              <option value="160000+">₹1,60,000+</option>
            </select>
          </div>
        </div>
      )}

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {activeFilters.map((filter) => (
            <FilterChip
              key={filter.key}
              label={filter.label}
              onRemove={() => updateParam(filter.key, '')}
            />
          ))}
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-1 text-xs text-taupe-600 hover:text-charcoal transition-smooth underline"
          >
            <X size={12} /> Clear all
          </button>
        </div>
      )}
    </div>
  );
}
