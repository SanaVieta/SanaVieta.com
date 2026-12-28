import 'server-only';

export const i18n = { country: 'US', language: 'EN' } as const;

export const storefrontConfig = {
  storeDomain: process.env.NEXT_PUBLIC_STORE_DOMAIN!,
  publicStorefrontToken: process.env.NEXT_PUBLIC_STOREFRONT_API_TOKEN || undefined,
};
