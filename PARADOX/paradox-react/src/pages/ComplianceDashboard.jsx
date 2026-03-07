// src/pages/ComplianceDashboard.jsx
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

const AuditButton = styled.button`
  background: ${props => props.theme.colors.accent};
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.65rem 1.25rem;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  &:hover { background: #3371db; }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.25rem;
`;

const ProgressItem = styled.div`
  margin-bottom: 1.25rem;
  .header { display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 0.5rem; }
  .bar-bg { height: 8px; background: rgba(255,255,255,0.05); border-radius: 4px; overflow: hidden; }
  .bar-fill { height: 100%; background: ${props => props.color || props.theme.colors.accent}; width: ${props => props.percent}%; }
  .footer { font-size: 11px; color: #64748b; margin-top: 4px; }
`;

const ESGScoreItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  &:last-child { border-bottom: none; }
  .left { display: flex; items-center: center; gap: 0.75rem; }
  .avatar { width: 32px; height: 32px; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.875rem; }
  .name { font-size: 0.875rem; font-weight: 500; }
  .score { font-size: 1.125rem; font-weight: 700; }
  .trend { font-size: 10px; font-weight: 700; display: flex; align-items: center; gap: 2px; }
`;

const HealthCard = styled.div`
  padding: 1rem;
  background: ${props => props.warning ? 'rgba(245, 158, 11, 0.05)' : 'rgba(255,255,255,0.02)'};
  border: 1px solid ${props => props.warning ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255,255,255,0.05)'};
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.75rem;
  .icon-box { width: 40px; height: 40px; border-radius: 4px; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; }
  .title { font-size: 0.875rem; font-weight: 700; }
  .sub { font-size: 11px; color: #64748b; }
`;

const ComplianceDashboard = () => {
    return (
        <>
            <PageHeader>
                <div>
                    <h1>Compliance & Regulatory Oversight</h1>
                    <p>Real-time monitoring of global regulatory status, ESG performance, and internal audit logs.</p>
                </div>
                <AuditButton>
                    <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>add_task</span>
                    Run New Audit
                </AuditButton>
            </PageHeader>

            <Grid>
                <GlassCard style={{ gridColumn: 'span 8' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span className="material-symbols-outlined" style={{ color: '#3b82f6' }}>assignment_turned_in</span>
                            Regulatory Reporting Status
                        </h3>
                        <span style={{ fontSize: '10px', fontWeight: 700, background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '2px 8px', borderRadius: '4px' }}>98% OVERALL COMPLIANT</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
                        <ProgressItem percent={90}>
                            <div className="header"><span>SEC Filing Q4</span><span>90%</span></div>
                            <div className="bar-bg"><div className="bar-fill" /></div>
                            <p className="footer">Due in 14 days</p>
                        </ProgressItem>
                        <ProgressItem percent={100} color="#10b981">
                            <div className="header"><span>GDPR Review</span><span>100%</span></div>
                            <div className="bar-bg"><div className="bar-fill" /></div>
                            <p className="footer">Verified Jan 12, 2024</p>
                        </ProgressItem>
                        <ProgressItem percent={45} color="#f59e0b">
                            <div className="header"><span>ESG Disclosure</span><span>45%</span></div>
                            <div className="bar-bg"><div className="bar-fill" /></div>
                            <p className="footer">Pending data collection</p>
                        </ProgressItem>
                        <ProgressItem percent={82}>
                            <div className="header"><span>ISO 27001 Audit</span><span>82%</span></div>
                            <div className="bar-bg"><div className="bar-fill" /></div>
                            <p className="footer">On-site audit in 3 days</p>
                        </ProgressItem>
                    </div>
                </GlassCard>

                <GlassCard style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem' }}>
                        <span className="material-symbols-outlined">eco</span> ESG Scorecard
                    </h3>
                    <div style={{ flex: 1 }}>
                        <ESGScoreItem>
                            <div className="left">
                                <div className="avatar" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>E</div>
                                <span className="name">Environmental</span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div className="score">88/100</div>
                                <div className="trend" style={{ color: '#10b981' }}><span className="material-symbols-outlined" style={{ fontSize: '10px' }}>trending_up</span>+2.4</div>
                            </div>
                        </ESGScoreItem>
                        <ESGScoreItem>
                            <div className="left">
                                <div className="avatar" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>S</div>
                                <span className="name">Social</span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div className="score">92/100</div>
                                <div className="trend" style={{ color: '#3b82f6' }}><span className="material-symbols-outlined" style={{ fontSize: '10px' }}>trending_up</span>+1.1</div>
                            </div>
                        </ESGScoreItem>
                        <ESGScoreItem>
                            <div className="left">
                                <div className="avatar" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>G</div>
                                <span className="name">Governance</span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div className="score">94/100</div>
                                <div className="trend" style={{ color: '#94a3b8' }}><span className="material-symbols-outlined" style={{ fontSize: '10px' }}>remove</span>Stable</div>
                            </div>
                        </ESGScoreItem>
                    </div>
                </GlassCard>
            </Grid>

            <Grid>
                <TableContainer style={{ gridColumn: 'span 8' }}>
                    <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span className="material-symbols-outlined" style={{ color: '#3b82f6' }}>history_edu</span> Audit Trail Log
                        </h3>
                        <button style={{ background: 'transparent', border: 'none', color: '#3b82f6', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}>VIEW ALL ACTIVITIES</button>
                    </div>
                    <StyledTable>
                        <THead>
                            <TRow>
                                <TH>Timestamp</TH>
                                <TH>User</TH>
                                <TH>Action</TH>
                                <TH>Status</TH>
                            </TRow>
                        </THead>
                        <tbody>
                            {[
                                { time: 'Jan 24, 09:42 AM', user: 'Marcus Chen', action: 'Policy "Data Retention v2.4" Updated', status: 'Verified', color: '#10b981' },
                                { time: 'Jan 23, 04:15 PM', user: 'Sarah Miller', action: 'External API Access Key Rotated', status: 'Verified', color: '#10b981' },
                                { time: 'Jan 23, 11:20 AM', user: 'System Bot', action: 'Daily Compliance Health Scan Completed', status: 'Info', color: '#3b82f6' },
                                { time: 'Jan 22, 02:08 PM', user: 'David Ross', action: 'New ESG Metric "Water Intensity" Added', status: 'Pending', color: '#f59e0b' },
                            ].map((row, i) => (
                                <TRow key={i}>
                                    <TD style={{ color: '#64748b' }}>{row.time}</TD>
                                    <TD>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                                            <span style={{ fontWeight: 500 }}>{row.user}</span>
                                        </div>
                                    </TD>
                                    <TD style={{ color: '#94a3b8' }}>{row.action}</TD>
                                    <TD>
                                        <span style={{ fontSize: '10px', fontWeight: 700, background: `${row.color}20`, color: row.color, padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>{row.status}</span>
                                    </TD>
                                </TRow>
                            ))}
                        </tbody>
                    </StyledTable>
                </TableContainer>

                <GlassCard style={{ gridColumn: 'span 4' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem' }}>
                        <span className="material-symbols-outlined" style={{ color: '#3b82f6' }}>folder_open</span> Repository Health
                    </h3>
                    <HealthCard>
                        <div className="icon-box"><span className="material-symbols-outlined" style={{ color: '#3b82f6' }}>description</span></div>
                        <div style={{ flex: 1 }}>
                            <p className="title">Legal Frameworks</p>
                            <p className="sub">128 Documents · 4.2 GB</p>
                        </div>
                        <span className="material-symbols-outlined" style={{ color: '#10b981' }}>check_circle</span>
                    </HealthCard>
                    <HealthCard warning>
                        <div className="icon-box" style={{ color: '#f59e0b' }}><span className="material-symbols-outlined">warning</span></div>
                        <div style={{ flex: 1 }}>
                            <p className="title">Certification Vault</p>
                            <p className="sub">3 Expiring in &lt; 30 days</p>
                        </div>
                        <span className="material-symbols-outlined" style={{ color: '#f59e0b' }}>arrow_forward</span>
                    </HealthCard>
                    <HealthCard>
                        <div className="icon-box"><span className="material-symbols-outlined" style={{ color: '#3b82f6' }}>policy</span></div>
                        <div style={{ flex: 1 }}>
                            <p className="title">Internal Policies</p>
                            <p className="sub">14 Pending Approval</p>
                        </div>
                        <span className="material-symbols-outlined" style={{ color: '#64748b' }}>hourglass_empty</span>
                    </HealthCard>
                    <button style={{ width: '100%', marginTop: '1rem', padding: '0.65rem', borderRadius: '8px', background: 'transparent', border: '1px solid #252a3a', color: '#94a3b8', fontSize: '0.875rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyCenter: 'center', gap: '8px', cursor: 'pointer' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>cloud_upload</span> Access Secure Vault
                    </button>
                </GlassCard>
            </Grid>
        </>
    );
};

export default ComplianceDashboard;
