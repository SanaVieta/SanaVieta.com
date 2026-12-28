import 'server-only';
import type { ShopifyScriptsI18n, ShopifyScriptsShop } from '@shopify/hydrogen';
import { i18n } from '@/lib/env';

export const shop: ShopifyScriptsShop = {
  shopId: process.env.SHOP_ID!,
  storefrontId: process.env.PUBLIC_STOREFRONT_ID || '0',
  myshopifyDomain: process.env.NEXT_PUBLIC_STORE_DOMAIN!,
};

export const scriptsI18n: ShopifyScriptsI18n = i18n;
