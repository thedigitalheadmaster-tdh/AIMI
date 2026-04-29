import { useState } from 'react'
import { mockIOCs } from '@/data/mock-iocs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

type ScoreFilter = 'all' | 'clean' | 'suspicious' | 'malicious'

function getScoreColor(score: number): string {
  if (score <= 30) return 'text-green-500'
  if (score <= 60) return 'text-yellow-500'
  return 'text-red-500'
}

function getScoreLabel(score: number): string {
  if (score <= 30) return 'Clean'
  if (score <= 60) return 'Suspicious'
  return 'Malicious'
}

export function IOCIntelligenceFeed() {
  const [typeFilter, setTypeFilter] = useState<'all' | 'domain' | 'ip' | 'hash'>('all')
  const [scoreFilter, setScoreFilter] = useState<ScoreFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredIOCs = mockIOCs.filter(ioc => {
    if (typeFilter !== 'all' && ioc.type !== typeFilter) return false

    if (scoreFilter !== 'all') {
      if (scoreFilter === 'clean' && ioc.score > 30) return false
      if (scoreFilter === 'suspicious' && (ioc.score <= 30 || ioc.score > 60)) return false
      if (scoreFilter === 'malicious' && ioc.score <= 60) return false
    }

    if (searchQuery && !ioc.value.toLowerCase().includes(searchQuery.toLowerCase())) return false

    return true
  })

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-mono font-bold">IOC Intelligence Feed</h1>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Search by value..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="max-w-md"
          />
          <div className="flex flex-wrap gap-2">
            <div className="flex gap-2 mr-4">
              <span className="text-sm text-muted-foreground self-center">Type:</span>
              {(['all', 'domain', 'ip', 'hash'] as const).map(type => (
                <Button
                  key={type}
                  variant={typeFilter === type ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTypeFilter(type)}
                >
                  {type.toUpperCase()}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <span className="text-sm text-muted-foreground self-center">Score:</span>
              {(['all', 'clean', 'suspicious', 'malicious'] as const).map(filter => (
                <Button
                  key={filter}
                  variant={scoreFilter === filter ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setScoreFilter(filter)}
                >
                  {filter.toUpperCase()}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>IOCs ({filteredIOCs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 font-medium">Type</th>
                  <th className="text-left py-2 px-3 font-medium">Value</th>
                  <th className="text-left py-2 px-3 font-medium">Score</th>
                  <th className="text-left py-2 px-3 font-medium">Source</th>
                  <th className="text-left py-2 px-3 font-medium">Description</th>
                  <th className="text-left py-2 px-3 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {filteredIOCs.map(ioc => (
                  <tr key={ioc.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-2 px-3">
                      <span className="uppercase font-mono text-xs bg-muted px-2 py-1 rounded">
                        {ioc.type}
                      </span>
                    </td>
                    <td className="py-2 px-3 font-mono text-xs">{ioc.value}</td>
                    <td className="py-2 px-3">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${getScoreColor(ioc.score)}`}>{ioc.score}</span>
                        <span className={`text-xs ${getScoreColor(ioc.score)}`}>({getScoreLabel(ioc.score)})</span>
                      </div>
                    </td>
                    <td className="py-2 px-3">{ioc.source}</td>
                    <td className="py-2 px-3 text-muted-foreground">{ioc.description}</td>
                    <td className="py-2 px-3 text-muted-foreground text-xs">
                      {ioc.timestamp.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}