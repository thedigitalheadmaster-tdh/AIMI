import { HITLAction } from './types'

export const mockActions: HITLAction[] = [
  {
    id: 'action-1',
    type: 'block_ip',
    description: 'Block malicious IP 192.168.1.100',
    requestedBy: 'Purple Team Agent',
    requestedAt: new Date(Date.now() - 300000),
    expiresAt: new Date(Date.now() + 600000),
    status: 'pending',
  },
  {
    id: 'action-2',
    type: 'isolate_host',
    description: 'Isolate compromised host SERVER-03',
    requestedBy: 'Blue Team Agent',
    requestedAt: new Date(Date.now() - 600000),
    expiresAt: new Date(Date.now() + 300000),
    status: 'pending',
  },
  {
    id: 'action-3',
    type: 'freeze_account',
    description: 'Freeze suspicious account user@company.com',
    requestedBy: 'Fraud Team Agent',
    requestedAt: new Date(Date.now() - 900000),
    expiresAt: new Date(Date.now() - 300000),
    status: 'rejected',
  },
]