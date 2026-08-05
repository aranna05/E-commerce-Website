/**
 * Formats a number as Bangladeshi Taka (BDT).
 * @param {number} amount - The amount to format
 * @param {object} [options] - Intl.NumberFormat options override
 * @returns {string} Formatted currency string e.g. "৳ 1,299"
 */
export function formatCurrency(amount, options = {}) {
  const formatted = new Intl.NumberFormat('en-BD', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    ...options,
  }).format(amount);
  return `৳ ${formatted}`;
}

/**
 * Calculates discount percentage between original and sale price.
 * @param {number} original
 * @param {number} sale
 * @returns {number} Discount percentage (rounded)
 */
export function discountPercent(original, sale) {
  if (!original || original <= 0) return 0;
  return Math.round(((original - sale) / original) * 100);
}
