# PARADOX Enterprise Suite — Intelligence Platform

> **Version 2.0.0** — AI-powered portfolio intelligence for FIBRA real estate investment trusts.

PARADOX is a premium, enterprise-grade platform for FIBRA (Fideicomiso de Infraestructura y Bienes Raíces) portfolio management. It provides a strategic "Command Center" for real-time monitoring of financial performance, risk exposure, and ESG compliance — with scenario-driven analysis across Baseline, Stressed, and Accelerated modes.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 19 + Vite 7 (HMR, optimized builds) |
| **Backend & Auth** | Supabase (PostgreSQL, Auth, Row-Level Security) |
| **Dashboard Styling** | Styled-Components v6 (Themed CSS-in-JS, Glassmorphism) |
| **Onboarding Styling** | Tailwind CSS v4 |
| **Routing** | React Router v7 (SPA, Auth Guards, Route Isolation) |
| **Icons** | Material Symbols Outlined (Google Fonts) + Lucide React |
| **Design System** | Custom dark Glassmorphism (backdrop-filter, HSL palette, translucent surfaces) |

---

## ✨ Features & Functionality

### 1. Premium Landing Page
- Responsive **Hero Section** with animated dashboard mockup
- **Glassmorphism feature cards**: boxed layout, consistent padding, dark aesthetic
- **Audience Section**: personas (FIBRA Executive, Regulator, Investor)
- **Footer** with navigation links and branding
- Fully **mobile-responsive** layout

### 2. Enterprise Authentication
- **Supabase Auth** — secure `signInWithPassword`, `signUp`, `signOut`, `resetPasswordForEmail`
- **Session persistence** via `onAuthStateChange` (synchronous callback, race-condition safe)
- **Route Guards** — `RequireAuth` HOC protects all dashboard routes; 3-second loading safety timeout prevents blank screens
- **Login** and **Signup** pages — glassmorphism split-layout design
- **Password Recovery** — integrated with Supabase email flow
- Dynamic profile loading (`profiles` table) bound to `AuthContext`

### 3. Launchpad — Mission Control
- Authenticated landing hub displaying the user's name from Supabase profile
- **6 module cards** — Main Dashboard, Financial Metrics, Portfolio Analysis, Risk Management, Compliance, User Onboarding
- Quick-launch links to each dashboard module

### 4. Scenario Analysis Engine
- **Three Analysis Modes**: `Baseline`, `Stressed`, `Accelerated`
- **`ScenarioContext`** — shared React context propagating the active scenario across all dashboard pages
- **`scenarioData.js`** — centralized data store with per-scenario metric sets for all four dashboards
- **"Run PARADOX" trigger** — 2-second animation in Header, then pushes new data to all panels
- **Scenario Banner** — appears on each dashboard page after a run with scenario label and description
- **Fade-in animations** — all panels animate on every scenario switch

### 5. Dashboard Modules

#### 📊 Main Overview (`/overview`)
- **KPI Cards**: FFO Yield, Occupancy, LTV Ratio, Distribution Coverage, Cap Rate
- **Bar Chart**: Revenue performance bars (scenario-driven heights)
- **Regulatory Rails**: Distribution Limit and Leverage Ceiling gauges
- **ESG Scorecards**: Environmental (grade), Social (score/100), Governance (tier)
- **Risk Heatmap**: 24-cell probability/impact grid (colour-coded per scenario)
- **Live Alerts**: Contextual alert feed (Critical Risk, Strategy Update, System Info)

#### 💰 Financial Metrics (`/financial-metrics`)
- **KPI Cards**: EBITDA Margin, Interest Coverage Ratio, LTV (Loan to Value)
- **Revenue vs. Expenses Bar Chart**: 7-month comparison with scenario-driven bar heights
- **Asset-Level NOI Table**: Gross revenue, op. expenses, NOI, margin, trend bar per asset

#### 🗺 Portfolio Analysis (`/portfolio-analysis`)
- **KPI Cards**: Total AUM, Avg Occupancy, Total Sq Ft, Net Leasable Area
- **Geographic Distribution Map**: Full inline SVG map of Mexico
  - Country outline (mainland + Baja California peninsula)
  - Grid lines, compass rose, scale bar, "MEXICO" watermark
  - Glowing asset pins at 6 FIBRA cities: CDMX, Monterrey, Guadalajara, Querétaro, Tijuana, Mérida
  - Pulsing ring on the primary hub (CDMX); dashed connection lines
  - Accelerated scenario adds Cancún + Veracruz pins
- **Asset Type Donut Chart**: Industrial / Office / Retail breakdown (SVG, scenario-aware segments and %)

#### ⚠️ Risk Management (`/risk-management`)
- **KPI Cards**: Overall Risk Score, Total Debt at Risk, Portfolio Compliance %
- **Risk Heatmap**: Probability vs. Impact grid (colour-coded — green/amber/red per scenario)
- **Debt Maturity Profile**: Bar chart across 2024–2028+
- **Tenant Credit Rating Donut**: AAA-A / BBB-BB+ / Below Investment Grade breakdown
- **Compliance Checklist Table**: Item, last reviewed, responsible party, status badge

#### ✅ Compliance (`/compliance`) & 🌱 ESG (`/esg`)
- Static compliance reporting and ESG category scorecards

### 6. Multi-Role Onboarding Flow
- **Role Selection** screen → branching paths
- **FIBRA Executive Flow** — 4-step journey (portfolio health, governance, capital planning, completion)
- **Regulator Flow** — 9-step specialized compliance monitoring path
- Built with **Tailwind CSS v4** for performance
- `OnboardingContext` tracks state across all steps

---

## 🏗 Directory Structure

```text
paradox-react/
├── public/
│   └── .htaccess               # Apache redirect rules for SPA routing
├── src/
│   ├── assets/                 # Static images and media
│   ├── components/             # Shared UI components
│   │   ├── GlassCard.jsx       # Base glassmorphism card
│   │   ├── Header.jsx          # App header with scenario selector + Run PARADOX button
│   │   ├── KPICard.jsx         # Reusable KPI metric card
│   │   ├── Layout.jsx          # Dashboard layout shell (Sidebar + Outlet)
│   │   ├── Sidebar.jsx         # Navigation sidebar
│   │   ├── Table.jsx           # Styled table primitives
│   │   └── onboarding/         # OnboardingLayout, ProgressBar
│   ├── context/
│   │   ├── AuthContext.jsx     # Supabase auth state (user, profile, loading, login/logout)
│   │   ├── OnboardingContext.jsx# Cross-step state for onboarding flows
│   │   └── ScenarioContext.jsx # Active scenario + hasRun state shared across dashboards
│   ├── data/
│   │   └── scenarioData.js     # All metric datasets for Baseline/Stressed/Accelerated scenarios
│   ├── design/
│   │   └── Theme.js            # Styled-components theme tokens + GlobalStyles
│   ├── lib/
│   │   └── supabaseClient.js   # Supabase client initialization
│   ├── pages/
│   │   ├── LandingPage/        # Landing page + all section components
│   │   │   └── sections/       # Hero, Features, Audience, Footer, etc.
│   │   ├── onboarding/
│   │   │   ├── fibra-exec/     # FibraOnboardingScreen1–4
│   │   │   └── regulator/      # RegulatorOnboardingScreen1–9
│   │   ├── ComplianceDashboard.jsx
│   │   ├── ESGDashboard.jsx
│   │   ├── FinancialMetricsDashboard.jsx
│   │   ├── Launchpad.jsx
│   │   ├── Login.jsx
│   │   ├── Overview.jsx
│   │   ├── PortfolioAnalysisDashboard.jsx
│   │   ├── Recovery.jsx
│   │   ├── RiskManagementDashboard.jsx
│   │   ├── RoleSelection.jsx
│   │   └── Signup.jsx
│   ├── utils/
│   │   └── auth.js             # Legacy localStorage auth helpers (retained for reference)
│   ├── App.jsx                 # Route definitions, RequireAuth guard, ThemeProvider
│   ├── index.css               # Global styles + Tailwind v4 directives
│   └── main.jsx                # App entry point
├── vercel.json                 # Vercel SPA rewrite rules
├── package.json
└── vite.config.js
```

---

## 🚥 Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- npm v9+

### Environment Variables
Create a `.env` file in the project root:
```env
VITE_SUPABASE_URL=https://<your-project>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-key>
```

### Install & Run
```bash
npm install        # Install all dependencies
npm run dev        # Start dev server → http://localhost:5173
npm run build      # Production bundle → dist/
npm run preview    # Preview production build locally
```

> ⚠️ **Run only ONE dev server instance at a time.** Multiple `npm run dev` processes sharing the same `localhost` will cause Supabase auth lock contention errors.

---

## 📜 Application Workflow

```
Landing Page (/)
    ↓ Log In / Sign Up
Authentication (Supabase)
    ↓ Session confirmed
Launchpad (/launchpad)            ← Mission Control
    ↓ Select Module
┌─────────────────────────────────────────────────────────┐
│  Header: Choose Scenario (Baseline / Stressed / Accel)   │
│          Click "Run PARADOX" → 2s animation → data push  │
└─────────────────────────────────────────────────────────┘
    ↓
Dashboard Modules (all scenario-aware):
  /overview            → Portfolio KPIs, ESG, Alerts, Heatmap
  /financial-metrics   → EBITDA, ICR, LTV, NOI Table
  /portfolio-analysis  → AUM, Mexico Map, Asset Mix Donut
  /risk-management     → Risk Score, Debt Maturity, Compliance
  /compliance          → Regulatory Reporting
  /esg                 → ESG Scorecards
```

---

## 🔑 Key Architecture Decisions

| Decision | Rationale |
|---|---|
| `onAuthStateChange` synchronous callback | Supabase doesn't officially support async callbacks; making it sync prevents `loading` from hanging indefinitely |
| `ScenarioContext` lifted above dashboards | Allows Header (Run PARADOX) to push data simultaneously to all open dashboard components |
| `scenarioData.js` centralised data layer | Single source of truth for all scenario metric values — easy to extend or connect to a real API |
| No external map library | Portugal SVG map is fully inline — no API key, no network dependency, zero bundle overhead |
| `RequireAuth` 3-second timeout | Prevents blank screen if Supabase auth event never fires (e.g., network issue, browser storage cleared) |

---

*PARADOX — Know Before You Invest.*
