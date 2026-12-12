const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

/** Format paise as rupees, e.g. 129900 -> "₹1,299". */
export function formatMoney(paise: number): string {
  return inr.format(paise / 100);
}

export const FREE_SHIPPING_FROM = 99900; // ₹999
export const SHIPPING_FEE = 7900; // ₹79

export function shippingFor(subtotal: number): number {
  return subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
}
