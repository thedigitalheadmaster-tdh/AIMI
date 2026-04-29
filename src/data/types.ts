export type SwarmColor = 'purple' | 'red' | 'blue' | 'fraud' | 'compliance'

export interface Agent {
  id: string
  name: string
  swarm: SwarmColor
  status: 'active' | 'inactive' | 'warning' | 'error'
  description: string
}

export interface Swarm {
  id: string
  name: string
  color: string
  agents: Agent[]
}

export type IOCType = 'domain' | 'ip' | 'hash'
export type IOCScore = 0 | 30 | 60 | 100

export interface IOC {
  id: string
  type: IOCType
  value: string
  score: IOCScore
  source: string
  timestamp: Date
  description: string
}

export type ActionType = 'block_ip' | 'isolate_host' | 'freeze_account'

export interface HITLAction {
  id: string
  type: ActionType
  description: string
  requestedBy: string
  requestedAt: Date
  expiresAt: Date
  status: 'pending' | 'approved' | 'rejected'
}

export type DefenseLayer = 1 | 2 | 3 | 4 | 5 | 6

export interface Control {
  id: string
  name: string
  status: 'active' | 'inactive' | 'warning'
}

export interface DefenseLayerData {
  layer: DefenseLayer
  name: string
  team: SwarmColor
  controls: Control[]
}

export type Tier = 'community' | 'pro' | 'enterprise'

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'analyst' | 'viewer'
  tier: Tier
}