import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { PriceTag } from '../common/PriceTag';
import { Button } from '../common/Button';
import { formatINR } from '../../lib/currency';

export function CartSummary() {
  const { subtotal, shippingEstimate, total, itemCount } = useCart();

  return (
    <div className="bg-stone-100 p-6 rounded-sm space-y-5">
      <h2 className="text-xl font-display font-semibold">Order Summary</h2>

      <div className="space-y-3 border-y border-stone-300 py-5 text-sm">
        <div className="flex justify-between">
          <span className="text-taupe-600">Subtotal ({itemCount} items)</span>
          <PriceTag price={subtotal} size="sm" />
        </div>
        <div className="flex justify-between">
          <span className="text-taupe-600">Est. Shipping</span>
          <span className="font-medium">
            {shippingEstimate === 0 ? 'Free' : formatINR(shippingEstimate)}
          </span>
        </div>
      </div>

      <div className="flex justify-between items-center text-lg">
        <span className="font-display font-semibold">Total</span>
        <PriceTag price={total} size="lg" />
      </div>

      <Link to="/checkout" className="block">
        <Button variant="primary" size="lg" className="w-full">
          Proceed to Checkout
        </Button>
      </Link>

      <Link to="/shop" className="block text-center">
        <Button variant="ghost">Continue Shopping</Button>
      </Link>
    </div>
  );
}
