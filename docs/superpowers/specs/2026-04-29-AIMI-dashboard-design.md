# AIMI Dashboard Platform Design

**Date:** 2026-04-29
**Project:** AIMI - Autonomous Agentic Intelligence Platform Dashboard

---

## 1. Project Overview

**AIMI** is an enterprise-grade SaaS dashboard for a cybersecurity platform managing 27 AI agents organized into 5 swarms (Purple, Red, Blue, Fraud, Compliance). The platform provides real-time cybersecurity, fraud detection, and compliance automation.

**Target Users:** Security analysts, SOC teams, compliance officers, threat intelligence researchers

**Platform Type:** B2B SaaS with public-facing components

---

## 2. UI/UX Specification

### 2.1 Visual Theme

**"Dark Ops Command Centre" aesthetic:**
- Dark backgrounds (#0A0A0F, #121218)
- High-contrast neon accents per team:
  - **Purple Team:** #A855F7 (triage/swarm)
  - **Red Team:** #EF4444 (offensive/threat)
  - **Blue Team:** #06B6D4 (defensive/protection)
  - **Fraud Team:** #F97316 (fraud detection)
  - **Compliance Team:** #22C55E (compliance)
- Monospace fonts for data (JetBrains Mono, Fira Code)
- Sans-serif for UI (Inter, Geist)

### 2.2 Animations

**Framer Motion** for:
- Page transitions (fade + slide)
- Swarm visualizer (force-directed node animations)
- Card expansions/collapses
- Countdown timers (color shift animations)
- Loading states (pulse, skeleton)

### 2.3 Navigation

**Command Palette** (Ctrl+K):
- Fuzzy search across all pages
- Recent pages
- Quick actions (toggle demo mode, etc.)

No traditional sidebar or tabs — command palette is the primary navigation.

---

## 3. Page Architecture (23 Pages)

### 3.1 Public Pages (10)

| Page | Purpose |
|------|---------|
| Landing Page | Hero, features overview, pricing teaser, CTA |
| Login / Register | Authentication |
| Documentation | API docs, guides, tutorials |
| Status Page | System uptime, incident history |
| Privacy Policy | Legal |
| Terms of Service | Legal |
| Contact | Sales/support form |
| Intelligence DB | Public threat submission (IOCs, scams, malware) |
| Intel Feed | Browse reported threats with voting |
| Reporter Profile | Points, badges, leaderboard |

### 3.2 Operations Pages (5)

| Page | Features |
|------|----------|
| Swarm Visualizer | Force-directed graph of 5 swarms + 27 agents. Click swarm to expand agents. |
| IOC Intelligence Feed | Real-time IOC list with composite scoring (0-100), color-coded threats |
| HITL Governance | Approval pipeline for destructive actions with 15-min countdown timers |
| Defense Depth | Collapsible rows for L1-L6 defense layers with active controls |
| Agent Performance | Team-specific workflows (Purple L1/L2/L3 triage, Red attack path graphs) |

### 3.3 Integrations (1)

| Page | Features |
|------|----------|
| Integrations Dashboard | Splunk, Microsoft Sentinel, CrowdStrike, Slack connections |

### 3.4 SaaS Management (7)

| Page | Features |
|------|----------|
| Subscription Management | View/upgrade plan (Community/Pro/Enterprise) |
| Usage Dashboard | Request metrics, limits, historical graphs |
| Billing & Invoices | Payment method, invoice history |
| Team & Users | Invite members, roles (Admin/Analyst/Viewer) |
| Organization Settings | Company profile, API keys, webhooks |
| Pricing Page | Public tier comparison |

---

## 4. Feature Specifications

### 4.1 Interactive Swarm Visualizer

- Force-directed graph using D3.js or react-force-graph
- 5 swarm nodes (Purple, Red, Blue, Fraud, Compliance)
- 27 agent nodes (expand from each swarm)
- Click swarm → agents branch out with animation
- Agent nodes show status (active/inactive/warning)
- Click agent → sidebar with details

### 4.2 IOC Intelligence Feed

- Real-time list of IOCs (domains, IPs, file hashes)
- Composite scoring (0-100):
  - 0-30: Clean (green)
  - 31-60: Suspicious (yellow)
  - 61-100: Malicious (red)
- Filter by type, score range, date
- Demo mode: generate mock IOC stream

### 4.3 HITL Governance Center

- Pending actions queue
- Action types: block IP, isolate host, freeze account
- 15-minute countdown timer per action
- Visual urgency: green → yellow → red
- Approve/Reject buttons
- Action history log

### 4.4 Defense Depth Overview

- 6 collapsible layers:
  - L1: Perimeter & Network (Blue Team)
  - L2: Endpoint & Host (Purple Team)
  - L3: Identity & Access (Red Team)
  - L4: Application & Data (Blue Team)
  - L5: Intelligence & AI (All Teams)
  - L6: Compliance & Reporting (Compliance Team)
- Each layer shows active controls and status

### 4.5 Agent Performance Hub

- Team selector (Purple, Red, Blue, Fraud, Compliance)
- Purple: L1/L2/L3 triage mesh visualization
- Red: Attack path graphs (mock Neo4j)
- Blue: Defensive coverage charts
- Fraud: Detection rate metrics
- Compliance: Audit timeline

### 4.6 Intelligence DB (Public)

- Submission form (no auth required):
  - Type: IOC / Scam / Social Engineering / Malware
  - IOC fields: domain, IP, hash, description
  - Scam fields: URL, description, screenshots
  - Category dropdown
- Community voting (upvote/downvote)
- Reputation system:
  - Points for submissions
  - Badges: First Report, Verified Reporter, Expert
  - Leaderboard

### 4.7 Multi-Tier Subscription

| Tier | Daily Requests | Features |
|------|-----------------|----------|
| Community | 500 | Basic dashboard, mock data |
| Pro | 5,000 | Real-time updates, all views |
| Enterprise | 50,000 | Full integrations, Neo4j, history |

- Usage meters on relevant pages
- Tier badges throughout
- Enterprise-only features: full integrations, Neo4j graphs, extended history

### 4.8 Demo Mode

- Toggle in header/status bar
- Generates mock:
  - IOC feed updates
  - Agent state changes
  - HITL action requests
- Demonstrates platform capabilities without real backend

---

## 5. Data Architecture

### 5.1 Mock Data Layer

- JSON files in `/src/data/`
- TypeScript interfaces for all entities
- Easy swap to real API later:
  - Replace mock fetch calls with real API
  - Keep same interface shapes

### 5.2 Entities

```typescript
interface Agent {
  id: string;
  name: string;
  swarm: 'purple' | 'red' | 'blue' | 'fraud' | 'compliance';
  status: 'active' | 'inactive' | 'warning' | 'error';
  description: string;
}

interface Swarm {
  id: string;
  name: string;
  color: string;
  agents: Agent[];
}

interface IOC {
  id: string;
  type: 'domain' | 'ip' | 'hash';
  value: string;
  score: number; // 0-100
  source: string;
  timestamp: Date;
}

interface HITLAction {
  id: string;
  type: 'block_ip' | 'isolate_host' | 'freeze_account';
  description: string;
  requestedBy: string;
  requestedAt: Date;
  expiresAt: Date;
  status: 'pending' | 'approved' | 'rejected';
}

interface IntelReport {
  id: string;
  type: 'ioc' | 'scam' | 'social_engineering' | 'malware';
  content: string;
  votes: number;
  submittedBy: string;
  submittedAt: Date;
}
```

---

## 6. Technical Stack

- **Framework:** React 19 + TypeScript
- **Build:** Vite
- **Styling:** Tailwind CSS + Shadcn/ui (customized for dark theme)
- **Animation:** Framer Motion
- **Data Viz:** D3.js (force graph), Recharts (charts)
- **State:** React Context + useReducer (or Zustand)
- **Real-time:** WebSocket mock (simulated updates)
- **Routing:** React Router v7

---

## 7. Implementation Priority

### Phase 1: Core Platform
1. Project setup (Vite + React + TS + Tailwind)
2. Theme + dark mode tokens
3. Command palette navigation
4. Layout shell + routing
5. Swarm Visualizer (force graph)

### Phase 2: Operations
6. IOC Intelligence Feed
7. HITL Governance Center
8. Defense Depth Overview
9. Agent Performance Hub

### Phase 3: Integrations & SaaS
10. Integrations Dashboard
11. Subscription & Usage pages
12. Team & Organization settings

### Phase 4: Public & Community
13. Landing Page + Auth
14. Intelligence DB submission
15. Intel Feed + voting
16. Reporter profile + reputation

### Phase 5: Polish
17. Demo mode toggle
18. Real-time WebSocket simulation
19. Documentation + Status pages

---

## 8. Out of Scope (v1)

- Real backend/API connections
- Actual Neo4j integration (mock only)
- Real SSO/SAML (mock auth only)
- Payment processing
- Email/SMS notifications
- Mobile responsive (desktop-first)

---

*Design approved: 2026-04-29*