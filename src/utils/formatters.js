/**
 * Formats a number to percentage string (e.g., 88 -> "88%")
 * @param {number|string} value 
 * @returns {string}
 */
export const formatPercent = (value) => {
  if (value === undefined || value === null) return '0%';
  return `${value}%`;
};

/**
 * Returns a human-friendly current date string (e.g., "Friday, July 17, 2026")
 * @returns {string}
 */
export const formatCurrentDate = () => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};
