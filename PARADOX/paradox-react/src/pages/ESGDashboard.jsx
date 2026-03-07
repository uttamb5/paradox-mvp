// src/pages/ESGDashboard.jsx
import React from 'react';
import styled from 'styled-components';
import GlassCard from '../components/GlassCard';
import { StyledTable, TableContainer, THead, TRow, TH, TD } from '../components/Table';

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  h1 { font-size: 1.5rem; font-weight: 700; }
  p { font-size: 0.875rem; color: ${props => props.theme.colors.textMuted}; margin-top: 0.5rem; }
`;

const SectionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.25rem;
`;

const ESGCard = styled(GlassCard)`
  .label { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; color: #94a3b8; margin-bottom: 4px; }
  .value { font-size: 2rem; font-weight: 900; }
  .denom { font-size: 0.875rem; color: #64748b; font-weight: 500; }
  .badge { font-size: 10px; font-weight: 700; background: rgba(16, 185, 129, 0.1); color: #10b981; padding: 2px 6px; borderRadius: 4px; text-transform: uppercase; }
  .trend-row { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 1rem; }
  .trend-text { font-size: 13px; color: #10b981; font-weight: 600; display: flex; items-center: center; gap: 4px; }
`;

const Sparkline = styled.div`
  height: 32px;
  width: 100px;
  display: flex;
  align-items: flex-end;
  gap: 2px;
  padding: 4px;
  background: rgba(255,255,255,0.02);
  border-radius: 4px;
`;

const SparkBar = styled.div`
  flex: 1;
  background: ${props => props.color || props.theme.colors.accent};
  height: ${props => props.height}%;
  opacity: ${props => props.active ? 1 : 0.3};
  border-radius: 1px;
`;

const HeatmapTD = styled(TD)`
  background: ${props => props.intensity === 'high' ? 'rgba(239, 68, 68, 0.1)' : props.intensity === 'mid' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.15)'};
  border-left: 3px solid ${props => props.intensity === 'high' ? 'rgba(239, 68, 68, 0.5)' : props.intensity === 'mid' ? 'rgba(245, 158, 11, 0.5)' : 'rgba(59, 130, 246, 0.6)'};
  font-weight: 600;
`;

const ESGDashboard = () => {
    return (
        <>
            <PageHeader>
                <div>
                    <h1>ESG Performance & Compliance</h1>
                    <p>Environmental, Social & Governance scores, facility compliance heatmap, and MRV completeness.</p>
                </div>
                <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #252a3a', borderRadius: '8px', padding: '0.65rem 1rem', color: 'white', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>download</span> ESG Report
                </button>
            </PageHeader>

            <SectionGrid>
                <ESGCard>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div>
                            <p className="label">Environmental</p>
                            <h3 className="value">82<span className="denom">/100</span></h3>
                        </div>
                        <span className="badge">Compliant</span>
                    </div>
                    <div className="trend-row">
                        <div className="trend-text"><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>trending_up</span>+4.2% vs LW</div>
                        <Sparkline>
                            {[40, 30, 60, 90].map((h, i) => <SparkBar key={i} height={h} active={i === 3} />)}
                        </Sparkline>
                    </div>
                </ESGCard>
                <ESGCard>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div>
                            <p className="label">Social</p>
                            <h3 className="value">74<span className="denom">/100</span></h3>
                        </div>
                        <span className="badge" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>At Risk</span>
                    </div>
                    <div className="trend-row">
                        <div className="trend-text" style={{ color: '#f59e0b' }}><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>trending_down</span>-1.5% vs LW</div>
                        <Sparkline>
                            {[80, 70, 50, 40].map((h, i) => <SparkBar key={i} height={h} active={i === 3} color="#f59e0b" />)}
                        </Sparkline>
                    </div>
                </ESGCard>
                <ESGCard>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div>
                            <p className="label">Governance</p>
                            <h3 className="value">89<span className="denom">/100</span></h3>
                        </div>
                        <span className="badge">Optimal</span>
                    </div>
                    <div className="trend-row">
                        <div className="trend-text"><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>trending_up</span>+0.8% vs LW</div>
                        <Sparkline>
                            {[50, 60, 80, 95].map((h, i) => <SparkBar key={i} height={h} active={i === 3} />)}
                        </Sparkline>
                    </div>
                </ESGCard>
            </SectionGrid>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                <TableContainer>
                    <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 700 }}>Facility Compliance Heatmap</h3>
                    </div>
                    <StyledTable>
                        <THead>
                            <TRow>
                                <TH>Facility ID</TH>
                                <TH>Energy (kWh/m2)</TH>
                                <TH>Water Int.</TH>
                                <TH>Carbon (tCO2e)</TH>
                                <TH>Certifications</TH>
                            </TRow>
                        </THead>
                        <tbody>
                            {[
                                { id: 'FR-LYON-01', energy: 114.2, ei: 'high', water: 0.82, wi: 'high', carbon: 1240, ci: 'mid', cert: 'ISO 14001' },
                                { id: 'DE-BER-04', energy: 148.5, ei: 'mid', water: 2.41, wi: 'low', carbon: 4810, ci: 'low', cert: 'LEED GOLD', primary: true },
                                { id: 'US-TX-99', energy: 210.9, ei: 'low', water: 1.15, wi: 'mid', carbon: 3120, ci: 'mid', cert: 'None' },
                                { id: 'SG-CN-02', energy: 98.4, ei: 'high', water: 0.44, wi: 'high', carbon: 890, ci: 'high', cert: 'BREEAM' },
                            ].map((row, i) => (
                                <TRow key={i}>
                                    <TD style={{ fontWeight: 700 }}>{row.id}</TD>
                                    <HeatmapTD intensity={row.ei}>{row.energy}</HeatmapTD>
                                    <HeatmapTD intensity={row.wi}>{row.water}</HeatmapTD>
                                    <HeatmapTD intensity={row.ci}>{row.carbon}</HeatmapTD>
                                    <TD>
                                        {row.cert !== 'None' ? (
                                            <span style={{ fontSize: '10px', fontWeight: 700, background: row.primary ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.05)', color: row.primary ? '#3b82f6' : '#94a3b8', padding: '2px 8px', borderRadius: '4px' }}>{row.cert}</span>
                                        ) : (
                                            <span style={{ color: '#64748b', fontStyle: 'italic' }}>None</span>
                                        )}
                                    </TD>
                                </TRow>
                            ))}
                        </tbody>
                    </StyledTable>
                </TableContainer>

                <GlassCard>
                    <div style={{ marginBottom: '1.25rem' }}>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 700 }}>Governance Radar</h3>
                        <p style={{ fontSize: '11px', color: '#64748b' }}>Benchmark comparison vs. industry average</p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', height: '180px' }}>
                        <svg width="180" height="180" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                            <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                            <circle cx="50" cy="50" r="20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                            <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                            <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                            <polygon points="50,15 80,40 70,75 30,75 20,40" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" strokeWidth="1" />
                            <polygon points="50,25 70,50 60,65 40,65 30,50" fill="none" stroke="#64748b" strokeWidth="0.5" strokeDasharray="1,1" />
                        </svg>
                        <div style={{ position: 'absolute', top: 0, fontSize: '9px', fontWeight: 800, color: '#64748b' }}>ETHICS</div>
                        <div style={{ position: 'absolute', right: 0, top: '50%', fontSize: '9px', fontWeight: 800, color: '#64748b' }}>BOARD</div>
                        <div style={{ position: 'absolute', bottom: 0, fontSize: '9px', fontWeight: 800, color: '#64748b' }}>AUDIT</div>
                        <div style={{ position: 'absolute', left: 0, top: '50%', fontSize: '9px', fontWeight: 800, color: '#64748b' }}>PAY</div>
                    </div>
                    <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '1rem', fontSize: '9px', fontWeight: 800 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: 6, height: 6, borderRadius: '50%', background: '#3b82f6' }} /> PARADOX</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: 6, height: 6, borderRadius: '50%', border: '1px solid #64748b' }} /> BENCHMARK</div>
                    </div>
                </GlassCard>
            </div>

            <GlassCard>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 700 }}>MRV Completeness</h3>
                        <p style={{ fontSize: '11px', color: '#64748b' }}>Monitoring, Reporting & Verification</p>
                    </div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#3b82f6' }}>88%</span>
                </div>
                <div style={{ height: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 10, overflow: 'hidden', marginBottom: '1.5rem' }}>
                    <div style={{ height: '100%', background: '#3b82f6', width: '88%' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                    {[
                        { label: 'Utility Records', val: '100%', color: '#10b981', icon: 'electric_bolt' },
                        { label: 'HR & Payroll', val: '94%', color: '#10b981', icon: 'badge' },
                        { label: 'Supply Chain Surveys', val: '62%', color: '#f59e0b', icon: 'local_shipping' }
                    ].map((m, i) => (
                        <div key={i} style={{ display: 'flex', gap: '12px' }}>
                            <div style={{ width: 36, height: 36, borderRadius: '8px', background: `${m.color}20`, color: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span className="material-symbols-outlined">{m.icon}</span>
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 700, marginBottom: '4px' }}>
                                    <span style={{ color: '#94a3b8' }}>{m.label}</span>
                                    <span style={{ color: m.color }}>{m.val}</span>
                                </div>
                                <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 4 }}>
                                    <div style={{ height: '100%', background: m.color, width: m.val, borderRadius: 4 }} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </GlassCard>
        </>
    );
};

export default ESGDashboard;
