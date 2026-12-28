import type { CartData } from '@shopify/hydrogen';

export type Cart = CartData;

export type CartContextType = {
  cart: Cart | null;
  addToCart: (merchandiseId: string, quantity: number, sellingPlanId?: string) => Promise<void>;
  redirectToCheckout: () => void;
  addCartNote: (content: string) => Promise<void>;
};
