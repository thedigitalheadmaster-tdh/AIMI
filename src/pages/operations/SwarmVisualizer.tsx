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