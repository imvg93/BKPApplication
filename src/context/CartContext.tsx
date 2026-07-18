import { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartLine, CartContextType } from '../types/cart';
import { products } from '../data/products';
import { calculateShipping } from '../lib/shipping';

type CartAction =
  | { type: 'ADD'; productId: string; colorName: string; quantity?: number }
  | { type: 'REMOVE'; productId: string; colorName: string }
  | { type: 'SET_QTY'; productId: string; colorName: string; quantity: number }
  | { type: 'CLEAR' };

interface CartState {
  lines: CartLine[];
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const existingLine = state.lines.find(
        (line) =>
          line.productId === action.productId && line.colorName === action.colorName
      );
      if (existingLine) {
        return {
          lines: state.lines.map((line) =>
            line.productId === action.productId &&
            line.colorName === action.colorName
              ? { ...line, quantity: line.quantity + (action.quantity || 1) }
              : line
          ),
        };
      }
      return {
        lines: [
          ...state.lines,
          { productId: action.productId, colorName: action.colorName, quantity: action.quantity || 1 },
        ],
      };
    }

    case 'REMOVE':
      return {
        lines: state.lines.filter(
          (line) =>
            !(line.productId === action.productId && line.colorName === action.colorName)
        ),
      };

    case 'SET_QTY':
      return {
        lines: state.lines
          .map((line) =>
            line.productId === action.productId &&
            line.colorName === action.colorName
              ? { ...line, quantity: action.quantity }
              : line
          )
          .filter((line) => line.quantity > 0),
      };

    case 'CLEAR':
      return { lines: [] };

    default:
      return state;
  }
}

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(cartReducer, { lines: [] });

  const subtotal = state.lines.reduce((acc, line) => {
    const product = products.find((p) => p.id === line.productId);
    return acc + (product?.price || 0) * line.quantity;
  }, 0);

  const shippingEstimate = calculateShipping(subtotal);
  const itemCount = state.lines.reduce((acc, line) => acc + line.quantity, 0);
  const total = subtotal + shippingEstimate;

  const value: CartContextType = {
    lines: state.lines,
    addItem: (productId, colorName, quantity) =>
      dispatch({ type: 'ADD', productId, colorName, quantity }),
    removeItem: (productId, colorName) =>
      dispatch({ type: 'REMOVE', productId, colorName }),
    setQuantity: (productId, colorName, quantity) =>
      dispatch({ type: 'SET_QTY', productId, colorName, quantity }),
    clear: () => dispatch({ type: 'CLEAR' }),
    subtotal,
    itemCount,
    shippingEstimate,
    total,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
