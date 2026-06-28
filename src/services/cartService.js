export const CART_STORAGE_KEY = 'wyze-bundle-builder';

const defaultCartItems = {
  'wyze-cam-v4': { selectedVariant: 'White', quantities: { White: 1, Grey: 0, Black: 0 } },
  'wyze-cam-pan-v3': { selectedVariant: 'White', quantities: { White: 2, Black: 0 } },
  'motion-sensor': { quantity: 2 },
  'sense-hub': { quantity: 1 },
  'microsd-card-256': { quantity: 2 },
  'cam-unlimited': { quantity: 1 }
};

const cloneCart = cartItems => JSON.parse(JSON.stringify(cartItems));

const getStorage = () => {
  if (typeof window === 'undefined') return null;
  return window.localStorage;
};

export const createDefaultCart = () => cloneCart(defaultCartItems);

export const loadCart = (storage = getStorage(), storageKey = CART_STORAGE_KEY) => {
  if (!storage) return createDefaultCart();

  try {
    const saved = storage.getItem(storageKey);
    return saved ? JSON.parse(saved) : createDefaultCart();
  } catch {
    return createDefaultCart();
  }
};

export const saveCart = (cartItems, storage = getStorage(), storageKey = CART_STORAGE_KEY) => {
  if (!storage) return;
  storage.setItem(storageKey, JSON.stringify(cartItems));
};

export const setCartQuantity = (cartItems, id, quantity, variant) => {
  const item = cartItems[id] || {};
  const nextQuantity = Math.max(0, quantity);

  if (variant) {
    return {
      ...cartItems,
      [id]: {
        ...item,
        selectedVariant: item.selectedVariant || variant,
        quantities: { ...(item.quantities || {}), [variant]: nextQuantity }
      }
    };
  }

  return { ...cartItems, [id]: { ...item, quantity: nextQuantity } };
};

export const setSelectedVariant = (cartItems, id, color) => ({
  ...cartItems,
  [id]: {
    ...(cartItems[id] || {}),
    selectedVariant: color,
    quantities: {
      ...(cartItems[id]?.quantities || {}),
      [color]: cartItems[id]?.quantities?.[color] || 0
    }
  }
});

export const getProductCardState = (cartItems, product) => {
  const item = cartItems[product.id] || {};
  const selectedColor = product.colors?.length ? (item.selectedVariant || product.colors[0]) : undefined;
  const quantity = selectedColor ? (item.quantities?.[selectedColor] || 0) : (item.quantity || 0);

  return { quantity, selectedColor };
};

export const hasSelectedProduct = (cartItems, product) => {
  const item = cartItems[product.id];

  return product.colors?.length
    ? Object.values(item?.quantities || {}).some(quantity => quantity > 0)
    : (item?.quantity || 0) > 0;
};

export const countSelectedProducts = (cartItems, products) => (
  products.filter(product => hasSelectedProduct(cartItems, product)).length
);

export const getCartLines = (cartItems, products) => products.flatMap(product => {
  const item = cartItems[product.id];
  if (!item) return [];

  if (product.colors?.length) {
    return Object.entries(item.quantities || {})
      .filter(([, quantity]) => quantity > 0)
      .map(([variant, quantity]) => ({ product, quantity, variant, key: `${product.id}-${variant}` }));
  }

  return item.quantity > 0
    ? [{ product, quantity: item.quantity, variant: null, key: product.id }]
    : [];
});
