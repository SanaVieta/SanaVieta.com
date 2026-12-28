import { useContext } from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ProductProvider, { ProductContext } from './ProductContext';
import type { ProductData } from '@/lib/product';

const product: ProductData = {
  productId: 'v',
  productTitle: 'SanaLymph',
  image: null,
  unitPrice: 69,
  quantityAvailable: 100,
  availableForSale: true,
  isPreOrder: false,
  releaseDate: null,
  sellingPlans: [32, 23, 15, 41].map((pct) => ({ id: `plan-${pct}`, discountPct: pct })),
};

describe('subscription packages', () => {
  it('uses one plan per package size as the only discount', () => {
    let got: [string | null, number][] = [];
    function Probe() {
      got = useContext(ProductContext).packages.map((p) => [p.sellingPlanId, p.subscribePrice]);
      return null;
    }
    render(
      <ProductProvider product={product}>
        <Probe />
      </ProductProvider>,
    );
    expect(got).toEqual([
      ['plan-15', 58.65],
      ['plan-23', 159.39],
      ['plan-32', 281.52],
      ['plan-41', 488.52],
    ]);
  });
});
