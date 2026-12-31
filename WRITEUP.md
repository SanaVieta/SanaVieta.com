# Sold-out state: Shop Now link, no home page price, stray "0" fix

## Changes
- Home featured product: removed the price.
- Home featured product: when sold out, a "Shop Now" button linking to `/product` replaces the
  sold-out message.
- Home and product pages: no more "0" rendered when stock is zero.

## Verification
- Type check (`tsc --noEmit`) and Vitest (5 tests) pass.
- In the browser, with the product sold out: the home page button reached `/product`, and the
  stray "0" was gone from both pages.
- `yarn typecheck` did not run (stale lockfile error), so `hydrogen gql check` was not run. No
  queries changed.

## Notes
- The home page shows no price even when the product is in stock, next to the quantity selector
  and Buy Now.
- `/product` still shows sold out, so "Shop Now" does not yet lead to a purchase.
- The product page change has no automated test.
