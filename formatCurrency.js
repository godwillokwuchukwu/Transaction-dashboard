// Arrow function: formats a raw number as Naira currency, e.g. 2500000 -> "₦2,500,000"
export const formatCurrency = (amount) => `₦${Number(amount).toLocaleString('en-NG')}`;
