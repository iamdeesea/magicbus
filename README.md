# Magic Bus India Foundation — OpenClaw Workspace

> A comprehensive, AI-powered internal communications and workspace management platform built for **Magic Bus India Foundation**, one of India's largest NGOs working with adolescents in poverty.

![Status](https://img.shields.io/badge/status-prototype-fdcd0a)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-dc2126)
![Charts](https://img.shields.io/badge/charts-Chart.js%204.4-3B82F6)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Pages & Views](#pages--views)
- [AI Visualization Engine](#ai-visualization-engine)
- [Brand & Theme](#brand--theme)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Browser Support](#browser-support)
- [License](#license)

---

## Overview

**OpenClaw Workspace** is an internal mail, messaging, and team management platform designed for Magic Bus India Foundation's leadership team. It features:

- A complete **email management centre** with AI-powered summaries, sentiment analysis, and priority scoring
- **Real-time messaging** with AI digest capabilities
- **Advanced analytics dashboard** with 17+ interactive charts including AI-powered predictive analytics
- **Team directory** with filterable people management
- **Task/workspace board** with Kanban-style organisation
- A professional theme aligned with **Magic Bus brand identity** (Gold #fdcd0a, Red #dc2126)

The platform is a **fully client-side prototype** — all data is generated and rendered in the browser with no backend required.

---

## Features

### Core Features
| Feature | Description |
|---------|-------------|
| **Dashboard** | 6 stat cards with animated counters & sparklines, AI Insights panel, department/category charts |
| **Mail Centre** | Email listing with AI summaries, keywords, sentiment badges, priority scoring, inline sparklines |
| **Messages** | Real-time message threads with AI digest, message grouping by date |
| **Analytics** | 17+ interactive charts — line, bar, radar, polar, doughnut, bubble, stacked area, heatmap, funnel |
| **People** | Team directory with search/filter, department filters, person detail modals |
| **Task Board** | Kanban workspace with label-coded cards, task creation |
| **Settings** | Organisation information view |

### Enhanced Features
| Feature | Description |
|---------|-------------|
| **Command Palette** | `Ctrl+K` — Quick search & navigation across all sections |
| **Dark Mode** | Full dark theme toggle (`D` key) with all components styled |
| **Notifications Drawer** | Real-time notification feed with read/unread management |
| **Data Export** | Export mails, messages, analytics, and people data as CSV |
| **Keyboard Shortcuts** | 15+ shortcuts for rapid navigation (`?` to view all) |
| **Sidebar Collapse** | Collapsible navigation with `[` key |
| **FAB Menu** | Floating action button for compose, add task, AI analysis, export |
| **Quick Reply** | Inline email reply with AI draft generation |
| **Breadcrumbs** | Contextual navigation trail |

### AI-Powered Visualizations
| Visualization | Type | Description |
|--------------|------|-------------|
| **Stat Card Sparklines** | Canvas mini-charts | 7-day trend sparklines on all 6 dashboard stat cards |
| **AI Predictions Panel** | Card grid | 4 predictive cards — Inbox Forecast, Backlog Risk, Engagement Trend, Busiest Hour |
| **Email Volume Forecast** | Line + bands | Actual vs AI-predicted volume with upper/lower confidence corridors |
| **Topic Trends** | Stacked area | 5 NLP-detected topics (Programme Impact, Finance, Board, Field Ops, HR) over 8 weeks |
| **Communication Flow** | Nested doughnut | Outbound (outer ring) vs Inbound (inner ring) by 10 departments |
| **AI Priority Matrix** | Bubble scatter | Urgency × Importance by department, bubble size = volume |
| **Response Trend & SLA** | Mixed bar + line | Average response hours with target line + SLA compliance % (dual Y-axis) |
| **Engagement Scores** | Horizontal bar | Top 12 people colour-coded by score (green ≥85, gold ≥70, red <70) |
| **Dept Cross-Talk Heatmap** | CSS grid | 8×8 interactive department interaction frequency matrix |
| **Email Processing Funnel** | HTML funnel | 6-stage pipeline (Received → Archived) with conversion rates and dropoff |
| **AI Anomaly Detection** | Line + markers | Baseline trend with highlighted anomaly points (cross markers) |
| **AI Topic Word Cloud** | HTML cloud | 24 Magic Bus-specific terms sized by NLP weight |
| **Geographic Distribution** | Bar chart | Communication volume across 8 Indian regions |
| **Mail Sender Intelligence** | Multi-chart panel | Per-email: 24h activity histogram, sentiment bars, priority gauge, KPIs |
| **Mail List Sparklines** | Inline canvas | 48×20px mini sparklines in each email row |
| **Analytics AI Insights** | Info bar | 4 contextual AI-generated observations |

---

## Project Structure

```
magicbus-workspace/
├── index.html              # Main HTML document — all views, modals, overlays (656 lines)
├── README.md               # This documentation file
├── css/
│   └── styles.css          # Complete stylesheet — layout, components, dark mode, AI viz (1,279 lines)
├── js/
│   ├── app.js              # Core engine — data, rendering, navigation, base charts (812 lines)
│   ├── enhanced.js         # Enhancement layer — command palette, dark mode, modals (540 lines)
│   └── ai-viz.js           # AI visualization engine — advanced charts & analytics (676 lines)
└── assets/                 # Reserved for static assets (images, icons, etc.)
```

### File Responsibilities

#### `index.html`
- Single-page application shell with 7 page views
- Modals: Compose email, Person detail, Keyboard shortcuts
- Overlays: Command palette, Notification drawer
- FAB (Floating Action Button) menu
- Script loading order: `app.js` → `enhanced.js` → `ai-viz.js`

#### `css/styles.css`
- CSS custom properties for brand colours (`--mb-red`, `--mb-gold`, etc.)
- Responsive grid layouts (`.grid-2`, `.grid-3`)
- Component styles for panels, stat cards, mail items, message bubbles
- Dark mode (`.dark` class) full override set
- AI visualization styles: glow panels, sparklines, heatmap grid, funnel, word cloud, gauges
- Professional typography with Lato font

#### `js/app.js`
- **Data layer**: `ALL_MAILS` (36 emails), `ALL_MESSAGES` (18 threads), `ALL_PEOPLE` (18 team members), `ALL_TASKS` (10 tasks)
- **Navigation**: `showPage()` function, sidebar click handlers
- **Rendering**: `renderDashboard()`, `renderMails()`, `renderMailDetail()`, `renderMessages()`, `renderAnalytics()`, `renderPeople()`, `renderWorkspace()`
- **Charts**: 8 base Chart.js charts (2 dashboard + 6 analytics)
- **Utilities**: `getAISummary()`, `getAIKeywords()`, `getAIDraft()`, random data generators

#### `js/enhanced.js`
- **Overrides**: Extends `renderDashboard`, `renderPeople`, `renderMailDetail`, `renderWorkspace`
- **Components**: Welcome banner, animated counters, AI Insights panel
- **Features**: Command palette (`Ctrl+K`), notification drawer, dark mode toggle, sidebar collapse
- **Interactions**: Person detail modal, quick reply, data export, keyboard shortcuts

#### `js/ai-viz.js`
- **Overrides**: Extends `renderDashboard`, `renderAnalytics`, `renderMailDetail`, `renderMails`
- **Chart engine**: 7 new Chart.js charts + 4 HTML-rendered visualizations
- **Dashboard additions**: Stat sparklines, AI predictions panel
- **Mail additions**: Sender intelligence panel, inline sparklines
- **Analytics additions**: 11 advanced chart panels, AI insight bar, word cloud
- **Chart management**: `aiCharts` registry with `destroyAICharts()` cleanup

---

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **HTML5** | — | Semantic markup, single-page app structure |
| **CSS3** | — | Custom properties, Grid, Flexbox, transitions, animations |
| **Vanilla JavaScript** | ES6+ | All logic, no frameworks |
| **Chart.js** | 4.4.1 | Interactive charts (CDN: `cdn.jsdelivr.net`) |
| **Font Awesome** | 6.5.1 | Icon library (CDN: `cdnjs.cloudflare.com`) |
| **Google Fonts** | Lato | Brand typography (weights: 300, 400, 700, 900) |

**No build tools, no npm, no bundler** — open `index.html` directly or serve via any HTTP server.

---

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- Python 3.x (for local server) OR any static file server

### Quick Start

```bash
# Clone or extract the project
cd magicbus-workspace

# Option 1: Python HTTP server
python -m http.server 8080

# Option 2: Node.js
npx serve -p 8080

# Option 3: Open directly
# Just double-click index.html (some features may be limited without a server)
```

Then visit **http://localhost:8080** in your browser.

---

## Pages & Views

### 1. Dashboard (`#page-dashboard`)
The landing page showing an overview with:
- Welcome banner with date and summary
- 6 stat cards (Total Emails, Unread Emails, Total Messages, Unread Messages, Team Members, Urgent Items) — each with animated counters and sparkline trends
- AI Insights panel with actionable recommendations
- AI Predictions panel with 4 forecast cards
- Department email distribution bar chart
- Email category donut chart

### 2. Mail Centre (`#page-mails`)
Full email management interface:
- Email list with sender avatars, subject lines, previews, tags
- Inline sparklines showing sender activity
- Click to open email detail view with:
  - AI-generated summary, keywords, sentiment badge, priority score
  - Sender Intelligence panel (24h activity, sentiment bars, priority gauge)
  - Quick reply with AI draft generation
  - Email actions toolbar (reply, forward, archive, star, delete)

### 3. Messages (`#page-messages`)
Team messaging interface:
- Message threads grouped by date
- AI Digest summary of recent conversations
- Sender avatars and timestamps

### 4. Analytics (`#page-analytics`)
Comprehensive data analytics with 17+ charts:
- **KPI bar**: 4 computed statistics
- **Base charts** (6): Volume trend, Sentiment polar, Top communicators, Response time, Department radar, Activity heatmap
- **AI Advanced charts** (11): Forecast, Topic trends, Communication flow, Priority matrix, Response trend & SLA, Engagement scores, Dept cross-talk heatmap, Email funnel, Anomaly detection, Word cloud, Geographic distribution
- **AI Insights bar**: 4 contextual observations

### 5. People (`#page-people`)
Team directory:
- Search bar with department filter buttons
- People cards with avatar, name, role, department, email
- Click for detail modal with full profile

### 6. Task Board (`#page-workspace`)
Kanban-style task management:
- Columns: To Do, In Progress, Review, Done
- Task cards with labels, assignees, descriptions
- Add new task functionality

### 7. Settings (`#page-settings`)
Organisation information display for Magic Bus India Foundation.

---

## Brand & Theme

The application uses **Magic Bus India Foundation's** official brand identity:

| Element | Value |
|---------|-------|
| **Primary Gold** | `#fdcd0a` (CSS: `--mb-gold`) |
| **Primary Red** | `#dc2126` (CSS: `--mb-red`) |
| **Dark Gold** | `#d7ae09` (CSS: `--mb-gold-dark`) |
| **Dark Red** | `#b90e17` |
| **Font** | Lato (Google Fonts) |
| **Background** | Light yellow `#FFFBEB` / Dark `#0f0f23` |

Dark mode is toggled via the `D` key or the sidebar toggle, applying the `.dark` class to `<body>`.

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Open Command Palette |
| `/` | Focus Search |
| `C` | Compose Email |
| `N` | Toggle Notifications |
| `D` | Toggle Dark Mode |
| `[` | Toggle Sidebar |
| `?` | Show Shortcuts Modal |
| `1` | Go to Dashboard |
| `2` | Go to Mail Centre |
| `3` | Go to Messages |
| `4` | Go to Analytics |
| `5` | Go to People |
| `6` | Go to Task Board |
| `Esc` | Close Modal/Overlay |

---

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 90+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Safari 15+ | ✅ Full |
| Mobile browsers | ⚠️ Responsive but desktop-optimised |

---

## Data

All data is **mock/simulated** and generated client-side. No real personal data is used. The prototype includes:
- **36 emails** across departments (Programmes, Finance, HR, Field Operations, Partnerships, Technology, M&E, Communications)
- **18 message threads** from team members
- **18 people** with Indian names and Magic Bus-relevant roles
- **10 tasks** across 4 Kanban columns
- **AI-generated analytics** with realistic distributions modelled on NGO communication patterns

---

## License

This project is a prototype built for **Magic Bus India Foundation** demonstration purposes.

© 2026 Magic Bus India Foundation. All rights reserved.

---

*Built with ❤️ for Magic Bus India Foundation — Equipping adolescents in poverty with the skills to grow up and move out of poverty.*
