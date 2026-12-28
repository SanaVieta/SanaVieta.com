# Fix subscription pricing

## Problem
Prices shown on the product page didn't match what Shopify charged.

- Every package used the first selling plan (32% off), and Shopify added a quantity-based
  "Subscribe and save" automatic discount on top.
- Switching from subscribe to one-time kept the selling plan on the cart line.
- Changing One-Time / Subscribe after picking a package didn't update the cart.

## Fix
- Each package uses the selling plan matching its discount (1/3/6/12 bottles: 15/23/32/41%).
- `addToCart` removes the old line and adds a new one.
- The checkout button re-applies the selected package before redirecting.

## Store change (not in this diff)
The four "Subscribe and save" automatic discounts were deactivated in SanaVietaTest. Any other
store needs the same, or the discounts stack again.

## Verification
- Vitest, including new tests for subscription prices and plan removal.
- Test carts for all 8 size and purchase-type combinations matched the calculated prices.

## Known gaps
- All four selling plans still deliver and bill monthly; the page says every 3, 6 or 12 months.
  Set the intervals in the subscription app before selling subscriptions.
- Selling plans don't enforce quantity, so a hand-built cart can get 1 bottle at 41% off.
- Changing quantity in the Featured product section makes the cart a one-time purchase.
