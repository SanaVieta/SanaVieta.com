'use client';
import { createContext, type ReactNode, useMemo } from 'react';
import type { ProductPackage } from '@/types/ProductPackage';
import type { ProductData } from '@/lib/product';

interface IProductContext {
  packages: ProductPackage[];
  productId: string | null | undefined;
  image: string | null | undefined;
  productTitle: string | null | undefined;
  unitPrice: number | null | undefined;
  quantityAvailable: number | null | undefined;
  availableForSale: boolean | null | undefined;
  isPreOrder: boolean | null | undefined;
  releaseDate: Date | null | undefined;
}

export const ProductContext = createContext<IProductContext>({
  packages: [],
  productId: null,
  image: null,
  productTitle: null,
  unitPrice: null,
  availableForSale: null,
  quantityAvailable: null,
  isPreOrder: null,
  releaseDate: null,
});

// subscribePct picks the Shopify selling plan with that discount; the plan is the only discount.
const PACKAGE_TIERS = [
  { id: '1-bottle' as const, name: 'Starter', bottles: 1, subscribePct: 15, savings: 0, badge: 'Trial Size', frequency: 'every 30 days' },
  { id: '3-bottle' as const, name: 'Most Popular', bottles: 3, subscribePct: 23, savings: 15, badge: 'Best Value', frequency: 'every 3 months', popular: true },
  { id: '6-bottle' as const, name: 'Best Deal', bottles: 6, subscribePct: 32, savings: 25, badge: 'Maximum Savings', frequency: 'every 6 months' },
  { id: '12-bottle' as const, name: 'Ultimate Value', bottles: 12, subscribePct: 41, savings: 33, badge: 'Best Price', frequency: 'every 12 months', ultimate: true },
] as const;

function buildPackages(
  unitPrice: number,
  quantityAvailable: number,
  sellingPlans: ProductData['sellingPlans'],
): ProductPackage[] {
  return PACKAGE_TIERS.filter((tier) => quantityAvailable >= tier.bottles).map((tier) => {
    const plan = sellingPlans.find((p) => p.discountPct === tier.subscribePct);
    const pricePerBottle = Math.round(unitPrice * (1 - tier.savings / 100) * 100) / 100;
    // Subscriptions discount the list price; one-time tier savings don't apply to them.
    const subscribePricePerBottle = plan
      ? Math.round(unitPrice * (1 - plan.discountPct / 100) * 100) / 100
      : pricePerBottle;
    return {
      ...tier,
      price: Math.round(pricePerBottle * tier.bottles * 100) / 100,
      subscribePrice: Math.round(subscribePricePerBottle * tier.bottles * 100) / 100,
      pricePerBottle,
      subscribePricePerBottle,
      subscribeSavings: Math.round(100 - (subscribePricePerBottle / unitPrice) * 100),
      sellingPlanId: plan?.id ?? null,
    };
  });
}

type ProductProviderProps = {
  product: ProductData;
  children: ReactNode;
};

export default function ProductProvider({ product, children }: ProductProviderProps) {
  const value = useMemo(
    () => ({
      packages: buildPackages(product.unitPrice ?? 0, product.quantityAvailable ?? 0, product.sellingPlans),
      productId: product.productId,
      image: product.image,
      productTitle: product.productTitle,
      unitPrice: product.unitPrice,
      availableForSale: product.availableForSale,
      quantityAvailable: product.quantityAvailable,
      isPreOrder: product.isPreOrder,
      releaseDate: product.releaseDate ? new Date(product.releaseDate) : null,
    }),
    [product],
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}
