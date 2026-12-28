'use client';
import type { ShopifyGlobal } from '@shopify/hydrogen';
import { createContext, type ReactNode, useCallback, useMemo, useRef } from 'react';
import { useCart } from '@/lib/cart';
import type { Cart, CartContextType } from '@/types/cart';

const defaultCartContext: CartContextType = {
  cart: null,
  addToCart: () => Promise.resolve(),
  redirectToCheckout: () => {},
  addCartNote: () => Promise.resolve(),
};

export const CartContext = createContext<CartContextType>(defaultCartContext);

function cartActions() {
  const actions = (window as unknown as { Shopify?: ShopifyGlobal }).Shopify?.actions;
  if (!actions || actions.updateCart.isDefault()) {
    throw new Error('Shopify cart actions are not ready');
  }
  return actions;
}

/**
 * Adapts Hydrogen's cart store to the app's single-package cart: choosing a package
 * replaces whatever is in the cart. Changes go through Shopify Standard Actions, so the
 * store applies them optimistically and stays in sync.
 */
export default function CartProvider({ children }: { children: ReactNode }) {
  const data = useCart((state) => state.data);
  const readyPromise = useCart((state) => state.readyPromise);
  const dataRef = useRef(data);
  dataRef.current = data;

  const cart: Cart | null = data.id ? data : null;

  const addToCart = useCallback(
    async (merchandiseId: string, quantity: number, sellingPlanId?: string) => {
      await readyPromise;
      const { updateCart } = cartActions();
      const [first, ...rest] = dataRef.current.lines.nodes;
      // Each update/removal is its own call; Standard Actions only batch additions.
      for (const line of rest) {
        await updateCart({ lines: [{ id: line.id, quantity: 0 }] });
      }
      // With an existing line this swaps it in place; otherwise it adds (and creates the cart).
      const line = { merchandiseId, quantity, sellingPlanId };
      await updateCart({ lines: [first ? { ...line, id: first.id } : line] });
    },
    [readyPromise],
  );

  const addCartNote = useCallback(async (note: string) => {
    await cartActions().updateCart({ note });
  }, []);

  const redirectToCheckout = useCallback(() => {
    // Hydrogen's /checkout route (handled in proxy.ts) redirects to the cart's checkoutUrl.
    window.location.href = '/checkout';
  }, []);

  const value = useMemo(
    () => ({ cart, addToCart, addCartNote, redirectToCheckout }),
    [cart, addToCart, addCartNote, redirectToCheckout],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
