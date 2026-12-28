import { useContext } from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CartProvider, { CartContext } from './CartContext';

const data = { id: 'c', lines: { nodes: [{ id: 'subscribed-line' }] } };
vi.mock('@/lib/cart', () => ({
  useCart: (select: (state: unknown) => unknown) =>
    select({ data, readyPromise: Promise.resolve() }),
}));

describe('CartContext.addToCart', () => {
  it('removes the old line before adding, so its selling plan cannot carry over', async () => {
    const updateCart = Object.assign(vi.fn(), { isDefault: () => false });
    Object.assign(window, { Shopify: { actions: { updateCart } } });
    let add!: (id: string, quantity: number) => Promise<void>;
    function Probe() {
      add = useContext(CartContext).addToCart;
      return null;
    }
    render(
      <CartProvider>
        <Probe />
      </CartProvider>,
    );
    await add('v', 3);
    expect(updateCart.mock.calls.map(([arg]) => arg.lines[0])).toEqual([
      { id: 'subscribed-line', quantity: 0 },
      { merchandiseId: 'v', quantity: 3, sellingPlanId: undefined },
    ]);
  });
});
