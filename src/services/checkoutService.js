import { saveCart } from './cartService';

export const saveSystemDraft = cartItems => {
  saveCart(cartItems);
  return 'Your system has been saved.';
};

export const createCheckoutSession = () => (
  'Checkout confirmed - your system is ready!'
);
