import { IOC } from './types'

export const mockIOCs: IOC[] = [
  { id: 'ioc-1', type: 'domain', value: 'malicious-site.com', score: 100, source: 'Purple Team', timestamp: new Date(), description: 'Known phishing domain' },
  { id: 'ioc-2', type: 'ip', value: '192.168.1.100', score: 60, source: 'Blue Team', timestamp: new Date(Date.now() - 3600000), description: 'Suspicious outbound connection' },
  { id: 'ioc-3', type: 'hash', value: 'a1b2c3d4e5f6789...', score: 30, source: 'Fraud Team', timestamp: new Date(Date.now() - 7200000), description: 'Unknown file hash' },
  { id: 'ioc-4', type: 'domain', value: 'fake-login-bank.com', score: 100, source: 'Red Team', timestamp: new Date(Date.now() - 10800000), description: 'Credential harvesting domain' },
  { id: 'ioc-5', type: 'ip', value: '10.0.0.50', score: 0, source: 'Blue Team', timestamp: new Date(Date.now() - 14400000), description: 'Internal trusted IP' },
]