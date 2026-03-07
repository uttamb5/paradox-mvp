// src/pages/Overview.jsx
import React from 'react';
import styled from 'styled-components';
import GlassCard from '../components/GlassCard';
import KPICard from '../components/KPICard';

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  h1 { font-size: 1.5rem; font-weight: 700; }
  p { font-size: 0.875rem; color: ${props => props.theme.colors.textMuted}; margin-top: 0.5rem; }
`;

const KPIBox = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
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
  .head { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; font-size: 0.75rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; }
  .content { display: flex; justify-content: space-between; align-items: flex-end; }
  .val { font-size: 1.5rem; font-weight: 900; }
  .sub { font-size: 11px; color: #64748b; }
  .trend { font-size: 11px; font-weight: 700; color: #10b981; background: rgba(16, 185, 129, 0.1); padding: 2px 6px; border-radius: 4px; }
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
`;

const AlertItem = styled.div`
  padding: 0.75rem;
  border-left: 3px solid ${props => props.color};
  background: ${props => props.color}05;
  border-radius: 4px;
  margin-bottom: 0.75rem;
  .head { font-size: 10px; font-weight: 800; color: ${props => props.color}; text-transform: uppercase; margin-bottom: 2px; }
  .body { font-size: 11px; color: #94a3b8; line-height: 1.4; }
  .footer { font-size: 9px; color: #64748b; margin-top: 4px; }
`;

const Overview = () => {
    return (
        <>
            <PageHeader>
                <div>
                    <h1>Main Dashboard Overview</h1>
                    <p>Real-time portfolio KPIs, regulatory rails, ESG snapshot & asset heatmap.</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #252a3a', borderRadius: '8px', padding: '0.65rem 1rem', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>tune</span> Filters</button>
                    <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #252a3a', borderRadius: '8px', padding: '0.65rem 1rem', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>share</span> Share</button>
                </div>
            </PageHeader>

            <KPIBox>
                <KPICard title="FFO Yield" value="8.4%" trend="+0.2%" status="up" label="Stable" color="#10b981" />
                <KPICard title="Occupancy" value="94.2%" trend="-0.5%" status="down" label="Warning" color="#f59e0b" />
                <KPICard title="LTV Ratio" value="38.5%" trend="+1.1%" status="up" label="Optimal" />
                <KPICard title="Dist. Coverage" value="1.2x" trend="-0.1%" status="down" label="On Track" color="#10b981" />
                <KPICard title="Cap Rate" value="7.1%" trend="+0.3%" status="up" label="Rising" color="#10b981" />
            </KPIBox>

            <ChartGrid>
                <GlassCard>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                        <div>
                            <h3 style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Portfolio Value & Distribution Timeline</h3>
                            <p style={{ fontSize: '11px', color: '#64748b' }}>Quarterly performance and projected distribution</p>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#94a3b8' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3b82f6' }} /> Value</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#94a3b8' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#64748b' }} /> Distribution</div>
                        </div>
                    </div>
                    <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '1px solid #252a3a', paddingBottom: '1rem' }}>
                        {[40, 55, 45, 75, 65, 80].map((h, i) => (
                            <div key={i} style={{ flex: 1, margin: '0 8px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', position: 'relative', height: `${h}%` }}>
                                <div style={{ position: 'absolute', bottom: 0, width: '100%', height: '100%', background: i === 3 ? '#3b82f6' : 'rgba(59, 130, 246, 0.3)', borderRadius: '8px' }} />
                            </div>
                        ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '9px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                        <span>Q1 23</span><span>Q2 23</span><span>Q3 23</span><span>Q4 23</span><span>Q1 24 (P)</span><span>Q2 24 (P)</span>
                    </div>
                </GlassCard>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h3 style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Regulatory Hard Rails</h3>
                    <RailItem>
                        <div className="circle" style={{ border: '2px solid #10b981', color: '#10b981' }}>95%</div>
                        <div style={{ flex: 1 }}>
                            <p style={{ fontSize: '13px', fontWeight: 700 }}>Distribution Limit</p>
                            <p style={{ fontSize: '11px', color: '#64748b' }}>Min 95% net income</p>
                        </div>
                    </RailItem>
                    <RailItem>
                        <div className="circle" style={{ border: '2px solid #3b82f6', color: '#3b82f6' }}>38%</div>
                        <div style={{ flex: 1 }}>
                            <p style={{ fontSize: '13px', fontWeight: 700 }}>Leverage Ceiling</p>
                            <p style={{ fontSize: '11px', color: '#64748b' }}>Max 50% debt-to-equity</p>
                        </div>
                    </RailItem>
                    <RailItem>
                        <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span className="material-symbols-outlined">verified_user</span>
                        </div>
                        <div style={{ flex: 1 }}>
                            <p style={{ fontSize: '13px', fontWeight: 700 }}>Governance Compliance</p>
                            <p style={{ fontSize: '11px', color: '#64748b' }}>Independent Board Ratio</p>
                        </div>
                    </RailItem>
                </div>
            </ChartGrid>

            <ESGGrid>
                <ESGItem>
                    <div className="head"><span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#10b981' }}>eco</span> Environmental</div>
                    <div className="content">
                        <div>
                            <p className="val">A-</p>
                            <p className="sub">Carbon Footprint Index</p>
                        </div>
                        <span className="trend">+4.2% YoY</span>
                    </div>
                </ESGItem>
                <ESGItem>
                    <div className="head"><span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#3b82f6' }}>diversity_3</span> Social</div>
                    <div className="content">
                        <div>
                            <p className="val">88/100</p>
                            <p className="sub">Community Impact Score</p>
                        </div>
                        <span className="trend" style={{ background: 'rgba(255,255,255,0.05)', color: '#94a3b8' }}>Target 90</span>
                    </div>
                </ESGItem>
                <ESGItem>
                    <div className="head"><span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#3b82f6' }}>gavel</span> Governance</div>
                    <div className="content">
                        <div>
                            <p className="val">Platinum</p>
                            <p className="sub">Compliance Tier</p>
                        </div>
                        <span className="material-symbols-outlined" style={{ color: '#3b82f6', opacity: 0.5 }}>military_tech</span>
                    </div>
                </ESGItem>
            </ESGGrid>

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
                        {[
                            { id: 'L-01', c: '#059669' }, { id: '', c: '#10b981' }, { id: '', c: '#34d399' }, { id: '', c: '#ef4444' },
                            { id: '', c: '#059669' }, { id: '', c: '#059669' }, { id: '', c: '#f59e0b' }, { id: '', c: '#059669' },
                            { id: '', c: '#10b981' }, { id: '', c: '#dc2626' }, { id: '', c: '#059669' }, { id: '', c: '#34d399' },
                            { id: '', c: '#10b981' }, { id: '', c: '#059669' }, { id: '', c: '#059669' }, { id: '', c: '#fbbf24' },
                            { id: '', c: '#059669' }, { id: '', c: '#10b981' }, { id: '', c: '#059669' }, { id: '', c: '#059669' },
                            { id: '', c: '#f87171' }, { id: '', c: '#10b981' }, { id: '', c: '#059669' }, { id: '', c: '#059669' }
                        ].map((x, i) => <HeatmapCell key={i} color={x.c}>{x.id}</HeatmapCell>)}
                    </HeatmapGrid>
                </GlassCard>

                <GlassCard style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Alerts Feed</h3>
                        <button style={{ background: 'transparent', border: 'none', color: '#64748b', fontSize: '10px', fontWeight: 700 }}>CLEAR ALL</button>
                    </div>
                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        <AlertItem color="#ef4444">
                            <div className="head">Critical Risk</div>
                            <div className="body">Property L-04 occupancy dropped below 80% threshold.</div>
                            <div className="footer">2m ago</div>
                        </AlertItem>
                        <AlertItem color="#f59e0b">
                            <div className="head">Strategy Update</div>
                            <div className="body">Scenario "Stressed" indicates 12% revenue variance.</div>
                            <div className="footer">1h ago</div>
                        </AlertItem>
                        <AlertItem color="#3b82f6">
                            <div className="head">System Info</div>
                            <div className="body">Quarterly ESG data successfully synchronized.</div>
                            <div className="footer">4h ago</div>
                        </AlertItem>
                    </div>
                </GlassCard>
            </ChartGrid>
        </>
    );
};

export default Overview;
