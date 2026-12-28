---
name: gortex-app-pages-6-dirs
description: "Work in the app/Pages +6 dirs area — 58 symbols across 11 files (86% cohesion)"
---

# app/Pages +6 dirs

58 symbols | 11 files | 86% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/Pages/About.tsx`
- `src/app/Pages/Contact.tsx`
- `src/app/Pages/Product.tsx`
- `src/app/components/About.tsx`
- `src/app/components/Benefits.tsx`
- `src/app/components/ui/badge.tsx`
- `src/app/components/ui/card.tsx`
- `src/contexts/ProductContext.tsx`
- `src/hooks/useNavigateToSection.ts`
- `src/types/ProductPackage.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | find, map, getElementById, toFixed |
| `src/app/Pages/About.tsx` | commitments, values, About |
| `src/app/Pages/Contact.tsx` | formData, handleChange, setFormData, handleSubmit, Contact |
| `src/app/Pages/Product.tsx` | pkg, setRedirecting, cart, packages, isSoldOut, ... |
| `src/app/components/About.tsx` | About |
| `src/app/components/Benefits.tsx` | Benefits |
| `src/app/components/ui/badge.tsx` | Comp, Badge, badgeVariants |
| `src/app/components/ui/card.tsx` | Card, CardContent |
| `src/contexts/ProductContext.tsx` | IProductContext |
| `src/hooks/useNavigateToSection.ts` | location, useNavigateToSection |
| `src/types/ProductPackage.ts` | ProductPackage |

## Entry Points

- `src/app/Pages/Product.tsx::Product`
- `src/app/Pages/About.tsx::About`
- `src/app/Pages/Contact.tsx::Contact`
- `src/app/components/ui/badge.tsx::Badge`

## Connected Communities

- **components/ui +1 dirs · cn** (3 cross-edges)
- **. +1 dirs · resolveId** (2 cross-edges)
- **app/components +2 dirs · FeaturedProduct** (2 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-4")
explore(operation:"context", task:"understand app/Pages +6 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/Pages/Product.tsx::Product"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
