// Arrow function: strips characters that have no business in a merchant
// search query, then trims and lowercases for consistent comparisons.
export const sanitizeQuery = (value = '') =>
  value
    .replace(/[^a-zA-Z0-9\s&'-]/g, '')
    .trim()
    .toLowerCase();

// Arrow function: guards against null/undefined merchant names when
// rendering data that may have come from an untrusted or partial source.
export const sanitizeMerchantName = (name) => (typeof name === 'string' ? name.trim() : 'Unknown merchant');
