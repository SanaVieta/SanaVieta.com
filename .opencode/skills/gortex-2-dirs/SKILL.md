---
name: gortex-2-dirs
description: "Work in the . +2 dirs area — 10 symbols across 3 files (76% cohesion)"
---

# . +2 dirs

10 symbols | 3 files | 76% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/components/ui/chart.tsx`
- `src/contexts/ProductContext.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | entries, filter |
| `src/app/components/ui/chart.tsx` | colorConfig, ChartStyle |
| `src/contexts/ProductContext.tsx` | quantityAvailable, subscribeDiscountPct, buildPackages, unitPrice, SellingPlanInfo, ... |

## Entry Points

- `src/app/components/ui/chart.tsx::ChartStyle`
- `src/contexts/ProductContext.tsx::buildPackages`

## Connected Communities

- **app/Pages +6 dirs** (3 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-31")
explore(operation:"context", task:"understand . +2 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/components/ui/chart.tsx::ChartStyle"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
