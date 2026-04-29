import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CommandPalette } from '@/components/CommandPalette'
import { Layout } from '@/components/Layout'
import { SwarmVisualizer } from '@/pages/operations/SwarmVisualizer'
import { IOCIntelligenceFeed } from '@/pages/operations/IOCIntelligenceFeed'
import { HITLGovernance } from '@/pages/operations/HITLGovernance'
import { DefenseDepth } from '@/pages/operations/DefenseDepth'
import { AgentPerformance } from '@/pages/operations/AgentPerformance'
import { IntegrationsDashboard } from '@/pages/settings/IntegrationsDashboard'
import { SubscriptionManagement } from '@/pages/saas/SubscriptionManagement'
import { UsageDashboard } from '@/pages/saas/UsageDashboard'
import { BillingInvoices } from '@/pages/saas/BillingInvoices'
import { TeamUsers } from '@/pages/saas/TeamUsers'
import { OrganizationSettings } from '@/pages/saas/OrganizationSettings'
import { PricingPage } from '@/pages/saas/PricingPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="operations/swarm" element={<SwarmVisualizer />} />
          <Route path="operations/ioc" element={<IOCIntelligenceFeed />} />
          <Route path="operations/hitl" element={<HITLGovernance />} />
          <Route path="operations/defense" element={<DefenseDepth />} />
          <Route path="operations/performance" element={<AgentPerformance />} />
          <Route path="settings/integrations" element={<IntegrationsDashboard />} />
          <Route path="saas/subscription" element={<SubscriptionManagement />} />
          <Route path="saas/usage" element={<UsageDashboard />} />
          <Route path="saas/billing" element={<BillingInvoices />} />
          <Route path="saas/team" element={<TeamUsers />} />
          <Route path="saas/organization" element={<OrganizationSettings />} />
          <Route path="saas/pricing" element={<PricingPage />} />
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