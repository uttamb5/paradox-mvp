// src/pages/Overview.jsx
import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import GlassCard from '../components/GlassCard';
import KPICard from '../components/KPICard';
import { useScenario } from '../context/ScenarioContext';
import scenarioData from '../data/scenarioData';

/* ─── Animations ─── */
const fadeIn = keyframes`from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); }`;

/* ─── Layout ─── */
const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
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

  .dot { width: 8px; height: 8px; border-radius: 50%; background: ${props => props.bg}; }
  .label { font-size: 0.75rem; font-weight: 800; color: ${props => props.bg}; text-transform: uppercase; letter-spacing: 0.06em; }
  .desc { font-size: 0.75rem; color: #94a3b8; }
`;

const KPIBox = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
  animation: ${props => props.animate ? fadeIn : 'none'} 0.5s ease;
`;

const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.25rem;
  margin-bottom: 1.25rem;
`;

const RailItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 12px;
  margin-bottom: 0.75rem;
  transition: border-color 0.4s;

  .circle {
    position: relative;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 800;
  }
`;

const ESGGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.25rem;
`;

const ESGItem = styled(GlassCard)`
  animation: ${props => props.animate ? fadeIn : 'none'} 0.5s ease;
  .head { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; font-size: 0.75rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; }
  .content { display: flex; justify-content: space-between; align-items: flex-end; }
  .val { font-size: 1.5rem; font-weight: 900; }
  .sub { font-size: 11px; color: #64748b; }
  .trend { font-size: 11px; font-weight: 700; padding: 2px 6px; border-radius: 4px; }
`;

const HeatmapGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 8px;
`;

const HeatmapCell = styled.div`
  aspect-ratio: 1;
  background: ${props => props.color};
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  font-weight: 800;
  color: rgba(255,255,255,0.5);
  transition: background 0.6s ease;
`;

const AlertItem = styled.div`
  padding: 0.75rem;
  border-left: 3px solid ${props => props.color};
  background: ${props => props.color}05;
  border-radius: 4px;
  margin-bottom: 0.75rem;
  animation: ${fadeIn} 0.4s ease;
  .head { font-size: 10px; font-weight: 800; color: ${props => props.color}; text-transform: uppercase; margin-bottom: 2px; }
  .body { font-size: 11px; color: #94a3b8; line-height: 1.4; }
  .footer { font-size: 9px; color: #64748b; margin-top: 4px; }
`;

/* ─── Component ─── */
const colorMap = { baseline: '#3b82f6', stressed: '#f59e0b', accel: '#10b981' };

const Overview = () => {
  const { scenario, hasRun } = useScenario();
  const [animKey, setAnimKey] = useState(0);

  // Trigger re-animation when hasRun flips to true
  useEffect(() => {
    if (hasRun) setAnimKey(k => k + 1);
  }, [hasRun, scenario]);

  // Before Run is clicked, always show Baseline defaults
  const activeScenario = hasRun ? scenario : 'baseline';
  const data = scenarioData[activeScenario];
  const accentColor = colorMap[activeScenario];

  const labels = ['Q1 23', 'Q2 23', 'Q3 23', 'Q4 23', 'Q1 24 (P)', 'Q2 24 (P)'];

  return (
    <>
      <PageHeader>
        <div>
          <h1>Main Dashboard Overview</h1>
          <p>Real-time portfolio KPIs, regulatory rails, ESG snapshot & asset heatmap.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #252a3a', borderRadius: '8px', padding: '0.65rem 1rem', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>tune</span> Filters
          </button>
          <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #252a3a', borderRadius: '8px', padding: '0.65rem 1rem', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>share</span> Share
          </button>
        </div>
      </PageHeader>

      {/* Scenario banner — shown only after Run PARADOX */}
      {hasRun && (
        <ScenarioBanner bg={accentColor} key={`banner-${animKey}`}>
          <span className="dot" />
          <span className="label">{data.label} Scenario Active</span>
          <span className="desc">— {data.description}</span>
        </ScenarioBanner>
      )}

      {/* KPI Row */}
      <KPIBox key={`kpi-${animKey}`} animate={hasRun}>
        {data.kpis.map((kpi, i) => (
          <KPICard key={i} title={kpi.title} value={kpi.value} trend={kpi.trend} status={kpi.status} label={kpi.label} color={kpi.color} />
        ))}
      </KPIBox>

      {/* Portfolio chart + Regulatory Rails */}
      <ChartGrid>
        <GlassCard key={`chart-${animKey}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Portfolio Value & Distribution Timeline</h3>
              <p style={{ fontSize: '11px', color: '#64748b' }}>Quarterly performance and projected distribution — {data.label}</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#94a3b8' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: accentColor }} /> Value</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#94a3b8' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#64748b' }} /> Distribution</div>
            </div>
          </div>
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '1px solid #252a3a', paddingBottom: '1rem' }}>
            {data.chartBars.map((h, i) => (
              <div key={i} style={{ flex: 1, margin: '0 8px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', position: 'relative', height: `${h}%`, transition: 'height 0.6s ease' }}>
                <div style={{ position: 'absolute', bottom: 0, width: '100%', height: '100%', background: i === 3 ? accentColor : `${accentColor}4D`, borderRadius: '8px', transition: 'background 0.6s ease' }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '9px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
            {labels.map(l => <span key={l}>{l}</span>)}
          </div>
        </GlassCard>

        {/* Regulatory Rails */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Regulatory Hard Rails</h3>
          {data.rails.map((rail, i) => (
            <RailItem key={`${animKey}-r${i}`}>
              <div className="circle" style={{ border: `2px solid ${rail.color}`, color: rail.color }}>{rail.value}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '13px', fontWeight: 700 }}>{rail.label}</p>
                <p style={{ fontSize: '11px', color: '#64748b' }}>{rail.sub}</p>
              </div>
            </RailItem>
          ))}
          <RailItem>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: `${accentColor}1A`, color: accentColor, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.5s, color 0.5s' }}>
              <span className="material-symbols-outlined">verified_user</span>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '13px', fontWeight: 700 }}>Governance Compliance</p>
              <p style={{ fontSize: '11px', color: '#64748b' }}>Independent Board Ratio</p>
            </div>
          </RailItem>
        </div>
      </ChartGrid>

      {/* ESG Row */}
      <ESGGrid>
        {/* Environmental */}
        <ESGItem key={`esg-e-${animKey}`} animate={hasRun}>
          <div className="head"><span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#10b981' }}>eco</span> Environmental</div>
          <div className="content">
            <div>
              <p className="val">{data.esg.environmental.score}</p>
              <p className="sub">{data.esg.environmental.sub}</p>
            </div>
            <span className="trend" style={{ background: `${data.esg.environmental.trendColor || '#94a3b8'}1A`, color: data.esg.environmental.trendColor || '#94a3b8' }}>
              {data.esg.environmental.trend}
            </span>
          </div>
        </ESGItem>

        {/* Social */}
        <ESGItem key={`esg-s-${animKey}`} animate={hasRun}>
          <div className="head"><span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#3b82f6' }}>diversity_3</span> Social</div>
          <div className="content">
            <div>
              <p className="val">{data.esg.social.score}</p>
              <p className="sub">{data.esg.social.sub}</p>
            </div>
            <span className="trend" style={{ background: data.esg.social.trendColor ? `${data.esg.social.trendColor}1A` : 'rgba(255,255,255,0.05)', color: data.esg.social.trendColor || '#94a3b8' }}>
              {data.esg.social.trend}
            </span>
          </div>
        </ESGItem>

        {/* Governance */}
        <ESGItem key={`esg-g-${animKey}`} animate={hasRun}>
          <div className="head"><span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#3b82f6' }}>gavel</span> Governance</div>
          <div className="content">
            <div>
              <p className="val">{data.esg.governance.score}</p>
              <p className="sub">{data.esg.governance.sub}</p>
            </div>
            <span className="material-symbols-outlined" style={{ color: accentColor, opacity: 0.5, transition: 'color 0.5s' }}>military_tech</span>
          </div>
        </ESGItem>
      </ESGGrid>

      {/* Heatmap + Alerts */}
      <ChartGrid>
        <GlassCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Asset Performance Heatmap</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '9px', fontWeight: 800, color: '#64748b' }}>LOW</span>
              <div style={{ width: 100, height: 6, borderRadius: 3, background: 'linear-gradient(to right, #ef4444, #f59e0b, #10b981, #059669)' }} />
              <span style={{ fontSize: '9px', fontWeight: 800, color: '#64748b' }}>HIGH</span>
            </div>
          </div>
          <HeatmapGrid>
            {data.heatmap.map((c, i) => (
              <HeatmapCell key={`${animKey}-h${i}`} color={c}>{i === 0 ? 'L-01' : ''}</HeatmapCell>
            ))}
          </HeatmapGrid>
        </GlassCard>

        {/* Alerts */}
        <GlassCard style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Alerts Feed</h3>
            <button style={{ background: 'transparent', border: 'none', color: '#64748b', fontSize: '10px', fontWeight: 700 }}>CLEAR ALL</button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto' }} key={`alerts-${animKey}`}>
            {data.alerts.map((a, i) => (
              <AlertItem key={i} color={a.color}>
                <div className="head">{a.level}</div>
                <div className="body">{a.body}</div>
                <div className="footer">{a.time}</div>
              </AlertItem>
            ))}
          </div>
        </GlassCard>
      </ChartGrid>
    </>
  );
};

export default Overview;
