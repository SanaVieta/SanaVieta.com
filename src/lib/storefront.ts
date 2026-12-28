import 'server-only';
import { createShopifyRequestContext, createStorefrontClient } from '@shopify/hydrogen';
import { headers } from 'next/headers';
import { cache } from 'react';
import { i18n, storefrontConfig } from '@/lib/env';

export const getStorefrontClient = cache(async () => {
  const requestContext = createShopifyRequestContext({
    request: { headers: await headers() },
    i18n,
  });
  return createStorefrontClient({ type: 'public', requestContext, config: storefrontConfig });
});
