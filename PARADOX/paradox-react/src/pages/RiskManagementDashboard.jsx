// src/pages/RiskManagementDashboard.jsx
import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import GlassCard from '../components/GlassCard';
import { StyledTable, TableContainer, THead, TRow, TH, TD } from '../components/Table';
import { useScenario } from '../context/ScenarioContext';
import scenarioData from '../data/scenarioData';

const fadeIn = keyframes`from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); }`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  h1 { font-size: 1.5rem; font-weight: 700; }
  p  { font-size: 0.875rem; color: ${props => props.theme.colors.textMuted}; margin-top: 0.5rem; }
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

const KPIBox = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.5rem;
`;

const KPICardStyled = styled(GlassCard)`
  padding: 1.25rem;
  animation: ${props => props.animate ? fadeIn : 'none'} 0.5s ease;
  .label   { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; color: #94a3b8; margin-bottom: 8px; }
  .content { display: flex; justify-content: space-between; align-items: flex-end; }
  .val     { font-size: 1.5rem; font-weight: 900; }
  .trend   { font-size: 11px; font-weight: 700; display: flex; align-items: center; gap: 2px; }
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin-bottom: 1.25rem;
`;

const HeatmapGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px;
`;

const HeatmapCell = styled.div`
  aspect-ratio: 1;
  background: ${props => props.color};
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 1.25rem;
  margin-bottom: 1.25rem;
`;

const DonutContainer = styled.div`
  position: relative;
  width: 160px;
  height: 160px;
  margin: 0 auto;
  .center {
    position: absolute; inset: 0;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    .val   { font-size: 1.5rem; font-weight: 900; }
    .label { font-size: 10px; color: #64748b; text-transform: uppercase; }
  }
`;

const LegendItem = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  margin-bottom: 0.5rem;
  .dot  { width: 8px; height: 8px; border-radius: 50%; background: ${props => props.color}; }
  .name { color: #94a3b8; }
  .perc { font-weight: 700; }
`;

const colorMap = { baseline: '#3b82f6', stressed: '#f59e0b', accel: '#10b981' };

/* Risk heatmap colours per scenario */
const riskHeatmap = (scenario) => {
  if (scenario === 'stressed') return Array.from({ length: 25 }).map((_, i) => {
    if (i === 4 || i === 9) return '#b91c1c';
    if (i < 5 || i === 14) return 'rgba(153,27,27,0.7)';
    if (i > 15) return 'rgba(120,53,15,0.5)';
    return 'rgba(255,255,255,0.05)';
  });
  if (scenario === 'accel') return Array.from({ length: 25 }).map((_, i) => {
    if (i > 20) return 'rgba(6,78,59,0.6)';
    if (i < 5)  return 'rgba(6,78,59,0.1)';
    return 'rgba(6,78,59,0.3)';
  });
  // baseline
  return Array.from({ length: 25 }).map((_, i) => {
    if (i === 4) return '#b91c1c';
    if (i < 5)  return 'rgba(120,53,15,0.4)';
    if (i === 9) return 'rgba(153,27,27,0.8)';
    if (i > 20) return 'rgba(6,78,59,0.1)';
    return 'rgba(255,255,255,0.05)';
  });
};

const RiskManagementDashboard = () => {
  const { scenario, hasRun } = useScenario();
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (hasRun) setAnimKey(k => k + 1);
  }, [hasRun, scenario]);

  const active = hasRun ? scenario : 'baseline';
  const d = scenarioData[active].risk;
  const accent = colorMap[active];
  const hm = riskHeatmap(active);

  return (
    <>
      <PageHeader>
        <div>
          <h1>Risk Management Dashboard</h1>
          <p>Portfolio risk exposure, debt maturity profile, tenant credit ratings & compliance checklist.</p>
        </div>
        <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #252a3a', borderRadius: '8px', padding: '0.65rem 1rem', color: 'white', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>download</span> Risk Report
        </button>
      </PageHeader>

      {hasRun && (
        <ScenarioBanner bg={accent} key={`banner-${animKey}`}>
          <span className="dot" />
          <span className="label">{scenarioData[active].label} Scenario Active</span>
          <span className="desc">— {scenarioData[active].description}</span>
        </ScenarioBanner>
      )}

      {/* KPI Row */}
      <KPIBox>
        <KPICardStyled key={`or-${animKey}`} animate={hasRun}>
          <div className="label">Overall Risk Score</div>
          <div className="content">
            <div className="val">{d.overallRisk.value}</div>
            <div className="trend" style={{ color: d.overallRisk.trendColor }}>
              <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>{d.overallRisk.icon}</span>
              {d.overallRisk.trend}
            </div>
          </div>
        </KPICardStyled>
        <KPICardStyled key={`dar-${animKey}`} animate={hasRun}>
          <div className="label">Total Debt at Risk</div>
          <div className="content">
            <div className="val">{d.debtAtRisk.value}</div>
            <div className="trend" style={{ color: d.debtAtRisk.trendColor }}>
              <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>{d.debtAtRisk.icon}</span>
              {d.debtAtRisk.trend}
            </div>
          </div>
        </KPICardStyled>
        <KPICardStyled key={`comp-${animKey}`} animate={hasRun}>
          <div className="label">Portfolio Compliance</div>
          <div className="content">
            <div className="val">{d.compliance.value}</div>
            <div className="trend" style={{ color: d.compliance.trendColor }}>
              <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>{d.compliance.icon}</span>
              {d.compliance.trend}
            </div>
          </div>
        </KPICardStyled>
      </KPIBox>

      {/* Risk Heatmap + Debt Maturity */}
      <FeatureGrid>
        <GlassCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700 }}>Risk Heatmap: Probability vs Impact</h4>
            <span className="material-symbols-outlined" style={{ color: '#64748b', cursor: 'pointer' }}>info</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ writingMode: 'vertical-lr', textTransform: 'uppercase', fontSize: '9px', fontWeight: 800, color: '#64748b', textAlign: 'center', transform: 'rotate(180deg)' }}>Probability</div>
            <div style={{ flex: 1 }}>
              <HeatmapGrid key={`hm-${animKey}`}>
                {hm.map((color, i) => (
                  <HeatmapCell key={i} color={color}>
                    {i === 4 && active !== 'accel' && <div style={{ width: 10, height: 10, background: 'white', borderRadius: '50%', boxShadow: '0 0 10px white' }} />}
                  </HeatmapCell>
                ))}
              </HeatmapGrid>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '8px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                <span>Insignificant</span><span>Minor</span><span>Moderate</span><span>Major</span><span>Catastrophic</span>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700 }}>Debt Maturity Profile</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#94a3b8' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: accent, transition: 'background 0.4s' }} /> Fixed</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#94a3b8' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#475569' }} /> Variable</div>
            </div>
          </div>
          <div style={{ height: '180px', display: 'flex', alignItems: 'flex-end', gap: '1.25rem', borderBottom: '1px solid #252a3a', paddingBottom: '1rem' }} key={`debt-${animKey}`}>
            {d.debtBars.map((x, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column-reverse', gap: 2 }}>
                <div style={{ height: `${x.h}%`, background: accent, borderRadius: '2px', transition: 'height 0.6s ease, background 0.4s ease' }} />
                {x.v && <div style={{ height: `${x.v}%`, background: '#475569', borderRadius: '2px', transition: 'height 0.6s ease' }} />}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '10px', fontWeight: 700, color: '#64748b' }}>
            <span>2024</span><span>2025</span><span>2026</span><span>2027</span><span>2028+</span>
          </div>
        </GlassCard>
      </FeatureGrid>

      {/* Tenant Credit + Compliance */}
      <MainGrid>
        <GlassCard style={{ display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '2rem' }}>Tenant Credit Rating</h4>
          <div style={{ flex: 1 }}>
            <DonutContainer key={`donut-${animKey}`}>
              <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                <circle cx="18" cy="18" r="16" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                {d.creditBands.map((band, i) => (
                  <circle key={i} cx="18" cy="18" r="16" fill="transparent"
                    stroke={band.color} strokeWidth="3"
                    strokeDasharray={band.dash} strokeDashoffset={band.offset}
                    style={{ transition: 'stroke-dasharray 0.6s ease, stroke 0.4s ease' }}
                  />
                ))}
              </svg>
              <div className="center">
                <div className="val">{d.creditGrade}</div>
                <div className="label">Inv. Grade</div>
              </div>
            </DonutContainer>
            <div style={{ marginTop: '2rem' }}>
              {d.creditBands.map((band, i) => (
                <LegendItem key={i} color={band.color}>
                  <div className="left" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div className="dot" />
                    <span className="name">{band.label}</span>
                  </div>
                  <span className="perc">{band.pct}</span>
                </LegendItem>
              ))}
            </div>
          </div>
        </GlassCard>

        <TableContainer key={`tbl-${animKey}`}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700 }}>Compliance Checklist Status</h4>
            <button style={{ background: `${accent}20`, border: 'none', borderRadius: '6px', padding: '4px 12px', color: accent, fontSize: '11px', fontWeight: 700, transition: 'background 0.4s, color 0.4s' }}>RUN AUDIT</button>
          </div>
          <StyledTable>
            <THead>
              <TRow>
                <TH>Compliance Item</TH><TH>Last Reviewed</TH>
                <TH>Responsible Party</TH><TH>Status</TH>
              </TRow>
            </THead>
            <tbody>
              {d.complianceTable.map((row, i) => (
                <TRow key={i}>
                  <TD style={{ fontWeight: 600 }}>{row.item}</TD>
                  <TD style={{ color: '#64748b' }}>{row.last}</TD>
                  <TD style={{ color: '#94a3b8' }}>{row.resp}</TD>
                  <TD>
                    <span style={{ fontSize: '10px', fontWeight: 700, background: `${row.color}15`, color: row.color, padding: '3px 10px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content' }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: row.color }} />
                      {row.status}
                    </span>
                  </TD>
                </TRow>
              ))}
            </tbody>
          </StyledTable>
        </TableContainer>
      </MainGrid>
    </>
  );
};

export default RiskManagementDashboard;
