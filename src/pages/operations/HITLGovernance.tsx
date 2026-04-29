import { useState, useEffect } from 'react'
import { mockActions } from '@/data/mock-actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function getTimeRemaining(expiresAt: Date) {
  const now = new Date()
  const diff = expiresAt.getTime() - now.getTime()
  const minutes = Math.floor(diff / 60000)
  const seconds = Math.floor((diff % 60000) / 1000)
  return { minutes, seconds, isExpired: diff <= 0 }
}

function getUrgencyColor(minutes: number) {
  if (minutes > 10) return 'text-green-500'
  if (minutes > 5) return 'text-yellow-500'
  return 'text-red-500'
}

function getActionTypeLabel(type: string) {
  switch (type) {
    case 'block_ip':
      return 'Block IP'
    case 'isolate_host':
      return 'Isolate Host'
    case 'freeze_account':
      return 'Freeze Account'
    default:
      return type
  }
}

function formatTime(minutes: number, seconds: number) {
  const m = Math.max(0, minutes)
  const s = Math.max(0, seconds)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function HITLGovernance() {
  const [actions, setActions] = useState(mockActions)
  const [, setTick] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleApprove = (id: string) => {
    setActions(actions.map(a => a.id === id ? { ...a, status: 'approved' as const } : a))
  }

  const handleReject = (id: string) => {
    setActions(actions.map(a => a.id === id ? { ...a, status: 'rejected' as const } : a))
  }

  const pendingActions = actions.filter(a => a.status === 'pending')
  const historyActions = actions.filter(a => a.status !== 'pending')

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-mono font-bold">HITL Governance</h1>

      <Card>
        <CardHeader>
          <CardTitle>Pending Actions ({pendingActions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {pendingActions.length === 0 ? (
            <p className="text-muted-foreground">No pending actions</p>
          ) : (
            <div className="space-y-4">
              {pendingActions.map(action => {
                const { minutes, seconds, isExpired } = getTimeRemaining(action.expiresAt)
                const timeRemaining = Math.max(0, minutes)
                const urgencyColor = getUrgencyColor(timeRemaining)

                return (
                  <div
                    key={action.id}
                    className="border border-border rounded-lg p-4 space-y-3"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="uppercase font-mono text-xs bg-muted px-2 py-1 rounded">
                            {getActionTypeLabel(action.type)}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            via {action.requestedBy}
                          </span>
                        </div>
                        <p className="font-medium mt-1">{action.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Requested: {action.requestedAt.toLocaleString()}
                        </p>
                      </div>
                      <div className={`text-2xl font-mono font-bold ${urgencyColor}`}>
                        {isExpired ? 'EXPIRED' : formatTime(minutes, seconds)}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleApprove(action.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleReject(action.id)}
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Action History</CardTitle>
        </CardHeader>
        <CardContent>
          {historyActions.length === 0 ? (
            <p className="text-muted-foreground">No history yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 font-medium">Type</th>
                    <th className="text-left py-2 px-3 font-medium">Description</th>
                    <th className="text-left py-2 px-3 font-medium">Requested By</th>
                    <th className="text-left py-2 px-3 font-medium">Status</th>
                    <th className="text-left py-2 px-3 font-medium">Requested At</th>
                  </tr>
                </thead>
                <tbody>
                  {historyActions.map(action => (
                    <tr key={action.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3">
                        <span className="uppercase font-mono text-xs bg-muted px-2 py-1 rounded">
                          {action.type}
                        </span>
                      </td>
                      <td className="py-2 px-3">{action.description}</td>
                      <td className="py-2 px-3">{action.requestedBy}</td>
                      <td className="py-2 px-3">
                        <span
                          className={`font-medium ${
                            action.status === 'approved'
                              ? 'text-green-500'
                              : 'text-red-500'
                          }`}
                        >
                          {action.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-muted-foreground text-xs">
                        {action.requestedAt.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}