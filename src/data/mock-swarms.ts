import { Swarm, Agent } from './types'

const purpleAgents: Agent[] = [
  { id: 'p1', name: 'L1 Triage Agent', swarm: 'purple', status: 'active', description: 'Initial alert classification and prioritization' },
  { id: 'p2', name: 'L2 Triage Agent', swarm: 'purple', status: 'active', description: 'Deep analysis and correlation' },
  { id: 'p3', name: 'L3 Triage Agent', swarm: 'purple', status: 'warning', description: 'Complex incident escalation' },
  { id: 'p4', name: 'Wazuh Agent', swarm: 'purple', status: 'active', description: 'Host-based intrusion detection' },
  { id: 'p5', name: 'CrowdStrike Agent', swarm: 'purple', status: 'active', description: 'Endpoint protection' },
]

const redAgents: Agent[] = [
  { id: 'r1', name: 'Penetration Tester', swarm: 'red', status: 'active', description: 'Automated vulnerability scanning' },
  { id: 'r2', name: 'Attack Path Analyzer', swarm: 'red', status: 'active', description: 'Identifies attack vectors' },
  { id: 'r3', name: 'Exploit Hunter', swarm: 'red', status: 'inactive', description: 'CVE exploitation simulation' },
  { id: 'r4', name: 'Identity Auditor', swarm: 'red', status: 'active', description: 'AD/LDAP security assessment' },
]

const blueAgents: Agent[] = [
  { id: 'b1', name: 'Suricata NIDS', swarm: 'blue', status: 'active', description: 'Network intrusion detection' },
  { id: 'b2', name: 'Firewall Guardian', swarm: 'blue', status: 'active', description: 'Rule-based traffic filtering' },
  { id: 'b3', name: 'Data Protector', swarm: 'blue', status: 'active', description: 'PII masking and DLP' },
  { id: 'b4', name: 'API Gatekeeper', swarm: 'blue', status: 'active', description: 'Request validation' },
]

const fraudAgents: Agent[] = [
  { id: 'f1', name: 'Domain Monitor', swarm: 'fraud', status: 'active', description: 'Typosquatting detection' },
  { id: 'f2', name: 'Financial Pattern Scanner', swarm: 'fraud', status: 'active', description: 'Transaction anomaly detection' },
  { id: 'f3', name: 'Social Eng. Detector', swarm: 'fraud', status: 'warning', description: 'Phishing campaign identification' },
  { id: 'f4', name: 'OSINT Gatherer', swarm: 'fraud', status: 'active', description: 'Open source intelligence' },
  { id: 'f5', name: 'Report Writer', swarm: 'fraud', status: 'active', description: 'Automated report generation' },
]

const complianceAgents: Agent[] = [
  { id: 'c1', name: 'ISO 27001 Mapper', swarm: 'compliance', status: 'active', description: 'Control mapping and audits' },
  { id: 'c2', name: 'GDPR Enforcer', swarm: 'compliance', status: 'active', description: 'Data privacy compliance' },
  { id: 'c3', name: 'STIX Exporter', swarm: 'compliance', status: 'active', description: 'Threat intelligence sharing' },
  { id: 'c4', name: 'Board Report Generator', swarm: 'compliance', status: 'inactive', description: 'Executive risk summaries' },
]

export const swarms: Swarm[] = [
  { id: 'purple', name: 'Purple Team', color: '#A855F7', agents: purpleAgents },
  { id: 'red', name: 'Red Team', color: '#EF4444', agents: redAgents },
  { id: 'blue', name: 'Blue Team', color: '#06B6D4', agents: blueAgents },
  { id: 'fraud', name: 'Fraud Team', color: '#F97316', agents: fraudAgents },
  { id: 'compliance', name: 'Compliance Team', color: '#22C55E', agents: complianceAgents },
]