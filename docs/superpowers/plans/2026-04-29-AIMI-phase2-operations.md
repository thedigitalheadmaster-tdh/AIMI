# Phase 2: Operations Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the remaining 4 operations pages: IOC Intelligence Feed, HITL Governance Center, Defense Depth Overview, and Agent Performance Hub.

**Architecture:** Each page uses existing mock data, adds filtering/display components, and integrates with the command palette navigation.

**Tech Stack:** React 19, TypeScript, Tailwind, Framer Motion, Recharts

---

## Task 1: IOC Intelligence Feed

**Files to create:**
- `src/pages/operations/IOCIntelligenceFeed.tsx`

**Features:**
- Real-time IOC list with domains, IPs, file hashes
- Composite scoring (0-100) with color coding:
  - 0-30: Clean (green)
  - 31-60: Suspicious (yellow)
  - 61-100: Malicious (red)
- Filter by type, score range
- Show source, timestamp, description

---

## Task 2: HITL Governance Center

**Files to create:**
- `src/pages/operations/HITLGovernance.tsx`

**Features:**
- Pending actions queue
- Action types: block IP, isolate host, freeze account
- 15-minute countdown timer per action
- Color shift: green → yellow → red as time runs out
- Approve/Reject buttons
- Action history log

---

## Task 3: Defense Depth Overview

**Files to create:**
- `src/pages/operations/DefenseDepth.tsx`
- `src/data/mock-defense-layers.ts`

**Features:**
- 6 collapsible rows (L1-L6)
- Each layer shows:
  - Layer name and number
  - Team ownership (Purple, Red, Blue, Compliance, All)
  - Active controls with status indicators
- Defense layers:
  - L1: Perimeter & Network (Blue Team)
  - L2: Endpoint & Host (Purple Team)
  - L3: Identity & Access (Red Team)
  - L4: Application & Data (Blue Team)
  - L5: Intelligence & AI (All Teams)
  - L6: Compliance & Reporting (Compliance Team)

---

## Task 4: Agent Performance Hub

**Files to create:**
- `src/pages/operations/AgentPerformance.tsx`

**Features:**
- Team selector (Purple, Red, Blue, Fraud, Compliance)
- Per-team views:
  - Purple: L1/L2/L3 triage mesh visualization
  - Red: Mock attack path graphs
  - Blue: Defensive coverage charts
  - Fraud: Detection rate metrics
  - Compliance: Audit timeline
- Use mock data for each team

---

## Task 5: Add Routes and Commit

**Files to modify:**
- `src/App.tsx` - Add all 4 new routes

**Commands:**
```bash
git add .
git commit -m "feat: add operations pages (IOC, HITL, Defense, Performance)"
```

---

## Summary

Phase 2 creates 4 new operation pages:
1. IOC Intelligence Feed - real-time threat indicators with scoring
2. HITL Governance - approval pipeline with countdown timers
3. Defense Depth - 6-layer defense visualization
4. Agent Performance - team-specific workflow views

Total: 4 new pages + routes