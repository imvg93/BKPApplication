import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CartLineItem } from '../components/cart/CartLineItem';
import { CartSummary } from '../components/cart/CartSummary';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';

export default function CartView() {
  const { lines } = useCart();

  if (lines.length === 0) {
    return (
      <div className="px-6 py-20 text-center animate-fade-up">
        <ShoppingBag size={44} className="mx-auto text-taupe-400 mb-6" />
        <h1 className="text-2xl font-display font-semibold mb-3">
          Your cart is empty
        </h1>
        <p className="text-taupe-600 text-sm mb-8">
          Browse our curated collections to find pieces you'll love.
        </p>
        <Link to="/shop">
          <Button variant="primary" size="md">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="px-5 py-8">
      <SectionHeading
        title="Your Cart"
        subtitle="Review your selections before proceeding to checkout."
      />

      <div className="mb-8">
        {lines.map((line) => (
          <CartLineItem key={`${line.productId}-${line.colorName}`} line={line} />
        ))}
      </div>

      <CartSummary />
    </div>
  );
}
