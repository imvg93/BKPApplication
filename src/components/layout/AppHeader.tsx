import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Palette } from 'lucide-react';
import { SearchOverlay } from '../common/SearchOverlay';

export function AppHeader() {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="flex items-center justify-between pl-5 pr-3 py-2.5 border-b border-stone-300 bg-ivory flex-shrink-0 z-30">
      <Link to="/" className="flex items-center gap-2.5">
        <img
          src="/bkplogo.jpg"
          alt="BKP Homes Furniture logo"
          className="w-8 h-8 rounded-full object-cover ring-1 ring-stone-300"
        />
        <span className="font-display text-xl font-semibold text-charcoal">BKP Homes</span>
      </Link>
      <div className="flex items-center">
        <button
          onClick={() => setShowSearch(true)}
          aria-label="Search products"
          className="p-2.5 text-charcoal active:scale-90 transition-smooth"
        >
          <Search size={20} />
        </button>
        <Link
          to="/design-studio"
          aria-label="Design Studio"
          className="p-2.5 text-charcoal active:scale-90 transition-smooth"
        >
          <Palette size={20} />
        </Link>
      </div>

      {showSearch && <SearchOverlay onClose={() => setShowSearch(false)} />}
    </header>
  );
}
