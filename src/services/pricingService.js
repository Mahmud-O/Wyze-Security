import { getCartLines } from './cartService';

export const getActivePrice = product => (
  product.discountedPrice !== null && product.discountedPrice !== undefined
    ? product.discountedPrice
    : product.price
);

export const getBillingSuffix = product => (product.billingPeriod ? `/${product.billingPeriod}` : '');

export const buildCartSummary = (cartItems, catalogSections) => {
  const sections = catalogSections.map(section => ({
    ...section,
    lines: getCartLines(cartItems, section.products)
  }));
  const allLines = sections.flatMap(section => section.lines);

  const subtotal = allLines.reduce((sum, { product, quantity }) => (
    sum + getActivePrice(product) * quantity
  ), 0);
  const originalTotal = allLines.reduce((sum, { product, quantity }) => (
    sum + product.price * quantity
  ), 0);

  return {
    sections,
    allLines,
    subtotal,
    originalTotal,
    savings: originalTotal - subtotal
  };
};
