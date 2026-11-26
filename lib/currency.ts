export const CURRENCY = "INR" as const;
export const CURRENCY_SYMBOL = "₹";

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: CURRENCY,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Full INR amount with Indian digit grouping, e.g. ₹1,23,456.78
 */
export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return inrFormatter.format(safe).replace(/[\u00a0\u202f]/g, " ");
}

/**
 * Compact INR amount without decimals, e.g. ₹1,23,456 — for axes and chips.
 */
export function formatINRShort(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `${CURRENCY_SYMBOL}${Math.round(safe).toLocaleString("en-IN")}`;
}
