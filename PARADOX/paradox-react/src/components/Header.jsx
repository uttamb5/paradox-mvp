// src/components/Header.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useScenario } from '../context/ScenarioContext';

const HeaderContainer = styled.header`
  height: 64px;
  background-color: ${props => props.theme.colors.surface};
  border-bottom: 1px solid ${props => props.theme.colors.border};
  display: flex;
  align-items: center;
  padding: 0 1.5rem;
  gap: 1rem;
  z-index: 30;
  flex-shrink: 0;
`;

const DropdownButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  padding: 0.4rem 0.75rem;
  color: white;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  &:hover { background: rgba(255, 255, 255, 0.1); }
`;

const ScenarioToggle = styled.div`
  display: flex;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  padding: 2px;
  gap: 2px;
`;

const ScenarioButton = styled.button`
  padding: 0.4rem 0.75rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  border: none;
  background: ${props => props.active ? 'rgba(255, 255, 255, 0.1)' : 'transparent'};
  color: ${props => props.active ? 'white' : props.theme.colors.textMuted};
  cursor: pointer;
  &:hover { color: white; }
`;

const Badge = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 100px;
  background: ${props => props.color}20;
  color: ${props => props.color};
  border: 1px solid ${props => props.color};
`;

const RunButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: ${props => props.theme.colors.accent};
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  &:hover { background: #3371db; }
  
  &.running {
    opacity: 0.8;
    pointer-events: none;
    .material-symbols-outlined { animation: spin 1s linear infinite; }
  }

  @keyframes spin { 100% { transform: rotate(360deg); } }
`;

const UserProfileWrapper = styled.div`
  position: relative;
`;

const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem;
  border-radius: 8px;
  cursor: pointer;
  &:hover { background: rgba(255, 255, 255, 0.05); }
`;

const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${props => props.theme.colors.accent};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  border: 2px solid ${props => props.theme.colors.border};
`;

const UserMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.5rem;
  width: 200px;
  background: #1b1f2d;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  z-index: 100;

  .info { padding: 0.75rem 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.05); }
  .name { font-size: 0.875rem; font-weight: 700; color: white; display: block; }
  .email { font-size: 11px; color: #64748b; }
  
  button {
    width: 100%;
    padding: 0.75rem 1rem;
    background: transparent;
    border: none;
    text-align: left;
    color: #94a3b8;
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    &:hover { background: rgba(255, 255, 255, 0.05); color: white; }
    &.logout { color: #f87171; &:hover { background: rgba(248, 113, 113, 0.1); } }
  }
`;

import { useAuth } from '../context/AuthContext';
import { getInitials } from '../utils/auth';


const Header = () => {
  const { scenario, setScenario, triggerRun } = useScenario();
  const [isRunning, setIsRunning] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { profile, logout } = useAuth();
  const navigate = useNavigate();

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      triggerRun();
    }, 2000);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const colors = {
    baseline: '#3b82f6',
    stressed: '#f59e0b',
    accel: '#10b981'
  };

  const initials = profile ? getInitials(`${profile.first_name} ${profile.last_name}`) : '??';

  return (
    <HeaderContainer>
      <DropdownButton>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: colors[scenario] }}></span>
        FIBRA MX — Alpha
        <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#64748b' }}>expand_more</span>
      </DropdownButton>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <ScenarioToggle>
          <ScenarioButton active={scenario === 'baseline'} onClick={() => setScenario('baseline')}>Baseline</ScenarioButton>
          <ScenarioButton active={scenario === 'stressed'} onClick={() => setScenario('stressed')}>Stressed</ScenarioButton>
          <ScenarioButton active={scenario === 'accel'} onClick={() => setScenario('accel')}>Accelerated</ScenarioButton>
        </ScenarioToggle>

        <Badge color={colors[scenario]}>
          {scenario.charAt(0).toUpperCase() + scenario.slice(1)}
        </Badge>

        <DropdownButton>
          <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#64748b' }}>calendar_month</span>
          Q1 2026
          <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#64748b' }}>expand_more</span>
        </DropdownButton>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <RunButton onClick={handleRun} className={isRunning ? 'running' : ''} style={{ background: colors[scenario] }}>
          <span className="material-symbols-outlined">{isRunning ? 'autorenew' : 'play_circle'}</span>
          {isRunning ? 'Running...' : 'Run PARADOX'}
        </RunButton>

        <button style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', position: 'relative' }}>
          <span className="material-symbols-outlined">notifications</span>
          <span style={{ position: 'absolute', top: 0, right: 0, width: 8, height: 8, background: '#f43f5e', borderRadius: '50%', border: '2px solid #1b1f2d' }}></span>
        </button>

        <UserProfileWrapper>
          <UserProfile onClick={() => setShowUserMenu(!showUserMenu)}>
            <Avatar style={{ background: colors[scenario] }}>{initials}</Avatar>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'white' }}>{profile?.first_name || 'User'}</span>
            <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#64748b' }}>expand_more</span>
          </UserProfile>
          {showUserMenu && (
            <UserMenu onMouseLeave={() => setShowUserMenu(false)}>
              <div className="info">
                <span className="name">{profile?.first_name} {profile?.last_name}</span>
                <span className="email">{profile?.email || 'Authenticated'}</span>
              </div>
              <button><span className="material-symbols-outlined">person</span> Profile Settings</button>
              <button className="logout" onClick={handleLogout}><span className="material-symbols-outlined">logout</span> Sign Out</button>
            </UserMenu>
          )}
        </UserProfileWrapper>

        <button style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer' }}>
          <span className="material-symbols-outlined">dock_to_right</span>
        </button>
      </div>
    </HeaderContainer>
  );
};

export default Header;
