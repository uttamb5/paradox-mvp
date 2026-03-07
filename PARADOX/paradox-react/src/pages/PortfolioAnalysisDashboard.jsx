// src/pages/PortfolioAnalysisDashboard.jsx
import React from 'react';
import styled from 'styled-components';
import KPICard from '../components/KPICard';
import GlassCard from '../components/GlassCard';

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: ${props => props.theme.colors.textMuted};
  margin-bottom: 1.5rem;
  
  a {
    color: inherit;
    text-decoration: none;
    &:hover { color: white; }
  }
  
  .active {
    color: white;
    font-weight: 600;
  }
`;

const SectionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.25rem;
  
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-bottom: 1.25rem;
  
  @media (min-width: 1024px) {
    grid-template-columns: 2fr 1fr;
  }
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  
  h4 {
    font-size: 1rem;
    font-weight: 700;
  }
  
  span.tag {
    background: rgba(255, 255, 255, 0.05);
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 10px;
    font-weight: 700;
    color: ${props => props.theme.colors.textMuted};
    text-transform: uppercase;
  }
`;

const MapPlaceholder = styled.div`
  height: 300px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  position: relative;
  overflow: hidden;
  
  .gradient {
    position: absolute;
    inset: 0;
    opacity: 0.2;
    background: linear-gradient(to bottom right, #1e3a8a, #0f172a);
  }
  
  .dot {
    position: absolute;
    width: 16px;
    height: 16px;
    background: ${props => props.theme.colors.accent};
    border-radius: 50%;
    border: 2px solid white;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.2);
  }
`;

const PortfolioAnalysisDashboard = () => {
  return (
    <>
      <PageHeader>
        <a href="#">Launchpad</a>
        <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>chevron_right</span>
        <span className="active">Portfolio Analysis</span>
        <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>chevron_right</span>
        <a href="#">Geographic Concentration</a>
      </PageHeader>

      <SectionGrid>
        <KPICard title="Total AUM" value="$4.24B" trend="2.4%" isUp={true} />
        <KPICard title="Avg Occupancy" value="94.2%" trend="0.5%" isUp={false} />
        <KPICard title="Total Sq Ft" value="12.5M" trend="1.2%" isUp={true} />
        <KPICard title="Net Leasable Area" value="10.8M" trend="0.8%" isUp={true} />
      </SectionGrid>

      <ContentGrid>
        <GlassCard>
          <ChartHeader>
            <h4>Geographic Distribution</h4>
            <span className="tag">Global</span>
          </ChartHeader>
          <MapPlaceholder>
            <div className="gradient" />
            <div className="dot" style={{ top: '25%', left: '25%' }} />
            <div className="dot" style={{ top: '50%', left: '50%', width: 24, height: 24 }} />
          </MapPlaceholder>
        </GlassCard>

        <GlassCard>
          <ChartHeader>
            <h4>Asset Type Breakdown</h4>
          </ChartHeader>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            {/* Simplified Pie Chart with SVG */}
            <svg width="180" height="180" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#3b82f6" strokeWidth="12" strokeDasharray="113 251" strokeDashoffset="0" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(100,116,139,0.5)" strokeWidth="12" strokeDasharray="80 251" strokeDashoffset="-113" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="12" strokeDasharray="58 251" strokeDashoffset="-193" />
              <text x="50" y="45" textAnchor="middle" fill="white" fontSize="12" fontWeight="900">3</text>
              <text x="50" y="55" textAnchor="middle" fill="#94a3b8" fontSize="4" fontWeight="800">CATEGORIES</text>
            </svg>
            <div style={{ width: '100%', marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: 12, height: 12, background: '#3b82f6', borderRadius: 2 }} />
                  <span style={{ color: '#94a3b8' }}>Industrial</span>
                </div>
                <span style={{ fontWeight: 700 }}>45%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: 12, height: 12, background: '#64748b', borderRadius: 2 }} />
                  <span style={{ color: '#94a3b8' }}>Office</span>
                </div>
                <span style={{ fontWeight: 700 }}>32%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: 12, height: 12, background: 'rgba(255,255,255,0.15)', borderRadius: 2 }} />
                  <span style={{ color: '#94a3b8' }}>Retail</span>
                </div>
                <span style={{ fontWeight: 700 }}>23%</span>
              </div>
            </div>
          </div>
        </GlassCard>
      </ContentGrid>
    </>
  );
};

export default PortfolioAnalysisDashboard;
