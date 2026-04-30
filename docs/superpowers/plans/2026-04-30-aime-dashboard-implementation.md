# AIME Dashboard Design Improvements — Implementation Plan

> **For agentic workers:** Use subagent-driven-development (recommended) or executing-plans to implement this plan task-by-task.

**Goal:** Implement Cyberpunk/SecOps design improvements across navigation, visual identity, components, motion, and responsive.

**Architecture:** Sequential improvements building on existing React + Vite + Tailwind stack. Each task adds self-contained, testable functionality.

**Tech Stack:** React 19, Vite, TypeScript, Tailwind CSS, Framer Motion, Radix UI

---

## File Structure

### Current Structure
```
src/
├── components/ui/
│   ├── button.tsx       (exists)
│   ├── card.tsx        (exists)
│   ├── dialog.tsx       (exists)
│   ├── input.tsx       (exists)
│   ├── badge.tsx       (NEW)
│   ├── tabs.tsx        (NEW)
│   ├── avatar.tsx      (NEW)
│   ├── skeleton.tsx    (NEW)
│   ├── table.tsx       (NEW)
│   ├── dropdown.tsx    (NEW)
│   └── tooltip.tsx     (NEW)
│   ├── Layout.tsx      (modify)
│   └── Sidebar.tsx     (NEW - replace header)
├── pages/
│   ├── operations/*.tsx (modify - use new components)
│   └── saas/*.tsx    (modify - use new components)
├── data/
│   └── mock-*.ts      (exists)
├── lib/utils.ts        (exists)
```

---

## Task 1: Extend Tailwind Colors

**Files:**
- Create: `tailwind.config.js` backup first
- Modify: `tailwind.config.js`
- Modify: `src/index.css`

- [ ] **Step 1: Extend color palette in Tailwind config**

Add cyberpunk colors to `tailwind.config.js`:
```javascript
colors: {
  ...existing colors,
  // Extend with cyberpunk palette
  terminal: {
    DEFAULT: '#22C55E',
    glow: '#4ADE80',
    dim: '#166534',
  },
  neon: {
    purple: '#A855F7',
    cyan: '#06B6D4',
    orange: '#F97316',
  },
  surface: {
    elevated: '#1A1A25',
    overlay: '#121218',
  },
}
```

- [ ] **Step 2: Update CSS variables**

In `src/index.css`, add gradient backgrounds and glow effects:
```css
@layer base {
  :root {
    /* Existing variables */
  }
  
  /* Card gradient background */
  .bg-card-gradient {
    background: linear-gradient(145deg, #1A1A25 0%, #121218 100%);
  }
  
  /* Glow effects */
  .glow-terminal {
    box-shadow: 0 0 20px rgba(34, 197, 94, 0.4);
  }
  
  .glow-primary {
    box-shadow: 0 0 20px rgba(168, 85, 247, 0.4);
  }
}
```

- [ ] **Step 3: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 4: Commit**

```bash
git add tailwind.config.js src/index.css
git commit -m "feat: extend cyberpunk color palette"
```

---

## Task 2: Badge Component

**Files:**
- Create: `src/components/ui/badge.tsx`
- Test: Use in any page

- [ ] **Step 1: Write Badge component**

```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary/20 text-primary",
        secondary: "bg-secondary/20 text-secondary",
        success: "bg-terminal/20 text-terminal",
        warning: "bg-warning/20 text-warning",
        destructive: "bg-destructive/20 text-destructive",
        outline: "border border-border text-foreground",
        ghost: "bg-muted/50 text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}
```

- [ ] **Step 2: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/badge.tsx
git commit -m "feat: add Badge component"
```

---

## Task 3: Tabs Component

**Files:**
- Create: `src/components/ui/tabs.tsx` (using @radix-ui/react-tabs)

- [ ] **Step 1: Write Tabs component**

```tsx
import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import { cn } from "@/lib/utils"

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
      className
    )}
    {...props}
  />
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm",
      className
    )}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
```

- [ ] **Step 2: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/tabs.tsx
git commit -m "feat: add Tabs component"
```

---

## Task 4: Avatar Component

**Files:**
- Create: `src/components/ui/avatar.tsx`

- [ ] **Step 1: Write Avatar component**

```tsx
import * as React from "react"
import { cn } from "@/lib/utils"

const Avatar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
      className
    )}
    {...props}
  />
))
Avatar.displayName = "Avatar"

const AvatarImage = React.forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>(({ className, ...props }, ref) => (
  <img
    ref={ref}
    className={cn("aspect-square h-full w-full", className)}
    {...props}
  />
))
AvatarImage.displayName = "AvatarImage"

const AvatarFallback = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-muted font-medium",
      className
    )}
    {...props}
  />
))
AvatarFallback.displayName = "AvatarFallback"

export { Avatar, AvatarImage, AvatarFallback }
```

- [ ] **Step 2: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/avatar.tsx
git commit -m "feat: add Avatar component"
```

---

## Task 5: Skeleton Component

**Files:**
- Create: `src/components/ui/skeleton.tsx`

- [ ] **Step 1: Write Skeleton component**

```tsx
import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
```

- [ ] **Step 2: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/skeleton.tsx
git commit -m "feat: add Skeleton component"
```

---

## Task 6: DataTable Component

**Files:**
- Create: `src/components/ui/table.tsx` (basic table structure)

- [ ] **Step 1: Write Table components**

```tsx
import * as React from "react"
import { cn } from "@/lib/utils"

const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-auto">
    <table
      ref={ref}
      className={cn("w-full caption-bottom text-sm", className)}
      {...props}
    />
  </div>
))
Table.displayName = "Table"

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />
))
TableHeader.displayName = "TableHeader"

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />
))
TableBody.displayName = "TableBody"

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
      className
    )}
    {...props}
  />
))
TableFooter.displayName = "TableFooter"

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
      className
    )}
    {...props}
  />
))
TableRow.displayName = "TableRow"

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
      className
    )}
    {...props}
  />
))
TableHead.displayName = "TableHead"

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", className)}
    {...props}
  />
))
TableCell.displayName = "TableCell"

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-4 text-sm text-muted-foreground", className)}
    {...props}
  />
))
TableCaption.displayName = "TableCaption"

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
```

- [ ] **Step 2: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/table.tsx
git commit -m "feat: add Table components"
```

---

## Task 7: Tooltip Component

**Files:**
- Create: `src/components/ui/tooltip.tsx` (using @radix-ui/react-tooltip)

- [ ] **Step 1: Write Tooltip component**

```tsx
import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"
import { cn } from "@/lib/utils"

const TooltipProvider = TooltipPrimitive.Provider

const Tooltip = TooltipPrimitive.Root

const TooltipTrigger = TooltipPrimitive.Trigger

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 overflow-hidden rounded-md border bg-card px-3 py-1.5 text-sm text-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
))
TooltipContent.displayName = TooltipPrimitive.Content.displayName

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
```

- [ ] **Step 2: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/tooltip.tsx
git commit -m "feat: add Tooltip component"
```

---

## Task 8: Create Sidebar Navigation

**Files:**
- Create: `src/components/Sidebar.tsx`
- Modify: `src/components/Layout.tsx`

- [ ] **Step 1: Write Sidebar component**

```tsx
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  Globe, Activity, Shield, Layers, Terminal, 
  Settings, DollarSign, UserPlus, Building2
} from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from './ui/tooltip'

const navItems = [
  // Operations
  { id: 'swarm', name: 'Swarm Visualizer', path: '/operations/swarm', icon: Globe, category: 'Operations' },
  { id: 'ioc', name: 'IOC Intelligence', path: '/operations/ioc', icon: Activity, category: 'Operations' },
  { id: 'hitl', name: 'HITL Governance', path: '/operations/hitl', icon: Shield, category: 'Operations' },
  { id: 'defense', name: 'Defense Depth', path: '/operations/defense', icon: Layers, category: 'Operations' },
  { id: 'performance', name: 'Performance', path: '/operations/performance', icon: Terminal, category: 'Operations' },
  // Settings
  { id: 'integrations', name: 'Integrations', path: '/settings/integrations', icon: Settings, category: 'Settings' },
  // SaaS
  { id: 'subscription', name: 'Subscription', path: '/saas/subscription', icon: DollarSign, category: 'SaaS' },
  { id: 'usage', name: 'Usage', path: '/saas/usage', icon: Activity, category: 'SaaS' },
  { id: 'billing', name: 'Billing', path: '/saas/billing', icon: DollarSign, category: 'SaaS' },
  { id: 'team', name: 'Team', path: '/saas/team', icon: UserPlus, category: 'SaaS' },
  { id: 'organization', name: 'Organization', path: '/saas/organization', icon: Building2, category: 'SaaS' },
  { id: 'pricing', name: 'Pricing', path: '/saas/pricing', icon: DollarSign, category: 'SaaS' },
]

export function Sidebar() {
  const [expanded, setExpanded] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <TooltipProvider delayDuration={200}>
      <aside 
        className={`fixed left-0 top-12 bottom-0 border-r border-border bg-card/50 backdrop-blur transition-all duration-300 ${
          expanded ? 'w-56' : 'w-12'
        }`}
      >
        <div className="flex flex-col h-full">
          <button
            onClick={() => setExpanded(!expanded)}
            className="h-12 flex items-center justify-center border-b border-border hover:bg-accent transition-colors"
          >
            <span className="text-xs text-muted-foreground">{expanded ? '◀' : '▶'}</span>
          </button>
          
          <nav className="flex-1 py-2 overflow-y-auto">
            {navItems.map((item) => (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => navigate(item.path)}
                    className={`w-full h-10 flex items-center gap-3 px-3 transition-colors ${
                      location.pathname === item.path 
                        ? 'bg-primary/20 text-primary' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    }`}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    {expanded && (
                      <span className="text-sm truncate">{item.name}</span>
                    )}
                  </button>
                </TooltipTrigger>
                {!expanded && (
                  <TooltipContent side="right">
                    {item.name}
                  </TooltipContent>
                )}
              </Tooltip>
            ))}
          </nav>
        </div>
      </aside>
    </TooltipProvider>
  )
}
```

- [ ] **Step 2: Update Layout to use Sidebar**

```tsx
import { Outlet } from 'react-router-dom'
import { Command } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { CommandPalette } from './CommandPalette'

export function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <CommandPalette />
      <Sidebar />
      <header className="fixed top-0 right-0 left-12 h-12 border-b border-border bg-card/50 backdrop-blur flex items-center px-4 justify-between z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-bold">A</span>
          </div>
          <span className="font-mono font-semibold">AIMI</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Command className="w-3 h-3" />
          <span>K</span>
        </div>
      </header>
      <main className="pt-12 pl-12">
        <Outlet />
      </main>
    </div>
  )
}
```

- [ ] **Step 3: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 4: Commit**

```bash
git add src/components/Sidebar.tsx src/components/Layout.tsx
git commit -m "feat: add compact sidebar navigation"
```

---

## Task 9: Add Motion Animations

**Files:**
- Modify: `src/pages/operations/SwarmVisualizer.tsx`
- Modify: `src/components/ui/card.tsx`

- [ ] **Step 1: Add cyberpunk pulse animation to CSS**

In `src/index.css`:
```css
@keyframes pulse-glow {
  0%, 100% { 
    box-shadow: 0 0 5px rgba(34, 197, 94, 0.4);
  }
  50% { 
    box-shadow: 0 0 20px rgba(34, 197, 94, 0.8), 0 0 30px rgba(34, 197, 94, 0.4);
  }
}

.animate-pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}

@keyframes scan-line {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100%); }
}

.scan-line-effect {
  position: relative;
  overflow: hidden;
}

.scan-line-effect::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #22C55E, transparent);
  animation: scan-line 2s linear infinite;
}
```

- [ ] **Step 2: Add card hover lift**

In Card component, add hover effect:
```tsx
// In card.tsx, add hover:translate-y-1 to className
className={cn(
  "rounded-xl border bg-card text-card-foreground shadow transition-all hover:translate-y-[-2px] hover:shadow-lg",
  className
)}
```

- [ ] **Step 3: Add page transitions to pages that need them**

Add simple fade wrapper to page components.

- [ ] **Step 4: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 5: Commit**

```bash
git add src/index.css src/components/ui/card.tsx
git commit -m "feat: add cyberpunk animations"
```

---

## Task 10: Update Existing Pages to Use New Components

**Files:**
- Modify: `src/pages/operations/IOCIntelligenceFeed.tsx` (use Badge, Table)
- Modify: `src/pages/operations/SwarmVisualizer.tsx` (use Badge, animate)

- [ ] **Step 1: Update IOC page with Badge and Table**

Replace inline badges with Badge component, table with Table components.

- [ ] **Step 2: Update Swarm page with animations**

Add animate-pulse-glow to active agents.

- [ ] **Step 3: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 4: Commit**

```bash
git add src/pages/operations/IOCIntelligenceFeed.tsx src/pages/operations/SwarmVisualizer.tsx
git commit -m "feat: update pages with new components"
```

---

## Task 11: Responsive Desktop-First

**Files:**
- Modify: `src/index.css` (add breakpoint utilities)
- Modify: `src/components/Sidebar.tsx` (hide on mobile)

- [ ] **Step 1: Add basic responsive utilities**

```css
@media (max-width: 768px) {
  .sidebar-desktop {
    display: none;
  }
}
```

- [ ] **Step 2: Add mobile header toggle**

Add hamburger menu for mobile in Layout.

- [ ] **Step 3: Run build to verify**

Run: `npm run build`
Expected: Success

- [ ] **Step 4: Commit**

```bash
git add src/index.css src/components/Sidebar.tsx
git commit -m "feat: add responsive basics"
```

---

## Task 12: Final Polish & Verify

- [ ] **Step 1: Run full build**

Run: `npm run build`
Expected: No errors

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: No critical errors

- [ ] **Step 3: Test dev server**

Run: `npm run dev` (quick check)
Expected: Server starts

- [ ] **Step 4: Final commit**

```bash
git add .
git commit -m "feat: implement dashboard design improvements"
```

---

## Spec Coverage Check

| Spec Requirement | Task |
|-----------------|------|
| Compact collapsed sidebar | Task 8 |
| Cyberpunk colors | Task 1 |
| Badge, Tabs, Avatar, Skeleton, Table, Tooltip | Tasks 2-7 |
| Pulse animations | Task 9 |
| Card hover lift | Task 9 |
| Desktop responsive | Task 11 |

---

## Plan Complete

Two execution options:

**1. Subagent-Driven (recommended)** — I dispatch a subagent per task, review between tasks  
**2. Inline Execution** — Execute tasks in this session

Which approach?