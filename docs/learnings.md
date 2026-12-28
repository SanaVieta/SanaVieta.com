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
  Shopify merges quantities and doubles the total. `CartContext.addToCart` swaps the existing
  line in place via `Shopify.actions.updateCart`.

## 2026-12-27 — npm install failed on React 19 peer ranges

- **`react-day-picker@8.10.1` rejects React 19.** npm's ERESOLVE stopped install because that
  release peers `react@^16.8 || ^17 || ^18`. `8.10.2` keeps the v8 API and adds `^19.0.0`.
- **`react-popper@2.3.0` still peers React 16–18.** After the DayPicker bump, npm failed on
  this unused package. It and unused `@popperjs/core` were removed so `npm install` can finish.
