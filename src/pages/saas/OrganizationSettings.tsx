import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Key, Eye, Copy, Trash2, Webhook, AlertTriangle } from 'lucide-react'

interface APIKey {
  id: string
  name: string
  prefix: string
  created: string
}

const apiKeys: APIKey[] = [
  { id: '1', name: 'Production Key', prefix: 'aimi_prod', created: '2026-01-15' },
  { id: '2', name: 'Development Key', prefix: 'aimi_dev', created: '2026-03-01' },
]

const webhook = {
  endpoint: 'https://api.company.com/webhooks/aimi',
  events: ['ioc.created', 'hitl.approved'],
  enabled: true,
}

export function OrganizationSettings() {
  const [orgName, setOrgName] = useState('Acme Corporation')

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-mono font-bold">Organization Settings</h1>
        <p className="text-muted-foreground">Manage your organization</p>
      </div>

      {/* Organization Name */}
      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-sm">Organization Name</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              className="max-w-md"
            />
            <Button variant="outline">Save</Button>
          </div>
        </CardContent>
      </Card>

      {/* API Keys */}
      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Key className="w-4 h-4" />
            API Keys
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {apiKeys.map(key => (
            <div key={key.id} className="flex items-center justify-between p-3 bg-muted/50 rounded">
              <div className="flex items-center gap-4">
                <div>
                  <div className="font-medium">{key.name}</div>
                  <div className="text-sm text-muted-foreground font-mono">{key.prefix}****</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-sm text-muted-foreground mr-4">{key.created}</div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Eye className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Copy className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
          <Button variant="outline">Create New Key</Button>
        </CardContent>
      </Card>

      {/* Webhooks */}
      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Webhook className="w-4 h-4" />
            Webhooks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-3 bg-muted/50 rounded">
            <div className="font-medium">{webhook.endpoint}</div>
            <div className="text-sm text-muted-foreground mt-1">Events: {webhook.events.join(', ')}</div>
            <div className="text-sm mt-1">
              <span className={webhook.enabled ? 'text-green-500' : 'text-muted-foreground'}>
                {webhook.enabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Configure Webhooks</Button>
            <Button variant={webhook.enabled ? 'secondary' : 'default'}>
              {webhook.enabled ? 'Disable' : 'Enable'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="bg-destructive/10 border-destructive/50">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2 text-destructive">
            <AlertTriangle className="w-4 h-4" />
            Danger Zone
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-3">
            Once you delete your organization, there is no going back.
          </p>
          <Button variant="destructive">Delete Organization</Button>
        </CardContent>
      </Card>
    </div>
  )
}