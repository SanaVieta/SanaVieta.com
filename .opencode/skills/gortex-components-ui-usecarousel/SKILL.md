---
name: gortex-components-ui-usecarousel
description: "Work in the components/ui · useCarousel area — 15 symbols across 1 files (73% cohesion)"
---

# components/ui · useCarousel

15 symbols | 1 files | 73% cohesion

## When to Use

Use this skill when working on files in:
- `src/app/components/ui/carousel.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/app/components/ui/carousel.tsx` | CarouselNext, CarouselPrevious, orientation, orientation, scrollNext, ... |

## Entry Points

- `src/app/components/ui/carousel.tsx::CarouselContent`
- `src/app/components/ui/carousel.tsx::CarouselItem`
- `src/app/components/ui/carousel.tsx::CarouselNext`
- `src/app/components/ui/carousel.tsx::CarouselPrevious`

## Connected Communities

- **components/ui +1 dirs · cn** (4 cross-edges)
- **components/ui +1 dirs · react** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-10")
explore(operation:"context", task:"understand components/ui · useCarousel", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/components/ui/carousel.tsx::CarouselContent"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
