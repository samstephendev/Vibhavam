const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

/** Format paise as rupees, e.g. 129900 -> "₹1,299". */
export function formatMoney(paise: number): string {
  return inr.format(paise / 100);
}
