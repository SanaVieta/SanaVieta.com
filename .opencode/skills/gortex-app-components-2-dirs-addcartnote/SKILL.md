---
name: gortex-app-components-2-dirs-addcartnote
description: "Work in the app/components +2 dirs · addCartNote area — 11 symbols across 3 files (83% cohesion)"
---

# app/components +2 dirs · addCartNote

11 symbols | 3 files | 83% cohesion

## When to Use

Use this skill when working on files in:
- `src/app/components/FeaturedProduct.tsx`
- `src/contexts/CartContext.tsx`
- `src/services/shopifyServices.ts`

## Key Files

| File | Symbols |
|------|---------|
| `src/app/components/FeaturedProduct.tsx` | value, handleQuantityChange |
| `src/contexts/CartContext.tsx` | addCartNote, content, cartId |
| `src/services/shopifyServices.ts` | note, cartId, cartId, content, addCartNote, ... |

## Entry Points

- `src/app/components/FeaturedProduct.tsx::handleQuantityChange`

## Connected Communities

- **contexts +1 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-33")
explore(operation:"context", task:"understand app/components +2 dirs · addCartNote", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/components/FeaturedProduct.tsx::handleQuantityChange"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
