---
name: gortex-1-dirs-cartprovider
description: "Work in the . +1 dirs · CartProvider area — 7 symbols across 2 files (84% cohesion)"
---

# . +1 dirs · CartProvider

7 symbols | 2 files | 84% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/contexts/CartContext.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | then |
| `src/contexts/CartContext.tsx` | setCart, props, cart, CartProvider, CartContextProps, ... |

## Entry Points

- `src/contexts/CartContext.tsx::CartProvider`

## Connected Communities

- **contexts +1 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-24")
explore(operation:"context", task:"understand . +1 dirs · CartProvider", format:"gcx")
relations(operation:"usages", target:{symbol:"src/contexts/CartContext.tsx::CartProvider"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
