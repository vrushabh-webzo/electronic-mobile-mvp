const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '₹0';
  return inrFormatter.format(amount);
}

export function formatEMI(amount, months = 12) {
  if (!amount) return '';
  return `${formatINR(Math.round(amount / months))}/mo`;
}

export function calculateDiscountPercent(price, mrp) {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
