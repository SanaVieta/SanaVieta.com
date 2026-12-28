---
name: gortex-contexts-1-dirs
description: "Work in the contexts +1 dirs area — 42 symbols across 2 files (89% cohesion)"
---

# contexts +1 dirs

42 symbols | 2 files | 89% cohesion

## When to Use

Use this skill when working on files in:
- `src/contexts/CartContext.tsx`
- `src/services/shopifyServices.ts`

## Key Files

| File | Symbols |
|------|---------|
| `src/contexts/CartContext.tsx` | response, merchandiseId, newCart, sellingPlanId, freshCartResponse, ... |
| `src/services/shopifyServices.ts` | fetchCartQuery, cartId, quantity, addCartLineQuery, quantity, ... |

## Entry Points

- `src/contexts/CartContext.tsx::addToCart`

## Connected Communities

- **. +3 dirs** (1 cross-edges)
- **app/Pages +6 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-34")
explore(operation:"context", task:"understand contexts +1 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/contexts/CartContext.tsx::addToCart"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
