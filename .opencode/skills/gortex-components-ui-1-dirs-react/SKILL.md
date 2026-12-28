---
name: gortex-components-ui-1-dirs-react
description: "Work in the components/ui +1 dirs · react area — 45 symbols across 9 files (85% cohesion)"
---

# components/ui +1 dirs · react

45 symbols | 9 files | 85% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `external-call::stdlib:react`
- `src/app/components/ui/carousel.tsx`
- `src/app/components/ui/form.tsx`
- `src/app/components/ui/input-otp.tsx`
- `src/app/components/ui/sidebar.tsx`
- `src/app/components/ui/skeleton.tsx`
- `src/app/components/ui/slider.tsx`
- `src/app/components/ui/use-mobile.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | isArray, addEventListener, removeEventListener, from |
| `external-call::stdlib:react` | react |
| `src/app/components/ui/carousel.tsx` | Carousel, setCanScrollPrev, handleKeyDown, canScrollPrev, scrollNext, ... |
| `src/app/components/ui/form.tsx` | FormItem, id |
| `src/app/components/ui/input-otp.tsx` | hasFakeCaret, inputOTPContext, char, isActive, InputOTPSlot |
| `src/app/components/ui/sidebar.tsx` | open, _open, state, isMobile, handleKeyDown, ... |
| `src/app/components/ui/skeleton.tsx` | Skeleton |
| `src/app/components/ui/slider.tsx` | Slider, _values |
| `src/app/components/ui/use-mobile.ts` | setIsMobile, useIsMobile, isMobile, onChange |

## Entry Points

- `src/app/components/ui/carousel.tsx::Carousel`
- `src/app/components/ui/sidebar.tsx::SidebarProvider`
- `src/app/components/ui/slider.tsx::Slider`
- `src/app/components/ui/sidebar.tsx::SidebarMenuSkeleton`
- `src/app/components/ui/sidebar.tsx::handleKeyDown`

## Connected Communities

- **components/ui +1 dirs · cn** (9 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-8")
explore(operation:"context", task:"understand components/ui +1 dirs · react", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/components/ui/carousel.tsx::Carousel"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
