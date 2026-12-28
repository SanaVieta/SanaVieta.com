---
name: gortex-components-ui-sidebarmenubutton
description: "Work in the components/ui · SidebarMenuButton area — 15 symbols across 2 files (77% cohesion)"
---

# components/ui · SidebarMenuButton

15 symbols | 2 files | 77% cohesion

## When to Use

Use this skill when working on files in:
- `src/app/components/ui/sidebar.tsx`
- `src/app/components/ui/tooltip.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/app/components/ui/sidebar.tsx` | useSidebar, sidebarMenuButtonVariants, SidebarMenuButton, toggleSidebar, Comp, ... |
| `src/app/components/ui/tooltip.tsx` | Tooltip, TooltipTrigger, TooltipProvider |

## Entry Points

- `src/app/components/ui/sidebar.tsx::SidebarTrigger`
- `src/app/components/ui/sidebar.tsx::SidebarMenuButton`

## Connected Communities

- **components/ui +1 dirs · cn** (3 cross-edges)
- **components/ui +1 dirs · react** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-21")
explore(operation:"context", task:"understand components/ui · SidebarMenuButton", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/components/ui/sidebar.tsx::SidebarTrigger"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
