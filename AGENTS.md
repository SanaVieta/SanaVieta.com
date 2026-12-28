# Agents.md for Next.JS checkout application

## Codebase structure

Next.js App Router app (`src/app`) with `@shopify/hydrogen` as the Shopify layer.

```
├── AGENTS.md
├── next.config.ts
├── package.json
├── postcss.config.mjs   # @tailwindcss/postcss
├── public
├── src
│   ├── app              # routes: page.tsx, about/, contact/, product/, layout.tsx, not-found.tsx
│   │   ├── components
│   │   └── Pages        # page bodies ('use client'), re-exported by the route files
│   ├── contexts
│   ├── hooks
│   ├── imports          # static images (import x from '...png'; use x.src)
│   ├── lib              # server-only Hydrogen modules: storefront client, product query, cart handlers
│   ├── proxy.ts         # Hydrogen handleShopifyRoutes: /api/cart, /checkout, SFAPI proxy, ...
│   ├── styles
│   ├── test
│   └── types
├── tsconfig.json
├── vitest.config.ts
└── yarn.lock
```

## Build Commands

```bash
yarn install
yarn dev       # dev server, http://localhost:3000
yarn build     # production build (also type-checks)
yarn start     # run production build
yarn typecheck # tsc + hydrogen gql check (validates gql() queries against the SFAPI schema)
yarn test      # vitest
```

## TypeScript

Type-check against the repo's own `tsconfig.json` (strict mode, target ES2022,
bundler module resolution, `@/*` path alias to repo root):

```bash
yarn typecheck
```

Do not hand-roll a separate tsconfig for single-file checks — it won't pick up the `@/*`
path mapping this one includes.

Format all TypeScript per the repo's `.prettierrc` (single quotes, semicolons, 2-space
indent, 100-char print width, trailing commas on multiline, parens around arrow params).

- `strict: true` — no implicit `any`, handle `null`/`undefined` explicitly.
- `moduleResolution: "bundler"` — import extensionless, no `.js` suffixes on relative TS
  imports.
- `isolatedModules: true` — every file must transpile standalone; re-export types with
  `export type`.
- `@/*` maps to `./src/*` — import via `@/app/...`, `@/lib/...`, `@/hooks/...` etc.
  rather than long relative paths.

## Key Directories (Quick Reference)

- `lib/product.ts` — server-side product query (`gql()` from `@shopify/hydrogen`); add new
  Storefront API queries in `lib/` server modules, never in client components
- `lib/cart-handlers.ts` + `proxy.ts` — Hydrogen cart server handlers served at `/api/cart`;
  checkout goes through Hydrogen's `/checkout` route to the cart's `checkoutUrl`
- `contexts/CartContext.tsx` — single-package cart API over Hydrogen's cart store (changes go
  through Shopify Standard Actions, loaded by `ShopifyScripts` in `app/providers.tsx`)
- `contexts/` — React contexts so components can read/update that state without prop
  drilling
- `hooks/` — thin hooks that consume the contexts and are what components actually import

## Development Tips

- Needs `NEXT_PUBLIC_STORE_DOMAIN` (bare `xxx.myshopify.com`), `NEXT_PUBLIC_STOREFRONT_API_TOKEN`
  and `SHOP_ID` in `.env` (see `.env.example`). Read env only in server modules (`src/lib/`),
  never from client components.

## Secrets and Env Safety

- Don't invent or hardcode real payment/identity provider credentials — this app only
  talks to the in-repo fakes.
- If real env vars are introduced later, never commit `.env.local` or paste secret values
  into chat, commits, or logs.

## Learning and Self-Improvement

- If you get corrected, or find a bug/mistake in the existing code while implementing a
  solution, document it in `docs/learnings.md`.
- When the `systematic-debugging` or `receiving-code-review` skill flows surface a root
  cause or a correction, that finding's write-up step is this file — don't drop it after
  the flow ends.

## Commit and PR Style

- Target branch: `candidate/<your-name>`.
- Include `WRITEUP.md` in the PR.

<!-- gortex:communities:start -->
## Community Skills

| Area | Description | Explore |
|------|-------------|---------|
| Components Ui 1 Dirs Cn | 164 symbols | `analyze(operation:"communities", id:"community-23")` |
| App Pages 6 Dirs | 58 symbols | `analyze(operation:"communities", id:"community-4")` |
| Components Ui 1 Dirs React | 45 symbols | `analyze(operation:"communities", id:"community-8")` |
| Contexts 1 Dirs | 42 symbols | `analyze(operation:"communities", id:"community-34")` |
| App Components 2 Dirs Featuredproduct | 31 symbols | `analyze(operation:"communities", id:"community-16")` |
| 3 Dirs | 27 symbols | `analyze(operation:"communities", id:"community-35")` |
| App Navigation | 21 symbols | `analyze(operation:"communities", id:"community-6")` |
| Components Ui Useformfield | 21 symbols | `analyze(operation:"communities", id:"community-13")` |
| Components Ui Sidebarmenubutton | 15 symbols | `analyze(operation:"communities", id:"community-21")` |
| Components Ui Usecarousel | 15 symbols | `analyze(operation:"communities", id:"community-10")` |
| Components Ui Getpayloadconfigfrompayload | 12 symbols | `analyze(operation:"communities", id:"community-11")` |
| App Components 2 Dirs Addcartnote | 11 symbols | `analyze(operation:"communities", id:"community-33")` |
| 1 Dirs Resolveid | 11 symbols | `analyze(operation:"communities", id:"community-42")` |
| 2 Dirs | 10 symbols | `analyze(operation:"communities", id:"community-31")` |
| Types Cart | 9 symbols | `analyze(operation:"communities", id:"community-38")` |
| React | 8 symbols | `analyze(operation:"communities", id:"community-41")` |
| Services Updatecart | 8 symbols | `analyze(operation:"communities", id:"community-37")` |
| 1 Dirs Cartprovider | 7 symbols | `analyze(operation:"communities", id:"community-24")` |
| Types Productnode | 7 symbols | `analyze(operation:"communities", id:"community-39")` |
| Services Removecartlinesquery | 6 symbols | `analyze(operation:"communities", id:"community-36")` |

<!-- gortex:communities:end -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
