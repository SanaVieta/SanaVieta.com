'use client';
import type { ShopifyScriptsI18n, ShopifyScriptsShop } from '@shopify/hydrogen';
import { ShopifyScripts } from '@shopify/hydrogen/react';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import CartProvider from '@/contexts/CartContext';
import ProductProvider from '@/contexts/ProductContext';
import { CartProvider as HydrogenCartProvider } from '@/lib/cart';
import type { cartHandlers } from '@/lib/cart-handlers';
import type { ProductData } from '@/lib/product';
import { routeTemplates } from '@/lib/route-templates';

type CartHandlerData = Awaited<ReturnType<typeof cartHandlers.get>>['data'];

type ProvidersProps = {
  cartData: Promise<CartHandlerData>;
  product: ProductData;
  shop: ShopifyScriptsShop;
  i18n: ShopifyScriptsI18n;
  children: ReactNode;
};

export default function Providers({ cartData, product, shop, i18n, children }: ProvidersProps) {
  const router = useRouter();
  return (
    <>
      <ShopifyScripts shop={shop} i18n={i18n} routes={routeTemplates} navigate={(url) => router.push(url)} />
      <HydrogenCartProvider initialData={cartData}>
        <CartProvider>
          <ProductProvider product={product}>{children}</ProductProvider>
        </CartProvider>
      </HydrogenCartProvider>
    </>
  );
}
