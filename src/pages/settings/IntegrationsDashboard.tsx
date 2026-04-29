import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Settings, CheckCircle, XCircle, RefreshCw } from 'lucide-react'

interface Integration {
  id: string
  name: string
  description: string
  connected: boolean
  lastSync?: Date
}

const integrations: Integration[] = [
  { id: 'splunk', name: 'Splunk', description: 'Log analysis and SIEM', connected: true, lastSync: new Date() },
  { id: 'sentinel', name: 'Microsoft Sentinel', description: 'Cloud SIEM', connected: false },
  { id: 'crowdstrike', name: 'CrowdStrike', description: 'Endpoint protection', connected: true, lastSync: new Date(Date.now() - 3600000) },
  { id: 'slack', name: 'Slack', description: 'Notifications and alerts', connected: false },
]

export function IntegrationsDashboard() {
  const [items, setItems] = useState(integrations)

  const toggleConnection = (id: string) => {
    setItems(items.map(item => 
      item.id === id 
        ? { ...item, connected: !item.connected, lastSync: !item.connected ? new Date() : undefined }
        : item
    ))
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-mono font-bold">Integrations Dashboard</h1>
        <p className="text-muted-foreground">Connect your existing security tools</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map(integration => (
          <Card key={integration.id} className="bg-card/50 border-border">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-accent flex items-center justify-center">
                    <Settings className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{integration.name}</h3>
                    <p className="text-sm text-muted-foreground">{integration.description}</p>
                  </div>
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  integration.connected ? 'text-green-500' : 'text-muted-foreground'
                }`}>
                  {integration.connected ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {integration.connected ? 'Connected' : 'Disconnected'}
                </div>
              </div>
              
              {integration.connected && integration.lastSync && (
                <div className="mt-3 text-xs text-muted-foreground flex items-center gap-1">
                  <RefreshCw className="w-3 h-3" />
                  Last sync: {integration.lastSync.toLocaleTimeString()}
                </div>
              )}
              
              <div className="mt-4">
                <Button 
                  variant={integration.connected ? 'outline' : 'default'}
                  onClick={() => toggleConnection(integration.id)}
                >
                  {integration.connected ? 'Disconnect' : 'Connect'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}