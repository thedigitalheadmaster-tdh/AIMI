import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Search, Terminal, Shield, Activity, Layers, Settings, Globe, DollarSign, UserPlus, Building2 } from 'lucide-react'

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