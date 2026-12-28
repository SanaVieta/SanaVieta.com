---
name: gortex-components-ui-getpayloadconfigfrompayload
description: "Work in the components/ui · getPayloadConfigFromPayload area — 12 symbols across 1 files (69% cohesion)"
---

# components/ui · getPayloadConfigFromPayload

12 symbols | 1 files | 69% cohesion

## When to Use

Use this skill when working on files in:
- `src/app/components/ui/chart.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/app/components/ui/chart.tsx` | getPayloadConfigFromPayload, key, ChartConfig, config, payload, ... |

## Entry Points

- `src/app/components/ui/chart.tsx::ChartLegendContent`

## Connected Communities

- **components/ui +1 dirs · cn** (2 cross-edges)
- **app/Pages +6 dirs** (1 cross-edges)
- **components/ui +1 dirs · react** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-11")
explore(operation:"context", task:"understand components/ui · getPayloadConfigFromPayload", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/components/ui/chart.tsx::ChartLegendContent"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
