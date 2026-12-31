# Learnings

## 2026-12-17 — Vite → Next.js + Hydrogen migration

- **Type errors hid behind Vite.** Vite transpiles without type-checking, so `ui/sidebar.tsx`,
  `ui/sonner.tsx` (type imports under `verbatimModuleSyntax`) and `Pages/Contact.tsx` (unused
  form code) had errors nobody saw. `next build` type-checks, so they now fail the build.
  Run `yarn typecheck` before pushing.
- **Case-only filenames on macOS.** `src/app/Layout.tsx` and Next's `src/app/layout.tsx` are the
  same file on a case-insensitive disk; writing one silently overwrites the other. Use
  `git mv` through a temp name for case-only renames.
- **Static image imports differ.** Vite returns a URL string; Next returns `StaticImageData`.
  Use `img.src`.
- **Single-package cart.** Choosing a package must replace the cart line, not add to it, or
  Shopify merges quantities and doubles the total. `CartContext.addToCart` removes the
  old line and adds a new one via `Shopify.actions.updateCart`; updating in place keeps the old
  selling plan, so a one-time purchase stayed a subscription.

## 2026-12-27 — npm install failed on React 19 peer ranges

- **`react-day-picker@8.10.1` rejects React 19.** npm's ERESOLVE stopped install because that
  release peers `react@^16.8 || ^17 || ^18`. `8.10.2` keeps the v8 API and adds `^19.0.0`.
- **`react-popper@2.3.0` still peers React 16–18.** After the DayPicker bump, npm failed on
  this unused package. It and unused `@popperjs/core` were removed so `npm install` can finish.

## 2026-12-28 — Subscription prices didn't match what Shopify charged

- **Two discounts stacked.** The app used the first selling plan (32%) for every package, and
  Shopify added a quantity-based "Subscribe and save" automatic discount on top. Each package now
  uses the plan matching its `subscribePct`, and those automatic discounts are deactivated.
- **Check displayed prices against `cart.cost.totalAmount`**, not against app math.
- **Toggling One-Time / Subscribe didn't touch the cart**, so the checkout button could show one
  price and charge another. The button now re-applies the selected package before redirecting.

## 2026-12-31 — Stray "0" on the sold-out product

- **`number && condition` renders `0` in JSX** when the number is 0. Make render flags booleans.
