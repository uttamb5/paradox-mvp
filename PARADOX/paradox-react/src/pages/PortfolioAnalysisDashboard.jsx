// src/pages/PortfolioAnalysisDashboard.jsx
import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import KPICard from '../components/KPICard';
import GlassCard from '../components/GlassCard';
import { useScenario } from '../context/ScenarioContext';
import scenarioData from '../data/scenarioData';

const fadeIn = keyframes`from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); }`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: ${props => props.theme.colors.textMuted};
  margin-bottom: 1.5rem;
  a { color: inherit; text-decoration: none; &:hover { color: white; } }
  .active { color: white; font-weight: 600; }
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

const SectionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.25rem;
  @media (min-width: 640px)  { grid-template-columns: repeat(2, 1fr); }
  @media (min-width: 1024px) { grid-template-columns: repeat(4, 1fr); }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-bottom: 1.25rem;
  @media (min-width: 1024px) { grid-template-columns: 2fr 1fr; }
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  h4 { font-size: 1rem; font-weight: 700; }
  span.tag { background: rgba(255,255,255,0.05); padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 700; color: ${props => props.theme.colors.textMuted}; text-transform: uppercase; }
`;

const colorMap = { baseline: '#3b82f6', stressed: '#f59e0b', accel: '#10b981' };

/* ── Mexico SVG map ── */
const MEXICO_OUTLINE = `M 95,32 L 298,32 L 326,50 L 348,78 L 362,112
  L 350,146 L 332,170 L 312,196 L 290,202 L 272,192
  C 278,178 300,170 300,156 C 284,152 266,168 250,182
  L 238,196 L 218,204 L 196,204 L 166,194 L 138,184
  L 110,174 L 84,160 L 60,142 L 46,118 L 44,90
  L 54,64 L 70,44 Z`;
const BAJA = `M 72,40 L 58,54 L 44,76 L 36,104 L 28,132 L 22,158 L 20,180`;

/* Asset cities per scenario (size = relative asset count) */
const CITIES = {
  baseline: [
    { x: 168, y: 182, label: 'CDMX',       count: 18, primary: true },
    { x: 278, y: 108, label: 'Monterrey',   count: 12 },
    { x: 122, y: 176, label: 'Guadalajara', count:  8 },
    { x: 162, y: 168, label: 'Querétaro',   count:  6 },
    { x:  52, y:  38, label: 'Tijuana',     count:  5 },
    { x: 262, y: 178, label: 'Mérida',      count:  4 },
  ],
  stressed: [
    { x: 168, y: 182, label: 'CDMX',       count:  9, primary: true },
    { x: 278, y: 108, label: 'Monterrey',   count:  6 },
    { x: 122, y: 176, label: 'Guadalajara', count:  4 },
    { x: 162, y: 168, label: 'Querétaro',   count:  3 },
    { x:  52, y:  38, label: 'Tijuana',     count:  2 },
    { x: 262, y: 178, label: 'Mérida',      count:  1 },
  ],
  accel: [
    { x: 168, y: 182, label: 'CDMX',       count: 28, primary: true },
    { x: 278, y: 108, label: 'Monterrey',   count: 18 },
    { x: 122, y: 176, label: 'Guadalajara', count: 14 },
    { x: 162, y: 168, label: 'Querétaro',   count: 11 },
    { x:  52, y:  38, label: 'Tijuana',     count:  9 },
    { x: 262, y: 178, label: 'Mérida',      count:  8 },
    { x: 306, y: 162, label: 'Cancún',      count:  5 },
    { x: 300, y: 170, label: 'Veracruz',    count:  4 },
  ],
};

const MexicoMap = ({ accent, scenario, animKey }) => {
  const cities = CITIES[scenario] || CITIES.baseline;
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg
        viewBox="0 0 400 240"
        style={{ width: '100%', display: 'block', borderRadius: '10px', background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1526 100%)' }}
      >
        <defs>
          <radialGradient id="mglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.15"/>
            <stop offset="100%" stopColor={accent} stopOpacity="0"/>
          </radialGradient>
          <filter id="pin-glow">
            <feGaussianBlur stdDeviation="2.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <style>{`
            @keyframes pin-pulse {
              0%,100% { r: 7; opacity: 0.6; }
              50%      { r: 12; opacity: 0; }
            }
            .pulse-ring { animation: pin-pulse 2.2s ease-in-out infinite; }
          `}</style>
        </defs>

        {/* Background glow */}
        <ellipse cx="190" cy="140" rx="160" ry="80" fill="url(#mglow)" />

        {/* Grid lines */}
        {[40,80,120,160,200,240,280,320,360].map(x => (
          <line key={`vg-${x}`} x1={x} y1="0" x2={x} y2="240" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
        ))}
        {[40,80,120,160,200].map(y => (
          <line key={`hg-${y}`} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
        ))}

        {/* Mexico mainland outline */}
        <path d={MEXICO_OUTLINE}
          fill={`${accent}0A`}
          stroke={`${accent}60`}
          strokeWidth="1.5"
          strokeLinejoin="round"
          style={{ transition: 'fill 0.5s, stroke 0.5s' }}
        />
        {/* Gulf of California coastline (east side of Baja) */}
        <path d="M 72,40 L 62,60 L 52,86 L 48,112 L 46,134 L 50,155"
          fill="none" stroke={`${accent}40`} strokeWidth="1" strokeDasharray="3 3"/>
        {/* Baja California peninsula */}
        <path d={BAJA}
          fill="none"
          stroke={`${accent}60`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Connection lines between cities */}
        {cities.slice(1).map((city, i) => (
          <line key={`line-${i}`}
            x1={cities[0].x} y1={cities[0].y}
            x2={city.x} y2={city.y}
            stroke={accent} strokeWidth="0.5" strokeOpacity="0.2"
            strokeDasharray="4 4"
          />
        ))}

        {/* Asset pins */}
        {cities.map((city, i) => {
          const r = city.primary ? 6 : Math.max(3, Math.min(5, city.count / 4));
          return (
            <g key={`${animKey}-city-${i}`} style={{ transition: 'all 0.5s' }}>
              {/* Pulse ring on primary city */}
              {city.primary && (
                <circle cx={city.x} cy={city.y} r="7" fill="none"
                  stroke={accent} strokeWidth="1.5" strokeOpacity="0.6"
                  className="pulse-ring"
                />
              )}
              {/* Glow halo */}
              <circle cx={city.x} cy={city.y} r={r + 5}
                fill={accent} fillOpacity="0.12" />
              {/* Main dot */}
              <circle cx={city.x} cy={city.y} r={r}
                fill={accent} filter="url(#pin-glow)"
                style={{ transition: 'fill 0.5s' }}
              />
              {/* Inner bright dot */}
              <circle cx={city.x} cy={city.y} r={r * 0.45}
                fill="white" fillOpacity="0.9" />
              {/* Label */}
              <text
                x={city.x + (city.x > 200 ? -8 : 8)}
                y={city.y - r - 4}
                textAnchor={city.x > 200 ? 'end' : 'start'}
                fill="white" fillOpacity="0.85"
                fontSize="7" fontWeight="700"
                fontFamily="Inter, sans-serif"
              >
                {city.label}
              </text>
              {/* Count badge */}
              <text
                x={city.x + (city.x > 200 ? -8 : 8)}
                y={city.y - r + 5}
                textAnchor={city.x > 200 ? 'end' : 'start'}
                fill={accent} fillOpacity="0.8"
                fontSize="6" fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                {city.count} assets
              </text>
            </g>
          );
        })}

        {/* Compass */}
        <g transform="translate(375, 20)">
          <text x="0" y="0" fill="rgba(255,255,255,0.3)" fontSize="8" fontWeight="800" textAnchor="middle">N</text>
          <line x1="0" y1="3" x2="0" y2="10" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
        </g>

        {/* Scale bar */}
        <g transform="translate(16, 225)">
          <line x1="0" y1="0" x2="40" y2="0" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
          <line x1="0" y1="-3" x2="0" y2="3" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
          <line x1="40" y1="-3" x2="40" y2="3" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
          <text x="20" y="-5" fill="rgba(255,255,255,0.3)" fontSize="5.5" textAnchor="middle" fontFamily="Inter, sans-serif">~500 km</text>
        </g>

        {/* "MEXICO" watermark */}
        <text x="190" y="150" textAnchor="middle"
          fill="rgba(255,255,255,0.04)" fontSize="38" fontWeight="900"
          fontFamily="Inter, sans-serif" letterSpacing="8">
          MEXICO
        </text>
      </svg>
    </div>
  );
};



const PortfolioAnalysisDashboard = () => {
  const { scenario, hasRun } = useScenario();
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (hasRun) setAnimKey(k => k + 1);
  }, [hasRun, scenario]);

  const active = hasRun ? scenario : 'baseline';
  const d = scenarioData[active].portfolio;
  const accent = colorMap[active];

  return (
    <>
      <PageHeader>
        <a href="#">Launchpad</a>
        <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>chevron_right</span>
        <span className="active">Portfolio Analysis</span>
        <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>chevron_right</span>
        <a href="#">Geographic Concentration</a>
      </PageHeader>

      {hasRun && (
        <ScenarioBanner bg={accent} key={`banner-${animKey}`}>
          <span className="dot" />
          <span className="label">{scenarioData[active].label} Scenario Active</span>
          <span className="desc">— {scenarioData[active].description}</span>
        </ScenarioBanner>
      )}

      <SectionGrid key={`kpi-${animKey}`}>
        <KPICard title="Total AUM"        value={d.aum.value}       trend={d.aum.trend}       status={d.aum.trendUp       ? 'up' : 'down'} />
        <KPICard title="Avg Occupancy"    value={d.occupancy.value}  trend={d.occupancy.trend}  status={d.occupancy.trendUp  ? 'up' : 'down'} />
        <KPICard title="Total Sq Ft"      value={d.sqft.value}      trend={d.sqft.trend}      status={d.sqft.trendUp      ? 'up' : 'down'} />
        <KPICard title="Net Leasable Area" value={d.nla.value}      trend={d.nla.trend}       status={d.nla.trendUp       ? 'up' : 'down'} />
      </SectionGrid>

      <ContentGrid>
        <GlassCard>
          <ChartHeader>
            <h4>Geographic Distribution</h4>
            <span className="tag">{scenarioData[active].label}</span>
          </ChartHeader>
          <MexicoMap accent={accent} scenario={active} animKey={animKey} />
        </GlassCard>


        <GlassCard key={`pie-${animKey}`}>
          <ChartHeader>
            <h4>Asset Type Breakdown</h4>
          </ChartHeader>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <svg width="180" height="180" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
              {d.assetMix.map((seg, i) => (
                <circle key={i} cx="50" cy="50" r="40" fill="none"
                  stroke={seg.color} strokeWidth="12"
                  strokeDasharray={seg.dash} strokeDashoffset={seg.offset}
                  style={{ transition: 'stroke-dasharray 0.6s ease, stroke 0.4s ease' }}
                />
              ))}
              <text x="50" y="45" textAnchor="middle" fill="white" fontSize="12" fontWeight="900">3</text>
              <text x="50" y="55" textAnchor="middle" fill="#94a3b8" fontSize="4" fontWeight="800">CATEGORIES</text>
            </svg>
            <div style={{ width: '100%', marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {d.assetMix.map((seg, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: 12, height: 12, background: seg.color, borderRadius: 2 }} />
                    <span style={{ color: '#94a3b8' }}>{seg.label}</span>
                  </div>
                  <span style={{ fontWeight: 700 }}>{seg.pct}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </ContentGrid>
    </>
  );
};

export default PortfolioAnalysisDashboard;
