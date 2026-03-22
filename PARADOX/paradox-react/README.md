# PARADOX Enterprise Suite — Intelligence Platform

PARADOX is a high-performance, premium platform designed for FIBRA (Real Estate Investment Trust) portfolio management. It provides a strategic "Command Center" for real-time monitoring of financial performance, risk exposure, and ESG compliance through a modern **Glassmorphism Design System** and **Tailwind CSS v4** integration.

## 🚀 Tech Stack

- **Core**: React 18 + Vite (Fast HMR & Optimized Builds)
- **Backend & Auth**: Supabase (PostgreSQL DB, Authentication Services)
- **Styling**: 
  - **Main Dashboards**: Styled-Components (Themed CSS-in-JS)
  - **Onboarding Flow**: Tailwind CSS v4 (Modern, high-performance styling)
- **Routing**: React Router 6 (SPA with Auth Guards & Route Isolation)
- **Design System**: Custom Glassmorphism (HSL-based tokens, backdrop filters, translucent shadows)
- **Icons**: Material Symbols Outlined (Google Fonts) & Lucide React

## 🛠 Features & Functionality

### 1. Premium Landing Experience
- **Dynamic Hero Section**: High-contrast introduction with fluid animations and responsive dashboard mockups.
- **Glassmorphism Architecture**: Boxed, perfectly padded feature and audience cards for a unified, high-end visual aesthetic.
- **Structural Rhythm**: Strategic heavy vertical padding explicitly isolating sections for maximum breathing room.

### 2. Unified Dashboard Suite
- **Main Overview**: Portfolio-wide KPIs (FFO, occupancy), regulatory rails, and asset heatmaps.
- **Financial Metrics**: Deep dives into Revenue vs. Expenses, EBITDA margins, and asset-level NOI.
- **Portfolio Analysis**: Geographic concentration maps and asset type breakdown.
- **Risk Management**: Probability vs. Impact heatmaps and debt maturity profiles.
- **Compliance & ESG**: Regulatory reporting status and ESG category scorecards.

### 3. Multi-Role Onboarding Flow
- **FIBRA Executive Flow**: 8-step journey for portfolio health, governance, and capital planning.
- **Regulator Flow**: Specialized 9-step path for compliance monitoring and audit oversight.
- **Progress Tracking**: Dynamic progress bar with zigzag label layout for maximum legibility.
- **High Performance**: Optimized for compactness and speed using Tailwind v4.

### 4. Enterprise Authentication & Security
- **Supabase Backend**: Fully integrated Supabase services for secure user registration, session management, and authorization.
- **Dynamic Context**: App-wide `useAuth` capability securely parsing real-time profile data (e.g., dynamically branding the Launchpad).
- **Login & Signup**: Responsive, glassmorphism split-layouts optimized for 1080p viewports.
- **Password Recovery**: Integrated recovery system handled entirely via Supabase Auth services.

### 5. Dynamic UX Features
- **UI Compactness**: Global spacing optimization across all screens to minimize unnecessary scrolling.
- **Scenario Control**: Dynamic accent color changes (*Baseline*, *Stressed*, *Accelerated*).
- **Launchpad**: Mission-control landing page for rapid module navigation tailored to the active user.

## 🏗 Directory Structure

```text
paradox-react/
├── src/
│   ├── components/       # Dashboard components (Header, Sidebar, Sidebar, Cards)
│   │   └── onboarding/   # Optimized OnboardingLayout and ProgressBar
│   ├── design/           # Theme.js (Styled-components tokens)
│   ├── pages/            # Core pages (Dashboards, Login, Signup, Recovery)
│   │   └── onboarding/   # Specialized role-based onboarding screens
│   ├── context/          # Onboarding context for cross-step state
│   ├── utils/            # Shared utilities
│   ├── lib/              # Library configurations (e.g., supabaseClient.js)
│   ├── scripts/          # Admin helper scripts (e.g., deleteSupabaseData.js for database cleanup)
│   ├── App.jsx           # Routing configuration with Route Isolation
│   ├── index.css         # Global Tailwind v4 directives and theme variables
│   └── main.jsx          # Application entry point
├── tailwind.config.js    # Tailwind v4 configuration
└── vite.config.js        # Vite config with Tailwind CSS plugin
```

## 🚥 Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [npm](https://www.npmjs.com/)

### Installation & Run
1. `npm install` — Install project and design system dependencies.
2. `npm run dev` — Launch the dev server (defaults to `http://localhost:5173` or the next available port).
3. `npm run build` — Generate production bundle.

## 📜 Workflow

1.  **Authentication**: Users enter via Login/Signup or use the Recovery flow if needed.
2.  **Role Selection**: First-time users are guided through role-based onboarding.
3.  **Launchpad**: Secure users land on the Mission Control page to access specialized modules.
4.  **Module Navigation**: Move between Finance, Risks, and ESG dashboards via the optimized Sidebar.
5.  **Interactive Analysis**: Toggle scenarios and explore asset data with premium glassmorphism effects.

---
*Optimized for the PARADOX Platform — Compact, Responsive, and Secure.*
