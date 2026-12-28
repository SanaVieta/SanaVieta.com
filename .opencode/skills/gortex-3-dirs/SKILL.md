---
name: gortex-3-dirs
description: "Work in the . +3 dirs area — 27 symbols across 4 files (92% cohesion)"
---

# . +3 dirs

27 symbols | 4 files | 92% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/contexts/ProductContext.tsx`
- `src/services/shopifyServices.ts`
- `src/types/product.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | stringify |
| `src/contexts/ProductContext.tsx` | setQuantityAvailable, ProductProviderProps, unitPrice, packages, setAvailableForSale, ... |
| `src/services/shopifyServices.ts` | fetchProductData, response |
| `src/types/product.ts` | ProductsResponse |

## Entry Points

- `src/contexts/ProductContext.tsx::ProductProvider`

## Connected Communities

- **. +2 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-35")
explore(operation:"context", task:"understand . +3 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/contexts/ProductContext.tsx::ProductProvider"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
