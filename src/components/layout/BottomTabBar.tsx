import { Link, useLocation } from 'react-router-dom';
import { Home, Store, Lightbulb, PencilRuler, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const tabs = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/shop', label: 'Shop', icon: Store },
  { to: '/inspiration', label: 'Ideas', icon: Lightbulb },
  { to: '/room-planner', label: 'Planner', icon: PencilRuler },
  { to: '/cart', label: 'Cart', icon: ShoppingBag },
];

function isTabActive(tabPath: string, pathname: string): boolean {
  if (tabPath === '/') return pathname === '/';
  if (tabPath === '/shop') {
    return pathname.startsWith('/shop') || pathname.startsWith('/product');
  }
  if (tabPath === '/cart') {
    return pathname.startsWith('/cart') || pathname.startsWith('/checkout');
  }
  return pathname.startsWith(tabPath);
}

export function BottomTabBar() {
  const { pathname } = useLocation();
  const { itemCount } = useCart();

  return (
    <nav className="grid grid-cols-5 border-t border-stone-300 bg-ivory pb-3 pt-1.5 flex-shrink-0 z-30">
      {tabs.map((tab) => {
        const active = isTabActive(tab.to, pathname);
        const Icon = tab.icon;
        return (
          <Link
            key={tab.to}
            to={tab.to}
            className="flex flex-col items-center gap-0.5 py-1 active:scale-90 transition-smooth"
          >
            <span
              id={tab.to === '/cart' ? 'cart-tab-icon' : undefined}
              className={`relative px-4 py-1 rounded-full transition-smooth ${
                active ? 'bg-stone-300/70' : ''
              }`}
            >
              <span key={tab.to === '/cart' ? `icon-${itemCount}` : tab.to} className={tab.to === '/cart' && itemCount > 0 ? 'inline-flex animate-tab-jump' : 'inline-flex'}>
                <Icon
                  size={21}
                  strokeWidth={active ? 2.4 : 1.8}
                  className={active ? 'text-charcoal' : 'text-taupe-600'}
                />
              </span>
              {tab.to === '/cart' && itemCount > 0 && (
                <span
                  key={itemCount}
                  className="absolute -top-0.5 right-1 bg-charcoal text-ivory text-[9px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center animate-badge-pop"
                >
                  {itemCount}
                </span>
              )}
            </span>
            <span
              className={`text-[10px] font-medium ${
                active ? 'text-charcoal' : 'text-taupe-600'
              }`}
            >
              {tab.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
