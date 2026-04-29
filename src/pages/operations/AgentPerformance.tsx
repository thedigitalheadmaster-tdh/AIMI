import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const teams = [
  { id: 'purple', name: 'Purple Team', color: '#A855F7', description: 'Triage & Detection' },
  { id: 'red', name: 'Red Team', color: '#EF4444', description: 'Offensive Security' },
  { id: 'blue', name: 'Blue Team', color: '#06B6D4', description: 'Defensive Operations' },
  { id: 'fraud', name: 'Fraud Team', color: '#F97316', description: 'Fraud Detection' },
  { id: 'compliance', name: 'Compliance Team', color: '#22C55E', description: 'Compliance & Audit' },
]

const purpleData = {
  l1: { count: 1247, label: 'alerts processed', avgTime: '2.3m' },
  l2: { count: 342, label: 'deep dives', avgTime: '12.5m' },
  l3: { count: 28, label: 'critical incidents', avgTime: '45m' },
}

const redData = {
  attackPaths: [
    { vector: 'Phishing', severity: 'High', attempts: 145 },
    { vector: 'SQL Injection', severity: 'Critical', attempts: 89 },
    { vector: 'Credential Stuffing', severity: 'High', attempts: 234 },
    { vector: 'API Exploitation', severity: 'Medium', attempts: 67 },
    { vector: 'Social Engineering', severity: 'High', attempts: 112 },
  ],
  blockedPercent: 78,
}

const blueData = {
  coverage: [
    { area: 'Endpoint Protection', percent: 94, status: 'Strong' },
    { area: 'Network Monitoring', percent: 87, status: 'Good' },
    { area: 'Identity Management', percent: 91, status: 'Strong' },
    { area: 'Cloud Security', percent: 76, status: 'Moderate' },
    { area: 'Email Gateway', percent: 98, status: 'Excellent' },
  ],
}

const fraudData = {
  metrics: [
    { type: 'Suspicious Transactions', detected: 234, blocked: 198, rate: '84.6%' },
    { type: 'Account Takeover Attempts', detected: 89, blocked: 76, rate: '85.4%' },
    { type: 'New Account Fraud', detected: 156, blocked: 142, rate: '91.0%' },
    { type: 'Payment Fraud', detected: 312, blocked: 278, rate: '89.1%' },
  ],
  totalDetected: 791,
  totalBlocked: 694,
  overallRate: '87.7%',
}

const complianceData = {
  events: [
    { date: '2026-04-29', type: 'SOC2 Audit', status: 'Completed', findings: 0 },
    { date: '2026-04-28', type: 'PCI-DSS Review', status: 'Completed', findings: 2 },
    { date: '2026-04-27', type: 'GDPR Check', status: 'Completed', findings: 0 },
    { date: '2026-04-26', type: 'ISO 27001 Assessment', status: 'In Progress', findings: 0 },
    { date: '2026-04-25', type: 'Penetration Test', status: 'Completed', findings: 5 },
  ],
}

export function AgentPerformance() {
  const [selectedTeam, setSelectedTeam] = useState('purple')

  const renderTeamView = () => {
    switch (selectedTeam) {
      case 'purple':
        return <PurpleTeamView />
      case 'red':
        return <RedTeamView />
      case 'blue':
        return <BlueTeamView />
      case 'fraud':
        return <FraudTeamView />
      case 'compliance':
        return <ComplianceTeamView />
      default:
        return null
    }
  }

  const selectedTeamInfo = teams.find(t => t.id === selectedTeam)

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-mono font-bold">Agent Performance Hub</h1>
      
      <div className="flex gap-2 flex-wrap">
        {teams.map(team => (
          <Button
            key={team.id}
            variant={selectedTeam === team.id ? 'default' : 'outline'}
            onClick={() => setSelectedTeam(team.id)}
            className={selectedTeam === team.id ? 'text-white' : ''}
            style={selectedTeam === team.id ? { backgroundColor: team.color, borderColor: team.color } : {}}
          >
            {team.name}
          </Button>
        ))}
      </div>

      <div className="text-sm text-muted-foreground">
        {selectedTeamInfo?.description}
      </div>

      {renderTeamView()}
    </div>
  )
}

function PurpleTeamView() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">L1/L2/L3 Triage Mesh</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm" style={{ color: '#A855F7' }}>L1 Triage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{purpleData.l1.count.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">{purpleData.l1.label}</div>
            <div className="mt-2 text-sm text-muted-foreground">Avg: {purpleData.l1.avgTime}</div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm" style={{ color: '#A855F7' }}>L2 Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{purpleData.l2.count.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">{purpleData.l2.label}</div>
            <div className="mt-2 text-sm text-muted-foreground">Avg: {purpleData.l2.avgTime}</div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm" style={{ color: '#A855F7' }}>L3 Escalation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{purpleData.l3.count.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">{purpleData.l3.label}</div>
            <div className="mt-2 text-sm text-muted-foreground">Avg: {purpleData.l3.avgTime}</div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3">Triage Distribution</h3>
        <div className="flex h-4 rounded-lg overflow-hidden bg-muted">
          <div 
            className="bg-purple-500" 
            style={{ width: `${(purpleData.l1.count / (purpleData.l1.count + purpleData.l2.count + purpleData.l3.count)) * 100}%` }}
          />
          <div 
            className="bg-purple-400" 
            style={{ width: `${(purpleData.l2.count / (purpleData.l1.count + purpleData.l2.count + purpleData.l3.count)) * 100}%` }}
          />
          <div 
            className="bg-purple-300" 
            style={{ width: `${(purpleData.l3.count / (purpleData.l1.count + purpleData.l2.count + purpleData.l3.count)) * 100}%` }}
          />
        </div>
        <div className="flex text-xs text-muted-foreground mt-2 gap-4">
          <span>L1: {Math.round((purpleData.l1.count / (purpleData.l1.count + purpleData.l2.count + purpleData.l3.count)) * 100)}%</span>
          <span>L2: {Math.round((purpleData.l2.count / (purpleData.l1.count + purpleData.l2.count + purpleData.l3.count)) * 100)}%</span>
          <span>L3: {Math.round((purpleData.l3.count / (purpleData.l1.count + purpleData.l2.count + purpleData.l3.count)) * 100)}%</span>
        </div>
      </div>
    </div>
  )
}

function RedTeamView() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Attack Path Graph</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {redData.attackPaths.map((path, idx) => (
          <Card key={idx} className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="text-sm">{path.vector}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span 
                  className={`text-xs px-2 py-1 rounded ${
                    path.severity === 'Critical' ? 'bg-red-600 text-white' :
                    path.severity === 'High' ? 'bg-red-500 text-white' :
                    'bg-orange-500 text-white'
                  }`}
                >
                  {path.severity}
                </span>
                <div className="text-right">
                  <div className="text-2xl font-bold">{path.attempts}</div>
                  <div className="text-xs text-muted-foreground">attempts</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-card/50 border-border mt-4">
        <CardHeader>
          <CardTitle className="text-sm">Overall Block Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="text-4xl font-bold text-red-500">{redData.blockedPercent}%</div>
            <div className="flex-1">
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: `${redData.blockedPercent}%` }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function BlueTeamView() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Defensive Coverage</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {blueData.coverage.map((item, idx) => (
          <Card key={idx} className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="text-sm">{item.area}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="text-3xl font-bold">{item.percent}%</div>
                <div className="flex-1">
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        item.status === 'Excellent' || item.status === 'Strong' ? 'bg-cyan-500' :
                        item.status === 'Good' ? 'bg-cyan-400' :
                        'bg-orange-500'
                      }`} 
                      style={{ width: `${item.percent}%` }} 
                    />
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{item.status}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-sm">Coverage Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-cyan-500">
            {Math.round(blueData.coverage.reduce((a, b) => a + b.percent, 0) / blueData.coverage.length)}%
          </div>
          <div className="text-xs text-muted-foreground">average coverage</div>
        </CardContent>
      </Card>
    </div>
  )
}

function FraudTeamView() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Detection Metrics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fraudData.metrics.map((metric, idx) => (
          <Card key={idx} className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="text-sm">{metric.type}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold">{metric.detected}</div>
                  <div className="text-xs text-muted-foreground">detected</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{metric.blocked}</div>
                  <div className="text-xs text-muted-foreground">blocked</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-orange-500">{metric.rate}</div>
                  <div className="text-xs text-muted-foreground">rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm">Total Detected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{fraudData.totalDetected}</div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm">Total Blocked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{fraudData.totalBlocked}</div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm">Detection Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-500">{fraudData.overallRate}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function ComplianceTeamView() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Audit Timeline</h2>
      <Card className="bg-card/50 border-border">
        <CardContent className="pt-6">
          <div className="space-y-4">
            {complianceData.events.map((event, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-24 text-sm text-muted-foreground">{event.date}</div>
                <div className="flex-1">
                  <div className="font-medium">{event.type}</div>
                </div>
                <div>
                  <span 
                    className={`text-xs px-2 py-1 rounded ${
                      event.status === 'Completed' ? 'bg-green-600 text-white' :
                      'bg-yellow-500 text-white'
                    }`}
                  >
                    {event.status}
                  </span>
                </div>
                <div className="w-20 text-right">
                  <span className={`text-sm ${event.findings > 0 ? 'text-red-500 font-bold' : 'text-green-500'}`}>
                    {event.findings} findings
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm">Audits Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">4</div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1</div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="text-sm">Total Findings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-500">7</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}