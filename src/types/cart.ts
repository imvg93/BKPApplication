export interface CartLine {
  productId: string;
  colorName: string;
  quantity: number;
}

export interface CartContextType {
  lines: CartLine[];
  addItem: (productId: string, colorName: string, quantity?: number) => void;
  removeItem: (productId: string, colorName: string) => void;
  setQuantity: (productId: string, colorName: string, quantity: number) => void;
  clear: () => void;
  subtotal: number;
  itemCount: number;
  shippingEstimate: number;
  total: number;
}
