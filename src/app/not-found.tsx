import { handleShopifyRedirects } from '@shopify/hydrogen';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { routeTemplates } from '@/lib/route-templates';
import { getStorefrontClient } from '@/lib/storefront';

export default function NotFound() {
  return (
    <section className="container mx-auto px-4 py-24 text-center">
      <Suspense fallback={null}>
        <RedirectChecker />
      </Suspense>
      <h1 className="text-3xl font-bold text-[#1B5E20]">Page not found</h1>
    </section>
  );
}

async function RedirectChecker() {
  await connection();
  const url = (await headers()).get('x-storefront-url');
  if (url) {
    const result = await handleShopifyRedirects({
      request: new Request(url),
      routeTemplates,
      storefrontClient: await getStorefrontClient(),
    });
    const location = result?.headers.get('location');
    if (location) redirect(location);
  }
  return null;
}
