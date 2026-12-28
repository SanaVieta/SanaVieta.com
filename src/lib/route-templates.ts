import { createShopifyRouteTemplates } from '@shopify/hydrogen';

// The app renders a single product at /product and no other Shopify resource pages,
// so no standard route maps to a custom path. Add entries if that changes.
export const routeTemplates = createShopifyRouteTemplates({});
