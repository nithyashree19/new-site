// Utility currency formatter (INR) reused across components
const inrFormatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

export const formatINR = (value) => inrFormatter.format(value);

export default formatINR;
