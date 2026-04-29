import { DefenseLayerData } from './types'

export const defenseLayers: DefenseLayerData[] = [
  {
    layer: 1,
    name: 'Perimeter & Network',
    team: 'blue',
    controls: [
      { id: 'c1', name: 'Suricata NIDS', status: 'active' },
      { id: 'c2', name: 'Honeypots (SSH/HTTP/FTP/SMTP/RDP)', status: 'active' },
      { id: 'c3', name: 'Fail2Ban', status: 'active' },
      { id: 'c4', name: 'Firewall Rules', status: 'active' },
    ],
  },
  {
    layer: 2,
    name: 'Endpoint & Host',
    team: 'purple',
    controls: [
      { id: 'c5', name: 'Wazuh HIDS', status: 'active' },
      { id: 'c6', name: 'CrowdStrike Falcon', status: 'active' },
      { id: 'c7', name: 'SentinelOne', status: 'warning' },
      { id: 'c8', name: 'OSQuery', status: 'active' },
      { id: 'c9', name: 'Host Isolation', status: 'active' },
    ],
  },
  {
    layer: 3,
    name: 'Identity & Access',
    team: 'red',
    controls: [
      { id: 'c10', name: 'Azure AD/LDAP/Okta', status: 'active' },
      { id: 'c11', name: 'SAML 2.0/SSO', status: 'active' },
      { id: 'c12', name: 'API Key Tiers', status: 'active' },
      { id: 'c13', name: 'Scope Enforcement', status: 'active' },
    ],
  },
  {
    layer: 4,
    name: 'Application & Data',
    team: 'blue',
    controls: [
      { id: 'c14', name: 'PostgreSQL RLS', status: 'active' },
      { id: 'c15', name: 'POPIA/GDPR PII Masking', status: 'active' },
      { id: 'c16', name: 'SHA-256 Audit Chain', status: 'active' },
      { id: 'c17', name: 'FastAPI Validation', status: 'active' },
    ],
  },
  {
    layer: 5,
    name: 'Intelligence & AI',
    team: 'purple' as any,
    controls: [
      { id: 'c18', name: 'AIMI-DB IOC Scoring', status: 'active' },
      { id: 'c19', name: 'TruLens LLM Governance', status: 'active' },
      { id: 'c20', name: 'Neo4j MITRE ATT&CK', status: 'active' },
      { id: 'c21', name: 'CVSS Analysis', status: 'active' },
    ],
  },
  {
    layer: 6,
    name: 'Compliance & Reporting',
    team: 'compliance',
    controls: [
      { id: 'c22', name: 'ISO 27001/NIST CSF Mapping', status: 'active' },
      { id: 'c23', name: 'POPIA/GDPR Compliance', status: 'active' },
      { id: 'c24', name: 'STIX 2.1 Exports', status: 'active' },
      { id: 'c25', name: 'Board Risk Reports', status: 'inactive' },
    ],
  },
]