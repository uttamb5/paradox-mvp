# PARADOX — Project Documentation

> **Last updated:** 22 Feb 2026  
> Enterprise REIT analytics suite. Dark-themed, scenario-aware, multi-page HTML application.

---

## Project Structure

```
PARADOX/
├── index.html                          ← Entry point (redirects → generated_screen_2)
├── template/
│   └── template.html                   ← Master template (reference file)
├── generated_screen_2/
│   └── code.html                       ← Launchpad (home/start page)
├── main_dashboard_overview/
│   └── code.html
├── financial_metrics_dashboard/
│   └── code.html
├── financial_performance_deep-dive/
│   └── code.html
├── portfolio_analysis_dashboard/
│   └── code.html
├── portfolio_analysis_&_concentration/
│   └── code.html
├── risk_management_dashboard/
│   └── code.html
├── compliance_dashboard/
│   └── code.html
└── esg_performance_&_compliance/
    └── code.html
```

---

## Entry Point & Navigation Flow

| File | Role |
|---|---|
| `index.html` | Instant redirect to `generated_screen_2/code.html` via `meta http-equiv="refresh"` and `window.location.href` |
| `generated_screen_2/code.html` | **Launchpad** — the application home page; links out to all module pages |
| All module `code.html` files | PARADOX dark-themed analytical dashboards |

**PARADOX logo in sidebar → `../index.html`** on every module page (which then redirects to Launchpad).

---

## Template System

All module pages share the same shell, defined in `template/template.html`.

### Technology
- **Tailwind CSS** via CDN (`https://cdn.tailwindcss.com?plugins=forms,container-queries`)
- **Google Fonts** — Inter (weights 300–900)
- **Material Symbols Outlined** icon font (Google CDN)
- Pure HTML + vanilla JavaScript — no frameworks, no build step

### Tailwind Custom Tokens

| Token | Value | Usage |
|---|---|---|
| `primary` | `#0f1729` | Sidebar background |
| `primary-hover` | `#1a2744` | Hover states |
| `accent-baseline` | `#3b82f6` | Baseline scenario colour (blue) |
| `accent-stressed` | `#f59e0b` | Stressed scenario colour (amber) |
| `accent-accel` | `#10b981` | Accelerated scenario colour (green) |
| `background-dark` | `#10131c` | Page background |
| `surface` | `#1b1f2d` | Cards, header, context panel |
| `border-dark` | `#252a3a` | All borders |

---

## Layout — Every Module Page

```
┌──────────────────────────────────────────────────────────┐
│  SIDEBAR (w-64, collapsible to 56px)                     │
│  ├─ PARADOX logo → links to ../index.html                │
│  ├─ Collapse toggle button                               │
│  ├─ Nav links (active link highlighted with colour bar)  │
│  └─ Export Report button (footer)                        │
├───────────────────────────────────────────────┬──────────┤
│  HEADER (h-16)                                │  CONTEXT │
│  ├─ Fund selector dropdown                    │  PANEL   │
│  ├─ Scenario switcher (Baseline/Stressed/Accel│  (320px, │
│  ├─ Scenario badge                            │  slides  │
│  ├─ Quarter picker dropdown                   │  in/out) │
│  ├─ Run PARADOX button                        │          │
│  ├─ Notifications bell                        │          │
│  └─ User avatar + dropdown                    │          │
├───────────────────────────────────────────────┤          │
│  MAIN CONTENT AREA (scrollable)               │          │
│  ├─ Breadcrumb trail                          │          │
│  ├─ Page title + description                  │          │
│  └─ Page-specific content                     │          │
└───────────────────────────────────────────────┴──────────┘
```

---

## Working Interactive Features

### Sidebar
- **Collapse/expand** — toggle button hides labels, shrinks sidebar to 56 px icon rail; expands back to 264 px with labels visible
- **Active nav link** — highlighted with a scenario-coloured left bar and `bg-white/8` background
- **PARADOX logo** — clickable `<a>` tag, navigates to `../index.html`

### Scenario Switcher
Three buttons in the header toggle the active scenario across the whole page:

| Scenario | CSS Class | Colour |
|---|---|---|
| Baseline | `scenario-baseline` | `#3b82f6` (blue) |
| Stressed | `scenario-stressed` | `#f59e0b` (amber) |
| Accelerated | `scenario-accel` | `#10b981` (green) |

Switching scenario updates:
- `--scenario-color` and `--scenario-bg` CSS variables on `<body>`
- All elements using `var(--scenario-color)` (progress bars, badges, chart fills, donut strokes, KPI accents)
- The scenario badge text and pill colour in the header
- The scenario badge in the context panel
- The Run PARADOX button background colour

### Dropdowns
- **Fund Selector** — switches displayed fund name
- **Quarter Picker** — switches displayed quarter label (header + context panel)
- **User Menu** — sign out option
- All dropdowns close when clicking outside (overlay div `#dropdown-overlay`)

### Run PARADOX Button
- Shows pulsing animation at idle
- On click: button disables, icon spins, label changes to "Running…"
- After 3 s: icon changes to `check_circle`, label shows "Complete"
- After a further 2.5 s: button resets to idle with pulse animation

### Context Panel
- Hidden by default (width: 0)
- Toggled by the `dock_to_right` icon button in the header
- Slides open to 320 px showing scenario, quarter, and run status

---

## Pages & Content

### `generated_screen_2` — Launchpad
Home page. Links to all dashboard modules. Entry point after redirect from `index.html`.

### `main_dashboard_overview`
- KPI tiles: FFO Yield, Occupancy, LTV Ratio, Distribution Coverage, Cap Rate
- Portfolio Value & Distribution Timeline (bar chart visual)
- Regulatory Hard Rails (3 compliance gauges)
- ESG snapshot (Environmental / Social / Governance cards)
- Asset Performance Heatmap (coloured grid)
- Alerts Feed (Critical Risk, Strategy Update, System Info)

### `financial_metrics_dashboard`
- EBITDA Margin, Interest Coverage, Revenue vs Expenses, Asset-level NOI breakdown
- Breadcrumb: `Launchpad → Financial Metrics`
- Active nav: Financial Metrics

### `financial_performance_deep-dive`
- Financial KPIs & Debt Profile deep-dive
- Debt obligation maturity schedules, distribution coverage analysis
- Breadcrumb: `Launchpad → Financial Metrics → Deep-Dive`
- Active nav: Financial Metrics

### `portfolio_analysis_dashboard`
- Portfolio composition, sector allocation, asset breakdown
- Active nav: Portfolio Analysis

### `portfolio_analysis_&_concentration`
- KPI cards: Total AUM, Portfolio WALE, Occupancy Rate, Net Initial Yield
- Geographic Concentration map with interactive hotspot bubbles
- Sector Breakdown donut chart (Logistics 42.5%, Retail 28.4%, Office 15.2%, Others 13.9%)
- Top Tenants list with risk flagging (WeWork flagged high risk)
- Asset Yield Heatmap (10×6 grid, opacity-based intensity)
- Transactions table with occupancy, WALE, value, and risk score columns
- Breadcrumb: `Launchpad → Portfolio Analysis → Geographic Concentration`
- Active nav: Portfolio Analysis

### `risk_management_dashboard`
- Risk heatmap, debt maturity chart, tenant credit exposure donut
- Compliance checklist table
- Active nav: Risk Management (shows ⚠ 3 badge)

### `compliance_dashboard`
- Regulatory progress bars, ESG E/S/G scorecard
- Audit trail log, document repository
- Active nav: Compliance

### `esg_performance_&_compliance`
- E/S/G scorecards, Facility Compliance heatmap table
- Governance radar chart, MRV completeness tracking
- Active nav: ESG Performance

---

## Navigation Links in Sidebar (All Pages)

| Label | Href |
|---|---|
| Overview | `../main_dashboard_overview/code.html` |
| Financial Metrics | `../financial_metrics_dashboard/code.html` |
| Portfolio Analysis | `../portfolio_analysis_dashboard/code.html` |
| Risk Management | `../risk_management_dashboard/code.html` |
| Compliance | `../compliance_dashboard/code.html` |
| ESG Performance | `../esg_performance_&_compliance/code.html` |

Breadcrumbs on all pages link back to `../generated_screen_2/code.html` (Launchpad).

---

## CSS Utilities (Custom)

```css
.no-scrollbar          /* hides scrollbar cross-browser */
.scenario-baseline     /* sets --scenario-color to blue */
.scenario-stressed     /* sets --scenario-color to amber */
.scenario-accel        /* sets --scenario-color to green */
.sp                    /* scenario pill: uses var(--scenario-color/bg) */
.nav-link              /* sidebar nav item base */
.nav-link.active       /* highlighted nav item */
.nav-link-active-bar   /* coloured left bar on active link */
.run-pulse             /* pulsing box-shadow animation on Run button */
.spin                  /* 360° spin animation */
.heatmap-cell          /* hover outline on yield heatmap cells */
```
