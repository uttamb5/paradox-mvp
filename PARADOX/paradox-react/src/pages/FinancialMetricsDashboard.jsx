// src/pages/FinancialMetricsDashboard.jsx
import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import GlassCard from '../components/GlassCard';
import { StyledTable, TableContainer, THead, TRow, TH, TD } from '../components/Table';
import { useScenario } from '../context/ScenarioContext';
import scenarioData from '../data/scenarioData';

const fadeIn = keyframes`from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); }`;

const PageHeader = styled.div`
  margin-bottom: 2rem;
  h1 { font-size: 1.5rem; font-weight: 700; }
  p { font-size: 0.875rem; color: ${props => props.theme.colors.textMuted}; margin-top: 0.5rem; }
`;

const ScenarioBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 1rem;
  margin-bottom: 1.5rem;
  border-radius: 10px;
  background: ${props => props.bg}18;
  border: 1px solid ${props => props.bg}40;
  animation: ${fadeIn} 0.4s ease;
  .dot   { width: 8px; height: 8px; border-radius: 50%; background: ${props => props.bg}; }
  .label { font-size: 0.75rem; font-weight: 800; color: ${props => props.bg}; text-transform: uppercase; letter-spacing: 0.06em; }
  .desc  { font-size: 0.75rem; color: #94a3b8; }
`;

const KPIGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
  margin-bottom: 1.25rem;
`;

const KPIBox = styled(GlassCard)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  animation: ${props => props.animate ? fadeIn : 'none'} 0.5s ease;
  .icon-row { display: flex; justify-content: space-between; align-items: flex-start; }
  .icon     { padding: 0.5rem; border-radius: 8px; }
  .trend    { font-size: 0.75rem; font-weight: 700; display: flex; align-items: center; gap: 4px; }
  .label    { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; color: ${props => props.theme.colors.textMuted}; }
  .value    { font-size: 1.875rem; font-weight: 700; color: white; }
`;

const BarChartContainer = styled(GlassCard)`
  margin-bottom: 1.5rem;
  .chart-area { height: 200px; display: flex; align-items: flex-end; gap: 1rem; padding: 2rem 1rem 1rem; }
`;

const BarGroup = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  height: 100%;
  .bars  { width: 100%; display: flex; align-items: flex-end; gap: 4px; height: 100%; }
  .label { font-size: 0.65rem; font-weight: 700; color: ${props => props.theme.colors.textMuted}; text-transform: uppercase; }
`;

const Bar = styled.div`
  flex: 1;
  background: ${props => props.color || props.theme.colors.accent};
  border-radius: 4px 4px 0 0;
  height: ${props => props.height}%;
  transition: height 0.6s ease, background 0.4s ease;
`;

const colorMap = { baseline: '#3b82f6', stressed: '#f59e0b', accel: '#10b981' };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

const FinancialMetricsDashboard = () => {
  const { scenario, hasRun } = useScenario();
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (hasRun) setAnimKey(k => k + 1);
  }, [hasRun, scenario]);

  const active = hasRun ? scenario : 'baseline';
  const d = scenarioData[active].financial;
  const accent = colorMap[active];

  return (
    <>
      <PageHeader>
        <h1>Financial Metrics Dashboard</h1>
        <p>EBITDA margin, interest coverage, revenue vs. expenses & asset-level NOI breakdown.</p>
      </PageHeader>

      {hasRun && (
        <ScenarioBanner bg={accent} key={`banner-${animKey}`}>
          <span className="dot" />
          <span className="label">{scenarioData[active].label} Scenario Active</span>
          <span className="desc">— {scenarioData[active].description}</span>
        </ScenarioBanner>
      )}

      <KPIGrid>
        <KPIBox key={`em-${animKey}`} animate={hasRun}>
          <div className="icon-row">
            <span className="icon material-symbols-outlined" style={{ background: `${accent}1A`, color: accent }}>pie_chart_outline</span>
            <span className="trend" style={{ color: d.ebitdaMargin.trendUp ? '#34d399' : '#f87171' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>{d.ebitdaMargin.trendUp ? 'trending_up' : 'trending_down'}</span>
              {d.ebitdaMargin.trend}
            </span>
          </div>
          <div>
            <p className="label">EBITDA Margin</p>
            <p className="value">{d.ebitdaMargin.value}</p>
          </div>
        </KPIBox>

        <KPIBox key={`ic-${animKey}`} animate={hasRun}>
          <div className="icon-row">
            <span className="icon material-symbols-outlined" style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>payments</span>
            <span className="trend" style={{ color: d.interestCoverage.trendUp ? '#34d399' : '#f87171' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>{d.interestCoverage.trendUp ? 'trending_up' : 'trending_down'}</span>
              {d.interestCoverage.trend}
            </span>
          </div>
          <div>
            <p className="label">Interest Coverage Ratio</p>
            <p className="value">{d.interestCoverage.value}</p>
          </div>
        </KPIBox>

        <KPIBox key={`ltv-${animKey}`} animate={hasRun}>
          <div className="icon-row">
            <span className="icon material-symbols-outlined" style={{ background: 'rgba(168,85,247,0.1)', color: '#a855f7' }}>account_balance</span>
            <span className="trend" style={{ color: d.ltv.trendUp ? '#34d399' : '#f87171' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>{d.ltv.trendUp ? 'trending_up' : 'trending_down'}</span>
              {d.ltv.trend}
            </span>
          </div>
          <div>
            <p className="label">LTV (Loan to Value)</p>
            <p className="value">{d.ltv.value}</p>
          </div>
        </KPIBox>
      </KPIGrid>

      <BarChartContainer key={`chart-${animKey}`}>
        <div style={{ padding: '0 1rem', display: 'flex', justifyContent: 'space-between' }}>
          <p style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8' }}>Revenue vs. Expenses</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#94a3b8' }}>
              <div style={{ width: 8, height: 8, background: accent, borderRadius: '50%', transition: 'background 0.4s' }} /> Revenue
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#94a3b8' }}>
              <div style={{ width: 8, height: 8, background: 'rgba(255,255,255,0.15)', borderRadius: '50%' }} /> Expenses
            </div>
          </div>
        </div>
        <div className="chart-area">
          {MONTHS.map((m, i) => (
            <BarGroup key={m}>
              <div className="bars">
                <Bar height={d.revenueBars[i]} color={accent} />
                <Bar height={d.expenseBars[i]} color="rgba(255,255,255,0.15)" />
              </div>
              <span className="label">{m}</span>
            </BarGroup>
          ))}
        </div>
      </BarChartContainer>

      <TableContainer key={`tbl-${animKey}`}>
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8' }}>Asset-level NOI Breakdown</p>
          <button style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
            Export CSV <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>download</span>
          </button>
        </div>
        <StyledTable>
          <THead>
            <TRow>
              <TH>Asset Name</TH><TH>Gross Revenue</TH><TH>Op. Expenses</TH>
              <TH>NOI</TH><TH>Margin</TH><TH>Trend</TH>
            </TRow>
          </THead>
          <tbody>
            {d.noiTable.map(row => (
              <TRow key={row.name}>
                <TD>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: 32, height: 32, borderRadius: 4, background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '1.25rem', color: '#94a3b8' }}>{row.icon}</span>
                    </div>
                    <span style={{ fontWeight: 700 }}>{row.name}</span>
                  </div>
                </TD>
                <TD style={{ color: '#cbd5e1' }}>{row.rev}</TD>
                <TD style={{ color: '#cbd5e1' }}>{row.exp}</TD>
                <TD style={{ color: active === 'stressed' ? '#f87171' : '#34d399', fontWeight: 700 }}>{row.noi}</TD>
                <TD style={{ color: '#cbd5e1' }}>{row.margin}</TD>
                <TD>
                  <div style={{ width: 64, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 10, overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: accent, width: `${row.trend}%`, transition: 'width 0.6s ease, background 0.4s ease' }} />
                  </div>
                </TD>
              </TRow>
            ))}
          </tbody>
        </StyledTable>
        <div style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#64748b' }}>
          <span>Showing 4 of 28 assets</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ padding: '4px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #252a3a', borderRadius: 4, color: 'white', fontWeight: 700 }}>Previous</button>
            <button style={{ padding: '4px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #252a3a', borderRadius: 4, color: 'white', fontWeight: 700 }}>Next</button>
          </div>
        </div>
      </TableContainer>
    </>
  );
};

export default FinancialMetricsDashboard;
