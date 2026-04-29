# Phase 3: Integrations & SaaS Management Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Integrations Dashboard and 6 SaaS Management pages (Subscription, Usage, Billing, Team, Organization, Pricing).

**Architecture:** Settings pages with mock data, subscription tier badges, usage meters, and mock integration connections.

**Tech Stack:** React 19, TypeScript, Tailwind, Framer Motion

---

## Task 1: Integrations Dashboard

**Files to create:**
- `src/pages/settings/IntegrationsDashboard.tsx`

**Features:**
- Grid of integration cards (Splunk, Microsoft Sentinel, CrowdStrike, Slack)
- Each card shows: Logo placeholder, name, status (Connected/Disconnected), last sync
- Connect/Disconnect buttons (mock toggle)
- Integration details panel on click

---

## Task 2: Subscription Management

**Files to create:**
- `src/pages/saas/SubscriptionManagement.tsx`

**Features:**
- Current plan display (Community/Pro/Enterprise)
- Plan comparison cards with features
- Upgrade/Downgrade buttons (mock)
- Tier badge display

---

## Task 3: Usage Dashboard

**Files to create:**
- `src/pages/saas/UsageDashboard.tsx`

**Features:**
- Usage meter showing requests used vs. limit
- Daily/Weekly/Monthly charts
- Breakdown by endpoint
- Tier-based limits display

---

## Task 4: Billing & Invoices

**Files to create:**
- `src/pages/saas/BillingInvoices.tsx`

**Features:**
- Current payment method display
- Invoice history table (date, amount, status, download)
- Mock invoice data

---

## Task 5: Team & Users

**Files to create:**
- `src/pages/saas/TeamUsers.tsx`

**Features:**
- User list table (name, email, role, status)
- Role badges (Admin/Analyst/Viewer)
- Invite user button (mock modal)
- Remove user actions

---

## Task 6: Organization Settings

**Files to create:**
- `src/pages/saas/OrganizationSettings.tsx`

**Features:**
- Organization name display
- API keys list with reveal/copy
- Webhooks configuration (mock)
- Danger zone (delete org)

---

## Task 7: Pricing Page

**Files to create:**
- `src/pages/saas/PricingPage.tsx`

**Features:**
- 3 pricing tiers (Community, Pro, Enterprise)
- Feature comparison table
- Current plan indicator
- CTA buttons

---

## Task 8: Add Routes and Commit

**Files to modify:**
- `src/App.tsx` - Add all 7 new routes

**Commands:**
```bash
git add .
git commit -m "feat: add integrations and SaaS pages"
```

---

## Summary

Phase 3 creates 7 new pages:
1. Integrations Dashboard - Splunk, Sentinel, CrowdStrike, Slack
2. Subscription Management - Plan view and upgrade
3. Usage Dashboard - Usage meters and charts
4. Billing & Invoices - Payment and invoices
5. Team & Users - User management
6. Organization Settings - API keys and webhooks
7. Pricing Page - Public pricing tiers

Total: 7 new pages + routes