---
name: gortex-app-navigation
description: "Work in the app · Navigation area — 21 symbols across 7 files (78% cohesion)"
---

# app · Navigation

21 symbols | 7 files | 78% cohesion

## When to Use

Use this skill when working on files in:
- `src/app/Pages/Home.tsx`
- `src/app/components/CTA.tsx`
- `src/app/components/Hero.tsx`
- `src/app/components/Navigation.tsx`
- `src/app/components/Showcase.tsx`
- `src/app/components/Trust.tsx`
- `src/app/components/ui/button.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/app/Pages/Home.tsx` | Home |
| `src/app/components/CTA.tsx` | onNavigateToContact, CTA, onNavigateToProduct, navigate |
| `src/app/components/Hero.tsx` | scrollToSection, Hero, element, id |
| `src/app/components/Navigation.tsx` | menuOpen, path, setMenuOpen, navigateTo, Navigation, ... |
| `src/app/components/Showcase.tsx` | Showcase |
| `src/app/components/Trust.tsx` | Trust |
| `src/app/components/ui/button.tsx` | Comp, Button |

## Entry Points

- `src/app/components/Navigation.tsx::Navigation`
- `src/app/components/Navigation.tsx::handleNavClick`
- `src/app/components/CTA.tsx::onNavigateToContact`
- `src/app/components/CTA.tsx::onNavigateToProduct`
- `src/app/components/Hero.tsx::Hero`

## Connected Communities

- **app/Pages +6 dirs** (3 cross-edges)
- **components/ui · buttonVariants** (1 cross-edges)
- **components/ui +1 dirs · cn** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-6")
explore(operation:"context", task:"understand app · Navigation", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/components/Navigation.tsx::Navigation"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
