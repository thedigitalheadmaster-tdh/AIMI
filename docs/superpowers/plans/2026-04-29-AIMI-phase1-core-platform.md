# Phase 1: Core Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up the React 19 + TypeScript project with dark theme, command palette navigation, routing, and the Swarm Visualizer foundation.

**Architecture:** Single React app with clean folder structure. Tailwind + Shadcn/ui for components, Framer Motion for animations. Mock data layer ready for real API swap later.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS, Shadcn/ui, Framer Motion, React Router v7, D3.js

---

## Project Setup

### Task 1: Initialize Vite + React + TypeScript Project

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `index.html`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "aimi-dashboard",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^7.1.0",
    "framer-motion": "^11.15.0",
    "d3": "^7.9.0",
    "recharts": "^2.15.0",
    "lucide-react": "^0.468.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.6.0",
    "class-variance-authority": "^0.7.1",
    "@radix-ui/react-dialog": "^1.1.4",
    "@radix-ui/react-dropdown-menu": "^2.1.4",
    "@radix-ui/react-select": "^2.1.4",
    "@radix-ui/react-tabs": "^1.1.2",
    "@radix-ui/react-tooltip": "^1.1.6",
    "@radix-ui/react-slot": "^1.1.1",
    "zustand": "^5.0.2"
  },
  "devDependencies": {
    "@types/react": "^19.0.6",
    "@types/react-dom": "^19.0.2",
    "@types/d3": "^7.4.3",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "~5.6.2",
    "vite": "^6.0.5",
    "tailwindcss": "^3.4.17",
    "postcss": "^8.4.49",
    "autoprefixer": "^10.4.20",
    "@eslint/js": "^9.17.0",
    "eslint": "^9.17.0",
    "@eslint/plugin-react": "^4.3.4",
    "globals": "^15.14.0",
    "typescript-eslint": "^8.18.2"
  }
}
```

- [ ] **Step 2: Create vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
```

- [ ] **Step 4: Create tsconfig.node.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 5: Create index.html**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AIMI - Autonomous Agentic Intelligence Platform</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 6: Install dependencies**

Run: `npm install`

- [ ] **Step 7: Commit**

```bash
git init
git add .
git commit -m "feat: initialize Vite + React 19 + TypeScript project"
```

---

### Task 2: Configure Tailwind CSS + Shadcn/ui

**Files:**
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `src/index.css`

- [ ] **Step 1: Create tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0F",
        foreground: "#FAFAFA",
        card: "#121218",
        cardForeground: "#FAFAFA",
        primary: "#A855F7",
        secondary: "#06B6D4",
        destructive: "#EF4444",
        warning: "#F59E0B",
        success: "#22C55E",
        muted: "#1E1E2E",
        accent: "#2A2A3E",
        border: "#2A2A3E",
        // Team colors
        team: {
          purple: "#A855F7",
          red: "#EF4444",
          blue: "#06B6D4",
          fraud: "#F97316",
          compliance: "#22C55E",
        }
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 2: Create postcss.config.js**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 3: Create src/index.css**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 4%;
    --foreground: 0 0% 98%;
    --card: 240 10% 8%;
    --card-foreground: 0 0% 98%;
    --primary: 263 70% 64%;
    --primary-foreground: 0 0% 98%;
    --secondary: 187 86% 53%;
    --secondary-foreground: 0 0% 98%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 98%;
    --warning: 38 92% 50%;
    --success: 142 71% 45%;
    --muted: 240 10% 15%;
    --accent: 240 15% 20%;
    --border: 240 15% 20%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground font-sans antialiased;
  }
}
```

- [ ] **Step 4: Commit**

```bash
git add tailwind.config.js postcss.config.js src/index.css
git commit -m "feat: configure Tailwind CSS with dark theme tokens"
```

---

### Task 3: Create Project Structure and Base Components

**Files:**
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/lib/utils.ts`
- Create: `src/components/ui/button.tsx`
- Create: `src/components/ui/card.tsx`

- [ ] **Step 1: Create src/lib/utils.ts**

```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

- [ ] **Step 2: Create src/components/ui/button.tsx**

```typescript
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

- [ ] **Step 3: Create src/components/ui/card.tsx**

```typescript
import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border bg-card text-card-foreground shadow",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("font-semibold leading-none tracking-tight", className)}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
```

- [ ] **Step 4: Create src/main.tsx**

```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 5: Create src/App.tsx with basic shell**

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CommandPalette } from '@/components/CommandPalette'
import { Layout } from '@/components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={
            <div className="flex items-center justify-center h-screen">
              <h1 className="text-2xl font-mono text-muted-foreground">
                AIMI Dashboard - Loading...
              </h1>
            </div>
          } />
        </Route>
      </Routes>
      <CommandPalette />
    </BrowserRouter>
  )
}

export default App
```

- [ ] **Step 6: Create placeholder components**

Create minimal Layout.tsx and CommandPalette.tsx (just shells for now):

`src/components/Layout.tsx`:
```typescript
import { Outlet } from 'react-router-dom'

export function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <Outlet />
    </div>
  )
}
```

`src/components/CommandPalette.tsx`:
```typescript
export function CommandPalette() {
  return null
}
```

- [ ] **Step 7: Commit**

```bash
git add src/
git commit -m "feat: create base components and project structure"
```

---

### Task 4: Implement Command Palette Navigation

**Files:**
- Modify: `src/components/CommandPalette.tsx` (expand)
- Create: `src/components/ui/input.tsx`
- Create: `src/components/ui/dialog.tsx`

- [ ] **Step 1: Create src/components/ui/input.tsx**

```typescript
import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
```

- [ ] **Step 2: Create src/components/ui/dialog.tsx**

```typescript
import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

const Dialog = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogPortal = DialogPrimitive.Portal
const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)}
    {...props}
  />
)
DialogHeader.displayName = "DialogHeader"

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
}
```

- [ ] **Step 3: Implement full CommandPalette component**

`src/components/CommandPalette.tsx`:

```typescript
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Search, Terminal, Shield, Activity, Layers, Users, Settings, Globe, FileText, Clock, DollarSign, UserPlus, Building2 } from 'lucide-react'

type Page = {
  id: string
  name: string
  path: string
  category: string
  icon: React.ReactNode
}

const pages: Page[] = [
  // Operations
  { id: 'swarm', name: 'Swarm Visualizer', path: '/operations/swarm', category: 'Operations', icon: <Globe className="w-4 h-4" /> },
  { id: 'ioc', name: 'IOC Intelligence Feed', path: '/operations/ioc', category: 'Operations', icon: <Activity className="w-4 h-4" /> },
  { id: 'hitl', name: 'HITL Governance', path: '/operations/hitl', category: 'Operations', icon: <Shield className="w-4 h-4" /> },
  { id: 'defense', name: 'Defense Depth', path: '/operations/defense', category: 'Operations', icon: <Layers className="w-4 h-4" /> },
  { id: 'performance', name: 'Agent Performance', path: '/operations/performance', category: 'Operations', icon: <Terminal className="w-4 h-4" /> },
  // Integrations
  { id: 'integrations', name: 'Integrations Dashboard', path: '/settings/integrations', category: 'Integrations', icon: <Settings className="w-4 h-4" /> },
  // SaaS
  { id: 'subscription', name: 'Subscription Management', path: '/saas/subscription', category: 'SaaS', icon: <DollarSign className="w-4 h-4" /> },
  { id: 'usage', name: 'Usage Dashboard', path: '/saas/usage', category: 'SaaS', icon: <Activity className="w-4 h-4" /> },
  { id: 'billing', name: 'Billing & Invoices', path: '/saas/billing', category: 'SaaS', icon: <DollarSign className="w-4 h-4" /> },
  { id: 'team', name: 'Team & Users', path: '/saas/team', category: 'SaaS', icon: <UserPlus className="w-4 h-4" /> },
  { id: 'organization', name: 'Organization Settings', path: '/saas/organization', category: 'SaaS', icon: <Building2 className="w-4 h-4" /> },
  { id: 'pricing', name: 'Pricing Page', path: '/saas/pricing', category: 'SaaS', icon: <DollarSign className="w-4 h-4" /> },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  const filteredPages = query
    ? pages.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    : pages

  const groupedPages = filteredPages.reduce((acc, page) => {
    if (!acc[page.category]) acc[page.category] = []
    acc[page.category].push(page)
    return acc
  }, {} as Record<string, Page[]>)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl p-0 gap-0 overflow-hidden bg-card border-border">
        <div className="flex items-center border-b border-border px-3">
          <Search className="w-4 h-4 text-muted-foreground mr-2" />
          <Input
            placeholder="Search pages..."
            className="border-0 bg-transparent focus-visible:ring-0 h-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
            ESC
          </kbd>
        </div>
        <div className="max-h-[400px] overflow-y-auto p-2">
          {Object.entries(groupedPages).map(([category, items]) => (
            <div key={category} className="mb-2">
              <div className="px-2 py-1 text-xs font-medium text-muted-foreground uppercase">
                {category}
              </div>
              {items.map((page) => (
                <button
                  key={page.id}
                  onClick={() => {
                    navigate(page.path)
                    setOpen(false)
                    setQuery('')
                  }}
                  className="w-full flex items-center gap-3 px-2 py-2 rounded-md hover:bg-accent text-left transition-colors"
                >
                  <span className="text-muted-foreground">{page.icon}</span>
                  <span className="text-sm">{page.name}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
          Press <kbd className="font-mono">Ctrl+K</kbd> to open anytime
        </div>
      </DialogContent>
    </Dialog>
  )
}
```

- [ ] **Step 4: Update Layout to show command palette hint**

Update `src/components/Layout.tsx`:

```typescript
import { Outlet } from 'react-router-dom'
import { Command } from 'lucide-react'

export function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 h-12 border-b border-border bg-card/50 backdrop-blur flex items-center px-4 justify-between z-40">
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
      <main className="pt-12">
        <Outlet />
      </main>
    </div>
  )
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/
git commit -m "feat: implement command palette navigation"
```

---

### Task 5: Create Mock Data Layer

**Files:**
- Create: `src/data/types.ts`
- Create: `src/data/mock-swarms.ts`
- Create: `src/data/mock-iocs.ts`
- Create: `src/data/mock-actions.ts`

- [ ] **Step 1: Create src/data/types.ts**

```typescript
export type SwarmColor = 'purple' | 'red' | 'blue' | 'fraud' | 'compliance'

export interface Agent {
  id: string
  name: string
  swarm: SwarmColor
  status: 'active' | 'inactive' | 'warning' | 'error'
  description: string
}

export interface Swarm {
  id: string
  name: string
  color: string
  agents: Agent[]
}

export type IOCType = 'domain' | 'ip' | 'hash'
export type IOCScore = 0 | 30 | 60 | 100

export interface IOC {
  id: string
  type: IOCType
  value: string
  score: IOCScore
  source: string
  timestamp: Date
  description: string
}

export type ActionType = 'block_ip' | 'isolate_host' | 'freeze_account'

export interface HITLAction {
  id: string
  type: ActionType
  description: string
  requestedBy: string
  requestedAt: Date
  expiresAt: Date
  status: 'pending' | 'approved' | 'rejected'
}

export type DefenseLayer = 1 | 2 | 3 | 4 | 5 | 6

export interface Control {
  id: string
  name: string
  status: 'active' | 'inactive' | 'warning'
}

export interface DefenseLayerData {
  layer: DefenseLayer
  name: string
  team: SwarmColor
  controls: Control[]
}

export type Tier = 'community' | 'pro' | 'enterprise'

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'analyst' | 'viewer'
  tier: Tier
}
```

- [ ] **Step 2: Create src/data/mock-swarms.ts**

```typescript
import { Swarm, Agent } from './types'

const purpleAgents: Agent[] = [
  { id: 'p1', name: 'L1 Triage Agent', swarm: 'purple', status: 'active', description: 'Initial alert classification and prioritization' },
  { id: 'p2', name: 'L2 Triage Agent', swarm: 'purple', status: 'active', description: 'Deep analysis and correlation' },
  { id: 'p3', name: 'L3 Triage Agent', swarm: 'purple', status: 'warning', description: 'Complex incident escalation' },
  { id: 'p4', name: 'Wazuh Agent', swarm: 'purple', status: 'active', description: 'Host-based intrusion detection' },
  { id: 'p5', name: 'CrowdStrike Agent', swarm: 'purple', status: 'active', description: 'Endpoint protection' },
]

const redAgents: Agent[] = [
  { id: 'r1', name: 'Penetration Tester', swarm: 'red', status: 'active', description: 'Automated vulnerability scanning' },
  { id: 'r2', name: 'Attack Path Analyzer', swarm: 'red', status: 'active', description: 'Identifies attack vectors' },
  { id: 'r3', name: 'Exploit Hunter', swarm: 'red', status: 'inactive', description: 'CVE exploitation simulation' },
  { id: 'r4', name: 'Identity Auditor', swarm: 'red', status: 'active', description: 'AD/LDAP security assessment' },
]

const blueAgents: Agent[] = [
  { id: 'b1', name: 'Suricata NIDS', swarm: 'blue', status: 'active', description: 'Network intrusion detection' },
  { id: 'b2', name: 'Firewall Guardian', swarm: 'blue', status: 'active', description: 'Rule-based traffic filtering' },
  { id: 'b3', name: 'Data Protector', swarm: 'blue', status: 'active', description: 'PII masking and DLP' },
  { id: 'b4', name: 'API Gatekeeper', swarm: 'blue', status: 'active', description: 'Request validation' },
]

const fraudAgents: Agent[] = [
  { id: 'f1', name: 'Domain Monitor', swarm: 'fraud', status: 'active', description: 'Typosquatting detection' },
  { id: 'f2', name: 'Financial Pattern Scanner', swarm: 'fraud', status: 'active', description: 'Transaction anomaly detection' },
  { id: 'f3', name: 'Social Eng. Detector', swarm: 'fraud', status: 'warning', description: 'Phishing campaign identification' },
  { id: 'f4', name: 'OSINT Gatherer', swarm: 'fraud', status: 'active', description: 'Open source intelligence' },
  { id: 'f5', name: 'Report Writer', swarm: 'fraud', status: 'active', description: 'Automated report generation' },
]

const complianceAgents: Agent[] = [
  { id: 'c1', name: 'ISO 27001 Mapper', swarm: 'compliance', status: 'active', description: 'Control mapping and audits' },
  { id: 'c2', name: 'GDPR Enforcer', swarm: 'compliance', status: 'active', description: 'Data privacy compliance' },
  { id: 'c3', name: 'STIX Exporter', swarm: 'compliance', status: 'active', description: 'Threat intelligence sharing' },
  { id: 'c4', name: 'Board Report Generator', swarm: 'compliance', status: 'inactive', description: 'Executive risk summaries' },
]

export const swarms: Swarm[] = [
  { id: 'purple', name: 'Purple Team', color: '#A855F7', agents: purpleAgents },
  { id: 'red', name: 'Red Team', color: '#EF4444', agents: redAgents },
  { id: 'blue', name: 'Blue Team', color: '#06B6D4', agents: blueAgents },
  { id: 'fraud', name: 'Fraud Team', color: '#F97316', agents: fraudAgents },
  { id: 'compliance', name: 'Compliance Team', color: '#22C55E', agents: complianceAgents },
]
```

- [ ] **Step 3: Create src/data/mock-iocs.ts**

```typescript
import { IOC } from './types'

export const mockIOCs: IOC[] = [
  { id: 'ioc-1', type: 'domain', value: 'malicious-site.com', score: 100, source: 'Purple Team', timestamp: new Date(), description: 'Known phishing domain' },
  { id: 'ioc-2', type: 'ip', value: '192.168.1.100', score: 60, source: 'Blue Team', timestamp: new Date(Date.now() - 3600000), description: 'Suspicious outbound connection' },
  { id: 'ioc-3', type: 'hash', value: 'a1b2c3d4e5f6789...', score: 30, source: 'Fraud Team', timestamp: new Date(Date.now() - 7200000), description: 'Unknown file hash' },
  { id: 'ioc-4', type: 'domain', value: 'fake-login-bank.com', score: 100, source: 'Red Team', timestamp: new Date(Date.now() - 10800000), description: 'Credential harvesting domain' },
  { id: 'ioc-5', type: 'ip', value: '10.0.0.50', score: 0, source: 'Blue Team', timestamp: new Date(Date.now() - 14400000), description: 'Internal trusted IP' },
]
```

- [ ] **Step 4: Create src/data/mock-actions.ts**

```typescript
import { HITLAction } from './types'

export const mockActions: HITLAction[] = [
  {
    id: 'action-1',
    type: 'block_ip',
    description: 'Block malicious IP 192.168.1.100',
    requestedBy: 'Purple Team Agent',
    requestedAt: new Date(Date.now() - 300000),
    expiresAt: new Date(Date.now() + 600000),
    status: 'pending',
  },
  {
    id: 'action-2',
    type: 'isolate_host',
    description: 'Isolate compromised host SERVER-03',
    requestedBy: 'Blue Team Agent',
    requestedAt: new Date(Date.now() - 600000),
    expiresAt: new Date(Date.now() + 300000),
    status: 'pending',
  },
  {
    id: 'action-3',
    type: 'freeze_account',
    description: 'Freeze suspicious account user@company.com',
    requestedBy: 'Fraud Team Agent',
    requestedAt: new Date(Date.now() - 900000),
    expiresAt: new Date(Date.now() - 300000),
    status: 'rejected',
  },
]
```

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat: create mock data layer with types and sample data"
```

---

### Task 6: Build Swarm Visualizer (Force-Directed Graph)

**Files:**
- Create: `src/pages/operations/SwarmVisualizer.tsx`
- Create: `src/components/SwarmGraph.tsx`

- [ ] **Step 1: Create src/components/SwarmGraph.tsx**

```typescript
import { useRef, useEffect, useState } from 'react'
import * as d3 from 'd3'
import { swarms } from '@/data/mock-swarms'
import type { Swarm, Agent } from '@/data/types'
import { motion } from 'framer-motion'

interface GraphNode extends d3.SimulationNodeDatum {
  id: string
  name: string
  type: 'swarm' | 'agent'
  color: string
  status?: Agent['status']
  description?: string
}

interface GraphLink extends d3.SimulationLinkDatum<GraphNode> {
  source: string | GraphNode
  target: string | GraphNode
}

export function SwarmGraph() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedSwarm, setSelectedSwarm] = useState<Swarm | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const width = containerRef.current.clientWidth
    const height = 500

    d3.select(containerRef.current).selectAll('*').remove()

    const nodes: GraphNode[] = swarms.map(swarm => ({
      id: swarm.id,
      name: swarm.name,
      type: 'swarm',
      color: swarm.color,
    }))

    const links: GraphLink[] = swarms.map(swarm => ({
      source: 'center',
      target: swarm.id,
    }))

    // Center node
    nodes.unshift({
      id: 'center',
      name: 'AIMI',
      type: 'swarm',
      color: '#A855F7',
    })

    const svg = d3.select(containerRef.current)
      .append('svg')
      .attr('width', width)
      .attr('height', height)

    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id((d: any) => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(40))

    const link = svg.append('g')
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('stroke', '#2A2A3E')
      .attr('stroke-width', 2)

    const node = svg.append('g')
      .selectAll('g')
      .data(nodes)
      .enter()
      .append('g')
      .attr('cursor', 'pointer')
      .call(d3.drag<SVGGElement, GraphNode>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended) as any)
      .on('click', (_event, d) => {
        if (d.type === 'swarm' && d.id !== 'center') {
          const swarm = swarms.find(s => s.id === d.id)
          if (swarm) setSelectedSwarm(swarm)
        }
      })

    node.append('circle')
      .attr('r', d => d.id === 'center' ? 30 : d.type === 'swarm' ? 25 : 15)
      .attr('fill', d => d.color)
      .attr('stroke', '#0A0A0F')
      .attr('stroke-width', 3)

    node.append('text')
      .text(d => d.name)
      .attr('text-anchor', 'middle')
      .attr('dy', d => d.id === 'center' ? 50 : 40)
      .attr('fill', '#FAFAFA')
      .attr('font-size', d => d.id === 'center' ? '14px' : '12px')
      .attr('font-family', 'JetBrains Mono, monospace')

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y)

      node.attr('transform', (d: any) => `translate(${d.x},${d.y})`)
    })

    function dragstarted(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart()
      d.fx = d.x
      d.fy = d.y
    }

    function dragged(event: any, d: any) {
      d.fx = event.x
      d.fy = event.y
    }

    function dragended(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0)
      d.fx = null
      d.fy = null
    }

    return () => {
      simulation.stop()
    }
  }, [])

  return (
    <div className="relative">
      <div ref={containerRef} className="w-full" />
      {selectedSwarm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 right-4 bg-card border border-border rounded-lg p-4 w-64"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold" style={{ color: selectedSwarm.color }}>
              {selectedSwarm.name}
            </h3>
            <button
              onClick={() => setSelectedSwarm(null)}
              className="text-muted-foreground hover:text-foreground"
            >
              ×
            </button>
          </div>
          <div className="space-y-2">
            {selectedSwarm.agents.map(agent => (
              <div key={agent.id} className="flex items-center gap-2 text-sm">
                <span className={`w-2 h-2 rounded-full ${
                  agent.status === 'active' ? 'bg-green-500' :
                  agent.status === 'warning' ? 'bg-yellow-500' :
                  agent.status === 'error' ? 'bg-red-500' : 'bg-gray-500'
                }`} />
                <span className="text-foreground">{agent.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Create src/pages/operations/SwarmVisualizer.tsx**

```typescript
import { SwarmGraph } from '@/components/SwarmGraph'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function SwarmVisualizer() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-mono font-bold">Swarm Visualizer</h1>
        <p className="text-muted-foreground">Interactive view of AIMI's 5 swarms and 27 agents</p>
      </div>

      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="font-mono text-sm">Force-Directed Graph</CardTitle>
        </CardHeader>
        <CardContent>
          <SwarmGraph />
        </CardContent>
      </Card>

      <div className="grid grid-cols-5 gap-4">
        {[
          { name: 'Purple Team', color: '#A855F7', count: 5 },
          { name: 'Red Team', color: '#EF4444', count: 4 },
          { name: 'Blue Team', color: '#06B6D4', count: 4 },
          { name: 'Fraud Team', color: '#F97316', count: 5 },
          { name: 'Compliance', color: '#22C55E', count: 4 },
        ].map(team => (
          <Card key={team.name} className="bg-card/50 border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full" style={{ background: team.color }} />
                <span className="font-mono text-sm">{team.name}</span>
              </div>
              <div className="text-2xl font-bold">{team.count}</div>
              <div className="text-xs text-muted-foreground">agents</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Update App.tsx with routes**

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CommandPalette } from '@/components/CommandPalette'
import { Layout } from '@/components/Layout'
import { SwarmVisualizer } from '@/pages/operations/SwarmVisualizer'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="operations/swarm" element={<SwarmVisualizer />} />
          <Route index element={
            <div className="flex items-center justify-center h-screen">
              <div className="text-center">
                <h1 className="text-3xl font-mono font-bold text-primary mb-2">AIMI</h1>
                <p className="text-muted-foreground">Press Ctrl+K to navigate</p>
              </div>
            </div>
          } />
        </Route>
      </Routes>
      <CommandPalette />
    </BrowserRouter>
  )
}

export default App
```

- [ ] **Step 4: Commit**

```bash
git add src/pages/ src/components/
git commit -m "feat: build swarm visualizer with force-directed graph"
```

---

### Task 7: Verify Build Works

- [ ] **Step 1: Run build**

Run: `npm run build`

Expected: Build succeeds with no TypeScript errors

- [ ] **Step 2: Run dev server**

Run: `npm run dev`

Expected: Server starts, open http://localhost:5173 shows AIMI dashboard

- [ ] **Step 3: Commit**

```bash
git add . && git commit -m "feat: complete Phase 1 - core platform"
```

---

## Summary

Phase 1 creates:
- Full project setup with React 19 + Vite + TypeScript
- Dark theme with team color tokens
- Command palette navigation (Ctrl+K)
- Mock data layer with types
- Force-directed swarm visualizer
- Basic routing structure

Next: Phase 2 - Operations pages (IOC Feed, HITL, Defense Depth, Agent Performance)