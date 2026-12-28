---
name: gortex-1-dirs-resolveid
description: "Work in the . +1 dirs · resolveId area — 11 symbols across 3 files (78% cohesion)"
---

# . +1 dirs · resolveId

11 symbols | 3 files | 78% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/components/ui/chart.tsx`
- `vite.config.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | resolve, startsWith, replace, path |
| `src/app/components/ui/chart.tsx` | chartId, ChartContext, uniqueId, ChartContainer |
| `vite.config.ts` | filename, id, resolveId |

## Entry Points

- `src/app/components/ui/chart.tsx::ChartContainer`
- `vite.config.ts::resolveId@11`

## Connected Communities

- **components/ui +1 dirs · react** (1 cross-edges)
- **components/ui +1 dirs · cn** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-42")
explore(operation:"context", task:"understand . +1 dirs · resolveId", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/components/ui/chart.tsx::ChartContainer"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
