import { useState } from 'react'
import { mockIOCs } from '@/data/mock-iocs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table'

type ScoreFilter = 'all' | 'clean' | 'suspicious' | 'malicious'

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
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredIOCs.map(ioc => (
                <TableRow key={ioc.id}>
                  <TableCell>
                    <Badge variant="outline">{ioc.type}</Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{ioc.value}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{ioc.score}</span>
                      <Badge variant={
                        ioc.score <= 30 ? 'success' :
                        ioc.score <= 60 ? 'warning' : 'destructive'
                      }>
                        {getScoreLabel(ioc.score)}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>{ioc.source}</TableCell>
                  <TableCell className="text-muted-foreground">{ioc.description}</TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {ioc.timestamp.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}