import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const usageData = {
  used: 3247,
  limit: 5000,
  tier: 'Pro',
}

const dailyData = [
  { day: 'Mon', value: 2100 },
  { day: 'Tue', value: 3200 },
  { day: 'Wed', value: 2800 },
  { day: 'Thu', value: 4100 },
  { day: 'Fri', value: 3500 },
  { day: 'Sat', value: 1800 },
  { day: 'Sun', value: 3247 },
]

const endpointData = [
  { name: 'IOC Feed', requests: 1200, percentage: 37 },
  { name: 'Swarm Visualizer', requests: 890, percentage: 27 },
  { name: 'Agent Performance', requests: 657, percentage: 20 },
  { name: 'HITL Governance', requests: 300, percentage: 9 },
  { name: 'Defense Depth', requests: 200, percentage: 7 },
]

export function UsageDashboard() {
  const percentage = (usageData.used / usageData.limit) * 100
  const barColor = percentage > 90 ? 'bg-red-500' : percentage > 70 ? 'bg-yellow-500' : 'bg-green-500'

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-mono font-bold">Usage Dashboard</h1>
        <p className="text-muted-foreground">Monitor your API usage</p>
      </div>

      {/* Usage Meter */}
      <Card className="bg-card/50 border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground">Daily Requests</span>
            <span className="font-mono">{usageData.used.toLocaleString()} / {usageData.limit.toLocaleString()}</span>
          </div>
          <div className="h-4 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full ${barColor} transition-all`} 
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-sm text-muted-foreground">
            <span>{percentage.toFixed(1)}% used</span>
            <span>{usageData.tier} tier</span>
          </div>
        </CardContent>
      </Card>

      {/* Daily Chart */}
      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-sm">Last 7 Days</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2 h-32">
            {dailyData.map(day => (
              <div key={day.day} className="flex-1 flex flex-col items-center gap-1">
                <div 
                  className="w-full bg-primary rounded-t"
                  style={{ height: `${(day.value / 5000) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground">{day.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Endpoint Breakdown */}
      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-sm">Usage by Feature</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {endpointData.map(endpoint => (
            <div key={endpoint.name}>
              <div className="flex justify-between text-sm mb-1">
                <span>{endpoint.name}</span>
                <span className="text-muted-foreground">{endpoint.requests.toLocaleString()}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary"
                  style={{ width: `${endpoint.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}