---
name: gortex-app-components-2-dirs-featuredproduct
description: "Work in the app/components +2 dirs · FeaturedProduct area — 31 symbols across 5 files (82% cohesion)"
---

# app/components +2 dirs · FeaturedProduct

31 symbols | 5 files | 82% cohesion

## When to Use

Use this skill when working on files in:
- `src/app/components/FeaturedProduct.tsx`
- `src/app/components/Spinner.tsx`
- `src/app/components/ui/select.tsx`
- `src/hooks/useCartContext.ts`
- `src/hooks/useProductContext.ts`

## Key Files

| File | Symbols |
|------|---------|
| `src/app/components/FeaturedProduct.tsx` | quantityAvailable, availableForSale, isCalculating, image, productId, ... |
| `src/app/components/Spinner.tsx` | Spinner, colors |
| `src/app/components/ui/select.tsx` | Select, SelectGroup, SelectValue, SelectItem |
| `src/hooks/useCartContext.ts` | useCartContext |
| `src/hooks/useProductContext.ts` | useProductContext |

## Entry Points

- `src/app/components/FeaturedProduct.tsx::FeaturedProduct`

## Connected Communities

- **app/Pages +6 dirs** (1 cross-edges)
- **components/ui +1 dirs · cn** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-16")
explore(operation:"context", task:"understand app/components +2 dirs · FeaturedProduct", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/components/FeaturedProduct.tsx::FeaturedProduct"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
