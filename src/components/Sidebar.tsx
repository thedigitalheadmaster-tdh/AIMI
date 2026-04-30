import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  Globe, Activity, Shield, Layers, Terminal, 
  Settings, DollarSign, UserPlus, Building2
} from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from './ui/tooltip'

const navItems = [
  { id: 'swarm', name: 'Swarm Visualizer', path: '/operations/swarm', icon: Globe, category: 'Operations' },
  { id: 'ioc', name: 'IOC Intelligence', path: '/operations/ioc', icon: Activity, category: 'Operations' },
  { id: 'hitl', name: 'HITL Governance', path: '/operations/hitl', icon: Shield, category: 'Operations' },
  { id: 'defense', name: 'Defense Depth', path: '/operations/defense', icon: Layers, category: 'Operations' },
  { id: 'performance', name: 'Performance', path: '/operations/performance', icon: Terminal, category: 'Operations' },
  { id: 'integrations', name: 'Integrations', path: '/settings/integrations', icon: Settings, category: 'Settings' },
  { id: 'subscription', name: 'Subscription', path: '/saas/subscription', icon: DollarSign, category: 'SaaS' },
  { id: 'usage', name: 'Usage', path: '/saas/usage', icon: Activity, category: 'SaaS' },
  { id: 'billing', name: 'Billing', path: '/saas/billing', icon: DollarSign, category: 'SaaS' },
  { id: 'team', name: 'Team', path: '/saas/team', icon: UserPlus, category: 'SaaS' },
  { id: 'organization', name: 'Organization', path: '/saas/organization', icon: Building2, category: 'SaaS' },
  { id: 'pricing', name: 'Pricing', path: '/saas/pricing', icon: DollarSign, category: 'SaaS' },
]

export function Sidebar({ className = '' }: { className?: string }) {
  const [expanded, setExpanded] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <TooltipProvider delayDuration={200}>
      <aside 
        className={`fixed left-0 top-0 bottom-0 border-r border-border bg-card/50 backdrop-blur transition-all duration-300 z-50 ${className} ${
          expanded ? 'w-56' : 'w-12'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="h-12 flex items-center justify-center border-b border-border">
            <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center">
              <span className="text-primary font-bold">A</span>
            </div>
          </div>
          
          <button
            onClick={() => setExpanded(!expanded)}
            className="h-10 flex items-center justify-center border-b border-border hover:bg-accent transition-colors"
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