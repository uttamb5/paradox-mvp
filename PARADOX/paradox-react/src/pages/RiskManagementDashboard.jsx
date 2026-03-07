// src/pages/RiskManagementDashboard.jsx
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

const KPIBox = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.5rem;
`;

const KPICardStyled = styled(GlassCard)`
  padding: 1.25rem;
  .label { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; color: #94a3b8; margin-bottom: 8px; }
  .content { display: flex; justify-content: space-between; align-items: flex-end; }
  .val { font-size: 1.5rem; font-weight: 900; }
  .trend { font-size: 11px; font-weight: 700; display: flex; align-items: center; gap: 2px; }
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
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    .val { font-size: 1.5rem; font-weight: 900; }
    .label { font-size: 10px; color: #64748b; text-transform: uppercase; }
  }
`;

const LegendItem = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  margin-bottom: 0.5rem;
  .dot { width: 8px; height: 8px; border-radius: 50%; background: ${props => props.color}; }
  .name { color: #94a3b8; }
  .perc { font-weight: 700; }
`;

const RiskManagementDashboard = () => {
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

            <KPIBox>
                <KPICardStyled>
                    <div className="label">Overall Risk Score</div>
                    <div className="content">
                        <div className="val">Medium-High</div>
                        <div className="trend" style={{ color: '#f87171' }}><span className="material-symbols-outlined" style={{ fontSize: '12px' }}>trending_up</span>+2.4%</div>
                    </div>
                </KPICardStyled>
                <KPICardStyled>
                    <div className="label">Total Debt at Risk</div>
                    <div className="content">
                        <div className="val">$42.5M</div>
                        <div className="trend" style={{ color: '#10b981' }}><span className="material-symbols-outlined" style={{ fontSize: '12px' }}>trending_down</span>-5.1%</div>
                    </div>
                </KPICardStyled>
                <KPICardStyled>
                    <div className="label">Portfolio Compliance</div>
                    <div className="content">
                        <div className="val">94.2%</div>
                        <div className="trend" style={{ color: '#f59e0b' }}><span className="material-symbols-outlined" style={{ fontSize: '12px' }}>horizontal_rule</span>Stable</div>
                    </div>
                </KPICardStyled>
            </KPIBox>

            <FeatureGrid>
                <GlassCard>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 700 }}>Risk Heatmap: Probability vs Impact</h4>
                        <span className="material-symbols-outlined" style={{ color: '#64748b', cursor: 'pointer' }}>info</span>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ writingMode: 'vertical-lr', textTransform: 'uppercase', fontSize: '9px', fontWeight: 800, color: '#64748b', textAlign: 'center', transform: 'rotate(180deg)' }}>Probability</div>
                        <div style={{ flex: 1 }}>
                            <HeatmapGrid>
                                {Array.from({ length: 25 }).map((_, i) => {
                                    let color = 'rgba(255,255,255,0.05)';
                                    if (i === 4) color = '#b91c1c';
                                    else if (i < 5) color = 'rgba(120, 53, 15, 0.4)';
                                    else if (i === 9) color = 'rgba(153, 27, 27, 0.8)';
                                    else if (i > 20) color = 'rgba(6, 78, 59, 0.1)';
                                    return (
                                        <HeatmapCell key={i} color={color}>
                                            {i === 4 && <div style={{ width: 10, height: 10, background: 'white', borderRadius: '50%', boxShadow: '0 0 10px white' }} />}
                                        </HeatmapCell>
                                    );
                                })}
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
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#94a3b8' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3b82f6' }} /> Fixed</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#94a3b8' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#475569' }} /> Variable</div>
                        </div>
                    </div>
                    <div style={{ height: '180px', display: 'flex', alignItems: 'flex-end', gap: '1.25rem', borderBottom: '1px solid #252a3a', paddingBottom: '1rem' }}>
                        {[
                            { h: 20 }, { h: 45 }, { h: 70, v: 15 }, { h: 30 }, { h: 85 }
                        ].map((x, i) => (
                            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column-reverse', gap: 2 }}>
                                <div style={{ height: `${x.h}%`, background: '#3b82f6', borderRadius: '2px' }} />
                                {x.v && <div style={{ height: `${x.v}%`, background: '#475569', borderRadius: '2px' }} />}
                            </div>
                        ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '10px', fontWeight: 700, color: '#64748b' }}>
                        <span>2024</span><span>2025</span><span>2026</span><span>2027</span><span>2028+</span>
                    </div>
                </GlassCard>
            </FeatureGrid>

            <MainGrid>
                <GlassCard style={{ display: 'flex', flexDirection: 'column' }}>
                    <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '2rem' }}>Tenant Credit Rating</h4>
                    <div style={{ flex: 1 }}>
                        <DonutContainer>
                            <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                                <circle cx="18" cy="18" r="16" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                                <circle cx="18" cy="18" r="16" fill="transparent" stroke="#3b82f6" strokeWidth="3" strokeDasharray="65 100" />
                                <circle cx="18" cy="18" r="16" fill="transparent" stroke="#64748b" strokeWidth="3" strokeDasharray="25 100" strokeDashoffset="-65" />
                                <circle cx="18" cy="18" r="16" fill="transparent" stroke="#ef4444" strokeWidth="3" strokeDasharray="10 100" strokeDashoffset="-90" />
                            </svg>
                            <div className="center">
                                <div className="val">88%</div>
                                <div className="label">Inv. Grade</div>
                            </div>
                        </DonutContainer>
                        <div style={{ marginTop: '2rem' }}>
                            <LegendItem color="#3b82f6"><div className="left"><div className="dot" /><span className="name">AAA to A-</span></div><span className="perc">65%</span></LegendItem>
                            <LegendItem color="#64748b"><div className="left"><div className="dot" /><span className="name">BBB to BB+</span></div><span className="perc">25%</span></LegendItem>
                            <LegendItem color="#ef4444"><div className="left"><div className="dot" /><span className="name">Below Inv.</span></div><span className="perc">10%</span></LegendItem>
                        </div>
                    </div>
                </GlassCard>

                <TableContainer>
                    <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 700 }}>Compliance Checklist Status</h4>
                        <button style={{ background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '6px', padding: '4px 12px', color: '#94a3b8', fontSize: '11px', fontWeight: 700 }}>RUN AUDIT</button>
                    </div>
                    <StyledTable>
                        <THead>
                            <TRow>
                                <TH>Compliance Item</TH>
                                <TH>Last Reviewed</TH>
                                <TH>Responsible Party</TH>
                                <TH>Status</TH>
                            </TRow>
                        </THead>
                        <tbody>
                            {[
                                { item: 'Environmental Certification Renewal', last: 'Oct 12, 2023', resp: 'GreenOps LLC', status: 'Pass', color: '#10b981' },
                                { item: 'Lender Covenant Compliance', last: 'Nov 01, 2023', resp: 'Treasury Dept', status: 'Pending Review', color: '#f59e0b' },
                                { item: 'General Liability Insurance Renewal', last: 'Oct 28, 2023', resp: 'Risk Management', status: 'Expiring Soon', color: '#ef4444' },
                                { item: 'Building Safety Audit', last: 'Nov 15, 2023', resp: 'Facilities Mgr', status: 'Pass', color: '#10b981' }
                            ].map((row, i) => (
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
