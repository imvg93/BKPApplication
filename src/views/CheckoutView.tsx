import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { PriceTag } from '../components/common/PriceTag';
import { formatUSD } from '../lib/currency';

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

function Field({ label, name, type = 'text', placeholder, required = true, className = '' }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs font-medium text-charcoal mb-1.5">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full border border-stone-300 bg-ivory px-3.5 py-3 text-sm text-charcoal placeholder:text-taupe-400 focus:outline-none focus:border-charcoal transition-smooth"
      />
    </label>
  );
}

export default function CheckoutView() {
  const { lines, subtotal, shippingEstimate, total, itemCount, clear } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber] = useState(() => `BKP-${Math.floor(100000 + Math.random() * 900000)}`);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOrderPlaced(true);
    clear();
  };

  if (orderPlaced) {
    return (
      <div className="px-6 py-20 text-center animate-fade-up">
        <CheckCircle2 size={52} className="mx-auto text-charcoal mb-6" />
        <h1 className="text-2xl font-display font-semibold mb-3">
          Thank you for your order
        </h1>
        <p className="text-taupe-600 text-sm mb-2">
          Your order <span className="font-medium text-charcoal">{orderNumber}</span> has been placed.
        </p>
        <p className="text-taupe-600 text-sm mb-10">
          A confirmation email is on its way. Our concierge team will contact you to
          arrange white-glove delivery.
        </p>
        <Link to="/shop">
          <Button variant="primary" size="md">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="px-6 py-20 text-center animate-fade-up">
        <h1 className="text-2xl font-display font-semibold mb-3">Nothing to check out</h1>
        <p className="text-taupe-600 text-sm mb-8">Your cart is empty. Add some pieces first.</p>
        <Link to="/shop">
          <Button variant="primary" size="md">Browse the Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="px-5 py-8">
      <SectionHeading
        title="Checkout"
        subtitle="Complete your details below. This is a demo — no payment will be taken."
      />

      <form onSubmit={handleSubmit} className="space-y-10">
        <section>
          <h2 className="text-lg font-display font-semibold mb-4">Contact</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="First name" name="firstName" placeholder="Priya" />
            <Field label="Last name" name="lastName" placeholder="Sharma" />
            <Field label="Email" name="email" type="email" placeholder="you@example.com" className="col-span-2" />
          </div>
        </section>

        <section>
          <h2 className="text-lg font-display font-semibold mb-4">Delivery Address</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Street address" name="address" placeholder="12 Rosewood Lane" className="col-span-2" />
            <Field label="City" name="city" placeholder="Bengaluru" />
            <Field label="State / Province" name="state" placeholder="Karnataka" />
            <Field label="Postal code" name="postal" placeholder="560001" />
            <Field label="Country" name="country" placeholder="India" />
          </div>
        </section>

        <section>
          <h2 className="text-lg font-display font-semibold mb-4 flex items-center gap-2">
            Payment <Lock size={14} className="text-taupe-600" />
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Card number" name="card" placeholder="4242 4242 4242 4242" className="col-span-2" />
            <Field label="Expiry" name="expiry" placeholder="MM / YY" />
            <Field label="CVC" name="cvc" placeholder="123" />
          </div>
          <p className="text-xs text-taupe-600 mt-3">
            Demo checkout — card details are not stored or charged.
          </p>
        </section>

        <aside className="bg-stone-100 p-6 rounded-sm space-y-5">
          <h2 className="text-xl font-display font-semibold">Order Summary</h2>

          <div className="space-y-4 border-b border-stone-300 pb-5">
            {lines.map((line) => {
              const product = products.find((p) => p.id === line.productId);
              if (!product) return null;
              return (
                <div key={`${line.productId}-${line.colorName}`} className="flex gap-3 items-center">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-12 h-12 object-cover bg-stone-300 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{product.name}</p>
                    <p className="text-xs text-taupe-600">
                      {line.colorName} · Qty {line.quantity}
                    </p>
                  </div>
                  <PriceTag price={product.price * line.quantity} size="sm" />
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5 border-b border-stone-300 pb-5 text-sm">
            <div className="flex justify-between">
              <span className="text-taupe-600">Subtotal ({itemCount} items)</span>
              <span className="font-medium">{formatUSD(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-taupe-600">Shipping</span>
              <span className="font-medium">
                {shippingEstimate === 0 ? 'Free' : formatUSD(shippingEstimate)}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-display font-semibold">Total</span>
            <PriceTag price={total} size="lg" />
          </div>

          <Button type="submit" variant="primary" size="md" className="w-full active:scale-[0.98]">
            Place Order
          </Button>

          <Link to="/cart" className="block text-center">
            <Button type="button" variant="ghost" size="sm">Back to Cart</Button>
          </Link>
        </aside>
      </form>
    </div>
  );
}
