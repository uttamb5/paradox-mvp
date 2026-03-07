// src/pages/Launchpad.jsx
import React from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import { paradoxGetSession } from '../utils/auth';

const LaunchContainer = styled.div`
  min-height: calc(100vh - 4rem);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: ${props => props.theme.colors.bgDark};
  background-image:
    radial-gradient(circle at 10% 20%, rgba(59, 130, 246, 0.05) 0%, transparent 40%),
    radial-gradient(circle at 90% 80%, rgba(16, 185, 129, 0.05) 0%, transparent 40%);
`;

const LaunchCard = styled.div`
  width: 100%;
  max-width: 1000px;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
`;

const WelcomeSection = styled.div`
  padding: 2rem 1.5rem;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);

  .logo {
    width: 64px;
    height: 64px;
    background: ${props => props.theme.colors.accent};
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    font-size: 1.5rem;
    font-weight: 900;
    box-shadow: 0 10px 20px rgba(59, 130, 246, 0.3);
  }

  h1 { font-size: 2.25rem; font-weight: 800; margin-bottom: 0.5rem; }
  p { font-size: 1.125rem; color: #94a3b8; max-width: 600px; margin: 0 auto; line-height: 1.6; }
`;

const ModulesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  padding: 1.5rem;
  background: rgba(0, 0, 0, 0.1);
`;

const ModuleCard = styled(Link)`
  text-decoration: none;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  padding: 1.25rem;
  border-radius: 16px;
  text-align: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    transform: translateY(-8px);
    border-color: ${props => props.theme.colors.accent}40;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  }

  .icon {
    width: 48px;
    height: 48px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    color: ${props => props.theme.colors.accent};
    span { font-size: 1.5rem; }
  }

  h3 { font-size: 1.125rem; font-weight: 700; color: white; margin-bottom: 0.5rem; }
  p { font-size: 0.875rem; color: #64748b; line-height: 1.5; }
`;

const Launchpad = () => {
    const session = paradoxGetSession();

    return (
        <LaunchContainer>
            <LaunchCard>
                <WelcomeSection>
                    <div className="logo">PX</div>
                    <h1>Welcome back, {session?.firstName || 'User'}</h1>
                    <p>
                        Your strategic MVP for FIBRA portfolio management, risk analysis, and ESG compliance.
                        Select a module below to begin your analysis.
                    </p>
                </WelcomeSection>

                <ModulesGrid>
                    <ModuleCard to="/overview">
                        <div className="icon"><span className="material-symbols-outlined">dashboard</span></div>
                        <h3>Main Dashboard</h3>
                        <p>Real-time overview of your entire FIBRA portfolio performance.</p>
                    </ModuleCard>
                    <ModuleCard to="/financial-metrics">
                        <div className="icon"><span className="material-symbols-outlined">bar_chart</span></div>
                        <h3>Financial Metrics</h3>
                        <p>Deep dive into NOI, FFO, and distribution yields across assets.</p>
                    </ModuleCard>
                    <ModuleCard to="/portfolio-analysis">
                        <div className="icon"><span className="material-symbols-outlined">pie_chart</span></div>
                        <h3>Portfolio Analysis</h3>
                        <p>Asset-level performance tracking and geographic distribution.</p>
                    </ModuleCard>
                    <ModuleCard to="/risk">
                        <div className="icon"><span className="material-symbols-outlined">security</span></div>
                        <h3>Risk Management</h3>
                        <p>Monitor leverage ratios, interest rate sensitivity, and vacancy risk.</p>
                    </ModuleCard>
                    <ModuleCard to="/compliance">
                        <div className="icon"><span className="material-symbols-outlined">verified_user</span></div>
                        <h3>Compliance</h3>
                        <p>Track regulatory adherence, filings, and audit trail logs.</p>
                    </ModuleCard>
                    <ModuleCard to="/onboarding/select-role">
                        <div className="icon" style={{ color: '#10b981' }}><span className="material-symbols-outlined">person_add</span></div>
                        <h3>User Onboarding</h3>
                        <p>Configure executive profiles, governance rails, and oversight mandates.</p>
                    </ModuleCard>
                </ModulesGrid>

                <div style={{ padding: '1.5rem', textAlign: 'center', background: 'rgba(255,255,255,0.01)' }}>
                    <Link to="/overview" style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        background: '#3b82f6',
                        color: 'white',
                        padding: '1rem 3rem',
                        borderRadius: '12px',
                        fontWeight: 700,
                        textDecoration: 'none',
                        boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
                        transition: 'all 0.2s'
                    }}>
                        <span>Start Analyzing</span>
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </Link>
                    <p style={{ marginTop: '1rem', fontSize: '10px', color: '#475569', fontWeight: 800, textTransform: 'uppercase', trackingWidest: '0.1em' }}>Version 2.0.0 — React MVP</p>
                </div>
            </LaunchCard>
        </LaunchContainer>
    );
};

export default Launchpad;
