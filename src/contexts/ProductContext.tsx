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

const PACKAGE_TIERS = [
  { id: '1-bottle' as const, name: 'Starter', bottles: 1, savings: 0, badge: 'Trial Size', frequency: 'every 30 days' },
  { id: '3-bottle' as const, name: 'Most Popular', bottles: 3, savings: 15, badge: 'Best Value', frequency: 'every 3 months', popular: true },
  { id: '6-bottle' as const, name: 'Best Deal', bottles: 6, savings: 25, badge: 'Maximum Savings', frequency: 'every 6 months' },
  { id: '12-bottle' as const, name: 'Ultimate Value', bottles: 12, savings: 33, badge: 'Best Price', frequency: 'every 12 months', ultimate: true },
] as const;

function buildPackages(
  unitPrice: number,
  quantityAvailable: number,
  sellingPlan: ProductData['sellingPlan'],
): ProductPackage[] {
  const subscribeDiscountPct = sellingPlan?.discountPct ?? 0;
  return PACKAGE_TIERS.filter((tier) => quantityAvailable >= tier.bottles).map((tier) => {
    const pricePerBottle = Math.round(unitPrice * (1 - tier.savings / 100) * 100) / 100;
    const subscribePricePerBottle =
      Math.round(pricePerBottle * (1 - subscribeDiscountPct / 100) * 100) / 100;
    return {
      ...tier,
      price: Math.round(pricePerBottle * tier.bottles * 100) / 100,
      subscribePrice: Math.round(subscribePricePerBottle * tier.bottles * 100) / 100,
      pricePerBottle,
      subscribePricePerBottle,
      subscribeSavings: Math.round(100 - (subscribePricePerBottle / unitPrice) * 100),
      sellingPlanId: sellingPlan?.id ?? null,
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
      packages: buildPackages(product.unitPrice ?? 0, product.quantityAvailable ?? 0, product.sellingPlan),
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
