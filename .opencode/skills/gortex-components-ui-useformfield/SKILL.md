---
name: gortex-components-ui-useformfield
description: "Work in the components/ui · useFormField area — 21 symbols across 1 files (84% cohesion)"
---

# components/ui · useFormField

21 symbols | 1 files | 84% cohesion

## When to Use

Use this skill when working on files in:
- `src/app/components/ui/form.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/app/components/ui/form.tsx` | error, useFormField, fieldContext, formItemId, fieldState, ... |

## Entry Points

- `src/app/components/ui/form.tsx::FormMessage`
- `src/app/components/ui/form.tsx::FormDescription`
- `src/app/components/ui/form.tsx::FormLabel`

## Connected Communities

- **components/ui +1 dirs · cn** (3 cross-edges)
- **components/ui +1 dirs · react** (2 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-13")
explore(operation:"context", task:"understand components/ui · useFormField", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/components/ui/form.tsx::FormMessage"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
