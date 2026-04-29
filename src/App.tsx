import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CommandPalette } from '@/components/CommandPalette'
import { Layout } from '@/components/Layout'
import { SwarmVisualizer } from '@/pages/operations/SwarmVisualizer'
import { IOCIntelligenceFeed } from '@/pages/operations/IOCIntelligenceFeed'
import { HITLGovernance } from '@/pages/operations/HITLGovernance'
import { DefenseDepth } from '@/pages/operations/DefenseDepth'
import { AgentPerformance } from '@/pages/operations/AgentPerformance'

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