export function calculateShipping(subtotal: number): number {
  if (subtotal >= 2000) {
    return 0;
  }
  return 149;
}
