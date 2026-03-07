// src/components/Sidebar.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { NavLink, Link } from 'react-router-dom';

const SidebarContainer = styled.aside`
  width: ${props => props.collapsed ? '72px' : '260px'};
  background-color: ${props => props.theme.colors.primary};
  border-right: 1px solid ${props => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  height: 100%;
  z-index: 40;
`;

const SidebarBrand = styled(Link)`
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: inherit;
  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
`;

const BrandIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const BrandText = styled.div`
  display: ${props => props.collapsed ? 'none' : 'block'};
  .title {
    font-size: 1rem;
    font-weight: 900;
    line-height: 1;
    letter-spacing: -0.025em;
    color: white;
  }
  .subtitle {
    font-size: 9px;
    color: ${props => props.theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-top: 2px;
  }
`;

const CollapseButton = styled.button`
  margin: 0 0.75rem 1rem;
  height: 32px;
  border-radius: 8px;
  color: ${props => props.theme.colors.textMuted};
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  &:hover {
    background: rgba(255, 255, 255, 0.05);
    color: white;
  }
`;

const Nav = styled.nav`
  flex: 1;
  padding: 0 0.5rem;
  overflow-y: auto;
  &::-webkit-scrollbar { display: none; }
`;

const NavSectionTitle = styled.p`
  display: ${props => props.collapsed ? 'none' : 'block'};
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${props => props.theme.colors.textMuted};
  font-weight: 700;
  padding: 1rem 0.75rem 0.5rem;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: 10px;
  color: ${props => props.theme.colors.textMuted};
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s;
  position: relative;

  &.active {
    background: rgba(255, 255, 255, 0.08);
    color: white;
    font-weight: 600;
    
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 20%;
      bottom: 20%;
      width: 3px;
      background: ${props => props.theme.colors.accent};
      border-radius: 0 3px 3px 0;
    }
  }

  &:hover:not(.active) {
    background: rgba(255, 255, 255, 0.05);
    color: white;
  }

  .material-symbols-outlined {
    font-size: 1.25rem;
  }
`;

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <SidebarContainer collapsed={collapsed}>
      <SidebarBrand to="/launchpad">
        <BrandIcon>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", color: 'white' }}>blur_on</span>
        </BrandIcon>
        <BrandText collapsed={collapsed}>
          <p className="title">PARADOX</p>
          <p className="subtitle">Enterprise Suite</p>
        </BrandText>
      </SidebarBrand>

      <CollapseButton onClick={() => setCollapsed(!collapsed)}>
        <span className="material-symbols-outlined">{collapsed ? 'menu' : 'menu_open'}</span>
      </CollapseButton>

      <Nav>
        <NavSectionTitle collapsed={collapsed}>Analysis</NavSectionTitle>
        <StyledNavLink to="/overview">
          <span className="material-symbols-outlined">dashboard</span>
          {!collapsed && <span>Overview</span>}
        </StyledNavLink>
        <StyledNavLink to="/financial-metrics">
          <span className="material-symbols-outlined">bar_chart</span>
          {!collapsed && <span>Financial Metrics</span>}
        </StyledNavLink>
        <StyledNavLink to="/portfolio-analysis">
          <span className="material-symbols-outlined">pie_chart</span>
          {!collapsed && <span>Portfolio Analysis</span>}
        </StyledNavLink>
        <StyledNavLink to="/risk-management">
          <span className="material-symbols-outlined">security</span>
          {!collapsed && (
            <div style={{ display: 'flex', flex: 1, justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Risk Management</span>
              <span style={{ fontSize: '9px', background: '#451a03', color: '#fdba74', padding: '2px 6px', borderRadius: '10px', fontWeight: 'bold' }}>⚠ 3</span>
            </div>
          )}
        </StyledNavLink>

        <NavSectionTitle collapsed={collapsed}>Compliance</NavSectionTitle>
        <StyledNavLink to="/compliance">
          <span className="material-symbols-outlined">verified_user</span>
          {!collapsed && <span>Compliance</span>}
        </StyledNavLink>
        <StyledNavLink to="/esg">
          <span className="material-symbols-outlined">eco</span>
          {!collapsed && <span>ESG Performance</span>}
        </StyledNavLink>

        <NavSectionTitle collapsed={collapsed}>System</NavSectionTitle>
        <StyledNavLink to="/onboarding/select-role">
          <span className="material-symbols-outlined">person_add</span>
          {!collapsed && <span>User Onboarding</span>}
        </StyledNavLink>
      </Nav>

      <div style={{ padding: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <button style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          background: 'rgba(255, 255, 255, 0.08)',
          border: 'none',
          color: 'white',
          padding: '0.65rem',
          borderRadius: '8px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.2s',
          fontSize: '0.875rem'
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>file_download</span>
          {!collapsed && <span>Export Report</span>}
        </button>
      </div>
    </SidebarContainer>
  );
};

export default Sidebar;
