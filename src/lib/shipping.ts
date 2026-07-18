export function calculateShipping(subtotal: number): number {
  if (subtotal >= 150000) {
    return 0;
  }
  return 2999;
}
