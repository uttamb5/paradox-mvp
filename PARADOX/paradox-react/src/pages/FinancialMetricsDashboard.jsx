// src/pages/FinancialMetricsDashboard.jsx
import React from 'react';
import styled from 'styled-components';
import GlassCard from '../components/GlassCard';
import { StyledTable, TableContainer, THead, TRow, TH, TD } from '../components/Table';

const PageHeader = styled.div`
  margin-bottom: 2rem;
  h1 { font-size: 1.5rem; font-weight: 700; }
  p { font-size: 0.875rem; color: ${props => props.theme.colors.textMuted}; margin-top: 0.5rem; }
`;

const KPIBox = styled(GlassCard)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  .icon-row { display: flex; justify-content: space-between; align-items: flex-start; }
  .icon { padding: 0.5rem; background: rgba(59, 130, 246, 0.1); color: #3b82f6; border-radius: 8px; }
  .trend { font-size: 0.75rem; font-weight: 700; display: flex; align-items: center; gap: 4px; }
  .label { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; color: ${props => props.theme.colors.textMuted}; }
  .value { font-size: 1.875rem; font-weight: 700; color: white; }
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
  .bars { width: 100%; display: flex; align-items: flex-end; gap: 4px; height: 100%; }
  .label { font-size: 0.65rem; font-weight: 700; color: ${props => props.theme.colors.textMuted}; text-transform: uppercase; }
`;

const Bar = styled.div`
  flex: 1;
  background: ${props => props.color || props.theme.colors.accent};
  border-radius: 4px 4px 0 0;
  height: ${props => props.height}%;
`;

const FinancialMetricsDashboard = () => {
    return (
        <>
            <PageHeader>
                <h1>Financial Metrics Dashboard</h1>
                <p>EBITDA margin, interest coverage, revenue vs. expenses & asset-level NOI breakdown.</p>
            </PageHeader>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1.25rem' }}>
                <KPIBox>
                    <div className="icon-row">
                        <span className="icon material-symbols-outlined">pie_chart_outline</span>
                        <span className="trend" style={{ color: '#34d399' }}><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>trending_up</span>+1.2%</span>
                    </div>
                    <div>
                        <p className="label">EBITDA Margin</p>
                        <p className="value">42.5%</p>
                    </div>
                </KPIBox>
                <KPIBox>
                    <div className="icon-row">
                        <span className="icon material-symbols-outlined" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>payments</span>
                        <span className="trend" style={{ color: '#f87171' }}><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>trending_down</span>-0.2%</span>
                    </div>
                    <div>
                        <p className="label">Interest Coverage Ratio</p>
                        <p className="value">3.8x</p>
                    </div>
                </KPIBox>
                <KPIBox>
                    <div className="icon-row">
                        <span className="icon material-symbols-outlined" style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7' }}>account_balance</span>
                        <span className="trend" style={{ color: '#f87171' }}><span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>trending_down</span>-0.5%</span>
                    </div>
                    <div>
                        <p className="label">LTV (Loan to Value)</p>
                        <p className="value">44.2%</p>
                    </div>
                </KPIBox>
            </div>

            <BarChartContainer>
                <div style={{ padding: '0 1rem', display: 'flex', justifyContent: 'space-between' }}>
                    <p className="label" style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8' }}>Revenue vs. Expenses</p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#94a3b8' }}>
                            <div style={{ width: 8, height: 8, background: '#3b82f6', borderRadius: '50%' }} /> Revenue
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#94a3b8' }}>
                            <div style={{ width: 8, height: 8, background: 'rgba(255,255,255,0.15)', borderRadius: '50%' }} /> Expenses
                        </div>
                    </div>
                </div>
                <div className="chart-area">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map((m, i) => (
                        <BarGroup key={m}>
                            <div className="bars">
                                <Bar height={70 + (i * 4)} />
                                <Bar height={35 + (i * 2)} color="rgba(255,255,255,0.15)" />
                            </div>
                            <span className="label">{m}</span>
                        </BarGroup>
                    ))}
                </div>
            </BarChartContainer>

            <TableContainer>
                <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8' }}>Asset-level NOI Breakdown</p>
                    <button style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>Export CSV <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>download</span></button>
                </div>
                <StyledTable>
                    <THead>
                        <TRow>
                            <TH>Asset Name</TH>
                            <TH>Gross Revenue</TH>
                            <TH>Op. Expenses</TH>
                            <TH>NOI</TH>
                            <TH>Margin</TH>
                            <TH>Trend</TH>
                        </TRow>
                    </THead>
                    <tbody>
                        {[
                            { name: 'Paradox Tower', rev: '$4,250,000', exp: '$1,850,000', noi: '$2,400,000', margin: '56.4%', trend: 75, icon: 'apartment' },
                            { name: 'Industrial Hub A', rev: '$2,100,000', exp: '$980,000', noi: '$1,120,000', margin: '53.3%', trend: 60, icon: 'factory' },
                            { name: 'Retail Center West', rev: '$1,850,000', exp: '$1,100,000', noi: '$750,000', margin: '40.5%', trend: 45, icon: 'storefront' },
                            { name: 'Skyline Lofts', rev: '$3,400,000', exp: '$1,550,000', noi: '$1,850,000', margin: '54.4%', trend: 70, icon: 'home_work' },
                        ].map(row => (
                            <TRow key={row.name}>
                                <TD>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ width: 32, height: 32, borderRadius: 4, background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                                            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem', color: '#94a3b8' }}>{row.icon}</span>
                                        </div>
                                        <span style={{ fontWeight: 700 }}>{row.name}</span>
                                    </div>
                                </TD>
                                <TD style={{ color: '#cbd5e1' }}>{row.rev}</TD>
                                <TD style={{ color: '#cbd5e1' }}>{row.exp}</TD>
                                <TD style={{ color: '#34d399', fontWeight: 700 }}>{row.noi}</TD>
                                <TD style={{ color: '#cbd5e1' }}>{row.margin}</TD>
                                <TD>
                                    <div style={{ width: 64, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 10, overflow: 'hidden' }}>
                                        <div style={{ height: '100%', background: '#10b981', width: `${row.trend}%` }} />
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
