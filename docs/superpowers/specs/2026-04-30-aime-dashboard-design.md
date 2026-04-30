# AIME Dashboard Design Improvements — Specification

**Date:** 2026-04-30  
**Project:** AIME — Autonomous Agentic Intelligence Platform  
**Status:** Design Approved

---

## Overview

Improve the AIME dashboard to create a cohesive, premium SaaS product with a distinctive Cyberpunk/SecOps aesthetic. Focus on high-impact polish while maintaining the current architecture.

---

## Design Selections

### Navigation: Compact Collapsed Sidebar
- 32px icons only, expandable on hover/click
- Maintains current header width (~48px)
- Tooltips on hover showing page name
- Click to expand and show labels
- Keep command palette (Ctrl+K) for power users

### Visual Identity: Cyberpunk/SecOps Theme
- **Background:** Deep dark (#0A0A0F) — current
- **Card backgrounds:** Translucent with subtle gradient (#121218 → #1A1A25)
- **Primary accent:** Electric purple (#A855F7) — maintains brand
- **Secondary accents:** Cyan (#06B6D4), Orange (#F97316), Green (#22C55E)
- **Status colors:** Green (active), Yellow (warning), Red (error), Cyan (idle)
- **Terminal green (#22C55E)** for live/active indicators with glow
- **Grid patterns:** Subtle grid overlay on backgrounds (optional)
- **Scan line effect:** Subtle CRT-style scan on hover states (optional)

### Components: Full Library
Add all missing components:

| Component | Purpose |
|-----------|---------|
| **Badge** | Status indicators (active, warning, error, idle) |
| **Tabs** | Content organization |
| **Avatar** | User/team display |
| **Skeleton** | Loading states |
| **DataTable** | Sortable, filterable tables with pagination |
| **DropdownMenu** | Action menus |
| **Toast** | Notifications |
| **EmptyState** | Zero-data states |
| **Tooltip** | Information on hover |

### Motion: Cyberpunk Animated
- **Pulse glow** on active agents (green glow pulse)
- **Scan line** animation on hover (top-to-bottom sweep)
- **Glitch effect** on status changes (brief RGB split)
- **Card lift** on hover (subtle translateY + shadow)
- **Page transitions:** Fade with stagger on lists
- **Chart animations:** Draw-in effect for graphs

### Responsive: Desktop Focus
- Minimal mobile pass
- Stack layouts below 768px
- Focus polish on desktop (1024px+)
- Touch targets minimum 44px on tablet

---

## Implementation Order

1. **Visual identity** — Extend Tailwind config with new colors, add card gradients
2. **Components** — Build missing UI components (Badge, Tabs, Avatar, Skeleton, DataTable, etc.)
3. **Sidebar navigation** — Replace header with compact sidebar
4. **Motion** — Add animations with Framer Motion
5. **Responsive** — Add breakpoints

---

## Acceptance Criteria

- [ ] Sidebar navigation works with hover tooltips and click expand
- [ ] Command palette still accessible
- [ ] Cyberpunk color palette applied consistently
- [ ] Badge, Tabs, Avatar, Skeleton, DataTable components exist
- [ ] Pulse animations on active agents
- [ ] Cards have hover lift effect
- [ ] Page transitions feel smooth
- [ ] Desktop layout works at 1024px+
- [ ] No layout breaks below 768px

---

## Notes

- Keep existing functionality intact
- Don't rewrite pages — update components only
- Maintain current route structure
- Preserve all 12 pages