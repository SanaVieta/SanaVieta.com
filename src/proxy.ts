import {
  createShopifyRequestContext,
  createStorefrontClient,
  handleShopifyRoutes,
} from '@shopify/hydrogen';
import { NextResponse, type NextRequest } from 'next/server';
import { cartHandlers } from '@/lib/cart-handlers';
import { i18n, storefrontConfig } from '@/lib/env';
import { routeTemplates } from '@/lib/route-templates';

export function proxy(request: NextRequest) {
  const requestContext = createShopifyRequestContext({ request, i18n });
  const storefrontClient = createStorefrontClient({
    type: 'public',
    requestContext,
    config: storefrontConfig,
  });

  const shopifyRoute = handleShopifyRoutes({
    request,
    requestContext,
    storefrontClient,
    routeTemplates,
    handlers: [cartHandlers],
  });
  if (shopifyRoute) return shopifyRoute;

  const response = NextResponse.next({
    request: { headers: requestContext.getForwardedRequestHeaders() },
  });
  requestContext.applyResponseHeaders(response.headers);
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|_next/data|favicon.png).*)'],
};
