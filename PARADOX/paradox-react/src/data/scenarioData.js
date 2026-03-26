// src/data/scenarioData.js
// Metric datasets for Baseline / Stressed / Accelerated modes.
// Used by: Overview, FinancialMetricsDashboard, PortfolioAnalysisDashboard, RiskManagementDashboard

const scenarioData = {
  baseline: {
    label: 'Baseline',
    description: 'Steady-state projections based on current portfolio performance.',
    // ── Overview KPIs ───────────────────────────────────────────────────────
    kpis: [
      { title: 'FFO Yield',      value: '8.4%',  trend: '+0.2%',  status: 'up',   label: 'Stable',   color: '#10b981' },
      { title: 'Occupancy',      value: '94.2%', trend: '-0.5%',  status: 'down', label: 'Warning',  color: '#f59e0b' },
      { title: 'LTV Ratio',      value: '38.5%', trend: '+1.1%',  status: 'up',   label: 'Optimal',  color: '#3b82f6' },
      { title: 'Dist. Coverage', value: '1.2x',  trend: '-0.1x',  status: 'down', label: 'On Track', color: '#10b981' },
      { title: 'Cap Rate',       value: '7.1%',  trend: '+0.3%',  status: 'up',   label: 'Rising',   color: '#10b981' },
    ],
    chartBars: [40, 55, 45, 75, 65, 80],
    rails: [
      { value: '95%', label: 'Distribution Limit', sub: 'Min 95% net income',     color: '#10b981' },
      { value: '38%', label: 'Leverage Ceiling',   sub: 'Max 50% debt-to-equity', color: '#3b82f6' },
    ],
    esg: {
      environmental: { score: 'A-',       sub: 'Carbon Footprint Index', trend: '+4.2% YoY', trendColor: '#10b981' },
      social:        { score: '88/100',   sub: 'Community Impact Score', trend: 'Target 90',  trendColor: null      },
      governance:    { score: 'Platinum', sub: 'Compliance Tier' },
    },
    heatmap: [
      '#059669','#10b981','#34d399','#ef4444','#059669','#059669','#f59e0b','#059669',
      '#10b981','#dc2626','#059669','#34d399','#10b981','#059669','#059669','#fbbf24',
      '#059669','#10b981','#059669','#059669','#f87171','#10b981','#059669','#059669',
    ],
    alerts: [
      { level: 'Critical Risk',   color: '#ef4444', body: 'Property L-04 occupancy dropped below 80% threshold.',     time: '2m ago' },
      { level: 'Strategy Update', color: '#f59e0b', body: 'Scenario "Stressed" indicates 12% revenue variance.',       time: '1h ago' },
      { level: 'System Info',     color: '#3b82f6', body: 'Quarterly ESG data successfully synchronized.',             time: '4h ago' },
    ],
    // ── Financial Metrics ───────────────────────────────────────────────────
    financial: {
      ebitdaMargin:     { value: '42.5%', trend: '+1.2%', trendUp: true  },
      interestCoverage: { value: '3.8x',  trend: '-0.2x', trendUp: false },
      ltv:              { value: '44.2%', trend: '-0.5%', trendUp: false },
      revenueBars:      [70, 74, 78, 82, 86, 90, 94],
      expenseBars:      [35, 37, 39, 41, 43, 45, 47],
      noiTable: [
        { name: 'Paradox Tower',      rev: '$4,250,000', exp: '$1,850,000', noi: '$2,400,000', margin: '56.4%', trend: 75, icon: 'apartment'  },
        { name: 'Industrial Hub A',   rev: '$2,100,000', exp: '$980,000',   noi: '$1,120,000', margin: '53.3%', trend: 60, icon: 'factory'    },
        { name: 'Retail Center West', rev: '$1,850,000', exp: '$1,100,000', noi: '$750,000',   margin: '40.5%', trend: 45, icon: 'storefront' },
        { name: 'Skyline Lofts',      rev: '$3,400,000', exp: '$1,550,000', noi: '$1,850,000', margin: '54.4%', trend: 70, icon: 'home_work'  },
      ],
    },
    // ── Portfolio Analysis ──────────────────────────────────────────────────
    portfolio: {
      aum:       { value: '$4.24B', trend: '2.4%', trendUp: true  },
      occupancy: { value: '94.2%',  trend: '0.5%', trendUp: false },
      sqft:      { value: '12.5M',  trend: '1.2%', trendUp: true  },
      nla:       { value: '10.8M',  trend: '0.8%', trendUp: true  },
      assetMix: [
        { label: 'Industrial', pct: '45%', color: '#3b82f6',              dash: '113 251', offset: '0'    },
        { label: 'Office',     pct: '32%', color: 'rgba(100,116,139,0.5)', dash: '80 251',  offset: '-113' },
        { label: 'Retail',     pct: '23%', color: 'rgba(255,255,255,0.15)',dash: '58 251',  offset: '-193' },
      ],
    },
    // ── Risk Management ──────────────────────────────────────────────────────
    risk: {
      overallRisk:  { value: 'Medium-High', trend: '+2.4%',  trendColor: '#f87171', icon: 'trending_up'     },
      debtAtRisk:   { value: '$42.5M',      trend: '-5.1%',  trendColor: '#10b981', icon: 'trending_down'   },
      compliance:   { value: '94.2%',       trend: 'Stable', trendColor: '#f59e0b', icon: 'horizontal_rule' },
      creditGrade:  '88%',
      creditBands: [
        { label: 'AAA to A-',  pct: '65%', color: '#3b82f6', dash: '65 100', offset: '0'   },
        { label: 'BBB to BB+', pct: '25%', color: '#64748b', dash: '25 100', offset: '-65' },
        { label: 'Below Inv.', pct: '10%', color: '#ef4444', dash: '10 100', offset: '-90' },
      ],
      debtBars: [{ h:20 },{ h:45 },{ h:70, v:15 },{ h:30 },{ h:85 }],
      complianceTable: [
        { item: 'Environmental Certification Renewal', last: 'Oct 12, 2023', resp: 'GreenOps LLC',    status: 'Pass',           color: '#10b981' },
        { item: 'Lender Covenant Compliance',          last: 'Nov 01, 2023', resp: 'Treasury Dept',   status: 'Pending Review', color: '#f59e0b' },
        { item: 'General Liability Insurance Renewal', last: 'Oct 28, 2023', resp: 'Risk Management', status: 'Expiring Soon',  color: '#ef4444' },
        { item: 'Building Safety Audit',               last: 'Nov 15, 2023', resp: 'Facilities Mgr',  status: 'Pass',           color: '#10b981' },
      ],
    },
  },

  stressed: {
    label: 'Stressed',
    description: 'Adverse scenario: rising rates, tenant defaults & market contraction.',
    kpis: [
      { title: 'FFO Yield',      value: '6.1%',  trend: '-2.3%',  status: 'down', label: 'Declining', color: '#ef4444' },
      { title: 'Occupancy',      value: '82.7%', trend: '-11.5%', status: 'down', label: 'At Risk',   color: '#ef4444' },
      { title: 'LTV Ratio',      value: '52.1%', trend: '+13.6%', status: 'down', label: 'Breach',    color: '#ef4444' },
      { title: 'Dist. Coverage', value: '0.9x',  trend: '-0.3x',  status: 'down', label: 'Warning',   color: '#f59e0b' },
      { title: 'Cap Rate',       value: '5.8%',  trend: '-1.3%',  status: 'down', label: 'Shrinking', color: '#ef4444' },
    ],
    chartBars: [30, 35, 28, 50, 40, 55],
    rails: [
      { value: '78%', label: 'Distribution Limit', sub: 'Below 95% mandatory floor',  color: '#ef4444' },
      { value: '52%', label: 'Leverage Ceiling',   sub: 'Exceeds 50% regulatory cap', color: '#ef4444' },
    ],
    esg: {
      environmental: { score: 'B',        sub: 'Carbon Footprint Index', trend: '-1.8% YoY', trendColor: '#ef4444' },
      social:        { score: '72/100',   sub: 'Community Impact Score', trend: 'Target 90',  trendColor: null      },
      governance:    { score: 'Bronze',   sub: 'Compliance Tier' },
    },
    heatmap: [
      '#ef4444','#dc2626','#f87171','#ef4444','#dc2626','#ef4444','#f59e0b','#ef4444',
      '#f87171','#dc2626','#ef4444','#f87171','#f59e0b','#ef4444','#dc2626','#ef4444',
      '#ef4444','#f87171','#dc2626','#ef4444','#dc2626','#f59e0b','#ef4444','#f87171',
    ],
    alerts: [
      { level: 'Critical Breach', color: '#ef4444', body: 'LTV ratio at 52.1% — exceeds regulatory ceiling of 50%. Immediate action required.', time: 'Now'     },
      { level: 'Revenue Warning',  color: '#f59e0b', body: '14 assets flagged for vacancy above 20%. Distribution coverage falling below 1x.',    time: '10m ago' },
      { level: 'Regulatory Alert', color: '#f59e0b', body: 'Interest coverage ratio nearing covenant threshold of 1.5x. Monitor closely.',        time: '30m ago' },
    ],
    financial: {
      ebitdaMargin:     { value: '31.2%', trend: '-11.3%', trendUp: false },
      interestCoverage: { value: '1.6x',  trend: '-2.2x',  trendUp: false },
      ltv:              { value: '58.7%', trend: '+14.5%', trendUp: false },
      revenueBars:      [50, 48, 45, 52, 44, 47, 50],
      expenseBars:      [42, 40, 41, 43, 39, 42, 43],
      noiTable: [
        { name: 'Paradox Tower',      rev: '$2,900,000', exp: '$2,200,000', noi: '$700,000', margin: '24.1%', trend: 28, icon: 'apartment'  },
        { name: 'Industrial Hub A',   rev: '$1,500,000', exp: '$1,180,000', noi: '$320,000', margin: '21.3%', trend: 22, icon: 'factory'    },
        { name: 'Retail Center West', rev: '$1,100,000', exp: '$1,050,000', noi: '$50,000',  margin: '4.5%',  trend: 10, icon: 'storefront' },
        { name: 'Skyline Lofts',      rev: '$2,200,000', exp: '$1,950,000', noi: '$250,000', margin: '11.4%', trend: 18, icon: 'home_work'  },
      ],
    },
    portfolio: {
      aum:       { value: '$3.12B', trend: '26.4%', trendUp: false },
      occupancy: { value: '82.7%',  trend: '11.5%', trendUp: false },
      sqft:      { value: '11.2M',  trend: '10.4%', trendUp: false },
      nla:       { value: '9.1M',   trend: '15.7%', trendUp: false },
      assetMix: [
        { label: 'Industrial', pct: '34%', color: '#ef4444',              dash: '86 251',  offset: '0'    },
        { label: 'Office',     pct: '40%', color: 'rgba(245,158,11,0.6)',  dash: '100 251', offset: '-86'  },
        { label: 'Retail',     pct: '26%', color: 'rgba(255,255,255,0.1)', dash: '65 251',  offset: '-186' },
      ],
    },
    risk: {
      overallRisk:  { value: 'Critical',  trend: '+18.6%', trendColor: '#ef4444', icon: 'trending_up' },
      debtAtRisk:   { value: '$128.3M',   trend: '+201%',  trendColor: '#ef4444', icon: 'trending_up' },
      compliance:   { value: '71.4%',     trend: 'Breach', trendColor: '#ef4444', icon: 'warning'     },
      creditGrade:  '52%',
      creditBands: [
        { label: 'AAA to A-',  pct: '32%', color: '#ef4444', dash: '32 100', offset: '0'   },
        { label: 'BBB to BB+', pct: '38%', color: '#f59e0b', dash: '38 100', offset: '-32' },
        { label: 'Below Inv.', pct: '30%', color: '#dc2626', dash: '30 100', offset: '-70' },
      ],
      debtBars: [{ h:45 },{ h:80 },{ h:90, v:40 },{ h:65 },{ h:95 }],
      complianceTable: [
        { item: 'Environmental Certification Renewal', last: 'Oct 12, 2023', resp: 'GreenOps LLC',    status: 'Failed',         color: '#ef4444' },
        { item: 'Lender Covenant Compliance',          last: 'Nov 01, 2023', resp: 'Treasury Dept',   status: 'Breach',         color: '#ef4444' },
        { item: 'General Liability Insurance Renewal', last: 'Oct 28, 2023', resp: 'Risk Management', status: 'Expired',        color: '#dc2626' },
        { item: 'Building Safety Audit',               last: 'Nov 15, 2023', resp: 'Facilities Mgr',  status: 'Pending Review', color: '#f59e0b' },
      ],
    },
  },

  accel: {
    label: 'Accelerated',
    description: 'Optimistic scenario: strong leasing, acquisitions & rate compression.',
    kpis: [
      { title: 'FFO Yield',      value: '11.2%', trend: '+2.8%', status: 'up', label: 'Outperform',    color: '#10b981' },
      { title: 'Occupancy',      value: '97.4%', trend: '+3.2%', status: 'up', label: 'Excellent',     color: '#10b981' },
      { title: 'LTV Ratio',      value: '29.3%', trend: '-9.2%', status: 'up', label: 'Best-in-Class', color: '#10b981' },
      { title: 'Dist. Coverage', value: '1.6x',  trend: '+0.4x', status: 'up', label: 'Strong',        color: '#10b981' },
      { title: 'Cap Rate',       value: '9.3%',  trend: '+2.2%', status: 'up', label: 'Expanding',     color: '#10b981' },
    ],
    chartBars: [60, 72, 68, 88, 82, 95],
    rails: [
      { value: '97%', label: 'Distribution Limit', sub: 'Min 95% net income', color: '#10b981' },
      { value: '24%', label: 'Leverage Ceiling',   sub: 'Well below 50% cap', color: '#10b981' },
    ],
    esg: {
      environmental: { score: 'A+',       sub: 'Carbon Footprint Index', trend: '+8.6% YoY', trendColor: '#10b981' },
      social:        { score: '96/100',   sub: 'Community Impact Score', trend: '↑ Target +', trendColor: '#10b981' },
      governance:    { score: 'Platinum', sub: 'Compliance Tier' },
    },
    heatmap: [
      '#059669','#34d399','#10b981','#059669','#34d399','#059669','#10b981','#059669',
      '#34d399','#059669','#10b981','#059669','#059669','#34d399','#10b981','#059669',
      '#059669','#10b981','#34d399','#059669','#059669','#10b981','#059669','#34d399',
    ],
    alerts: [
      { level: 'Growth Signal', color: '#10b981', body: 'Net absorption hit 12-quarter high. Two new anchor tenants signed — adds ₹420M ARR.',  time: '5m ago'  },
      { level: 'Acquisition',   color: '#3b82f6', body: 'AI engine recommends acquiring 3 Grade-A assets in GIFT City. Expected yield: 11.4%.', time: '20m ago' },
      { level: 'System Info',   color: '#3b82f6', body: 'Accelerated model converged in 1.4s. All 48 assets scored above threshold.',           time: '1h ago'  },
    ],
    financial: {
      ebitdaMargin:     { value: '58.1%', trend: '+15.6%', trendUp: true },
      interestCoverage: { value: '6.2x',  trend: '+2.4x',  trendUp: true },
      ltv:              { value: '31.4%', trend: '-12.8%', trendUp: true },
      revenueBars:      [88, 92, 95, 98, 96, 99, 100],
      expenseBars:      [30, 31, 30, 32, 29, 30, 28],
      noiTable: [
        { name: 'Paradox Tower',      rev: '$6,100,000', exp: '$1,600,000', noi: '$4,500,000', margin: '73.8%', trend: 95, icon: 'apartment'  },
        { name: 'Industrial Hub A',   rev: '$3,400,000', exp: '$820,000',   noi: '$2,580,000', margin: '75.9%', trend: 88, icon: 'factory'    },
        { name: 'Retail Center West', rev: '$2,900,000', exp: '$780,000',   noi: '$2,120,000', margin: '73.1%', trend: 82, icon: 'storefront' },
        { name: 'Skyline Lofts',      rev: '$5,200,000', exp: '$1,100,000', noi: '$4,100,000', margin: '78.8%', trend: 93, icon: 'home_work'  },
      ],
    },
    portfolio: {
      aum:       { value: '$6.87B', trend: '62.0%', trendUp: true },
      occupancy: { value: '97.4%',  trend: '3.2%',  trendUp: true },
      sqft:      { value: '16.2M',  trend: '29.6%', trendUp: true },
      nla:       { value: '14.5M',  trend: '34.3%', trendUp: true },
      assetMix: [
        { label: 'Industrial', pct: '52%', color: '#10b981',              dash: '130 251', offset: '0'    },
        { label: 'Office',     pct: '30%', color: 'rgba(59,130,246,0.6)',  dash: '75 251',  offset: '-130' },
        { label: 'Retail',     pct: '18%', color: 'rgba(255,255,255,0.2)', dash: '45 251',  offset: '-205' },
      ],
    },
    risk: {
      overallRisk:  { value: 'Low',     trend: '-8.2%',   trendColor: '#10b981', icon: 'trending_down' },
      debtAtRisk:   { value: '$11.2M',  trend: '-73.6%',  trendColor: '#10b981', icon: 'trending_down' },
      compliance:   { value: '99.1%',   trend: 'Optimal', trendColor: '#10b981', icon: 'trending_up'   },
      creditGrade:  '96%',
      creditBands: [
        { label: 'AAA to A-',  pct: '82%', color: '#10b981', dash: '82 100', offset: '0'   },
        { label: 'BBB to BB+', pct: '14%', color: '#3b82f6', dash: '14 100', offset: '-82' },
        { label: 'Below Inv.', pct: '4%',  color: '#64748b', dash: '4 100',  offset: '-96' },
      ],
      debtBars: [{ h:10 },{ h:22 },{ h:35, v:5 },{ h:15 },{ h:42 }],
      complianceTable: [
        { item: 'Environmental Certification Renewal', last: 'Mar 01, 2026', resp: 'GreenOps LLC',    status: 'Pass',    color: '#10b981' },
        { item: 'Lender Covenant Compliance',          last: 'Mar 10, 2026', resp: 'Treasury Dept',   status: 'Pass',    color: '#10b981' },
        { item: 'General Liability Insurance Renewal', last: 'Mar 05, 2026', resp: 'Risk Management', status: 'Pass',    color: '#10b981' },
        { item: 'Building Safety Audit',               last: 'Mar 15, 2026', resp: 'Facilities Mgr',  status: 'Audited', color: '#3b82f6' },
      ],
    },
  },
};

export default scenarioData;
