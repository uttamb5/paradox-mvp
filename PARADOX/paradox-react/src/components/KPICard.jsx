// src/components/KPICard.jsx
import React from 'react';
import styled from 'styled-components';
import GlassCard from './GlassCard';

const CardTitle = styled.p`
  text-transform: uppercase;
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  color: ${props => props.theme.colors.textMuted};
  margin-bottom: 0.5rem;
`;

const CardValueRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
`;

const Value = styled.h3`
  font-size: 1.5rem;
  font-weight: 900;
  color: white;
  margin: 0;
`;

const Trend = styled.span`
  font-size: 0.75rem;
  font-weight: 900;
  display: flex;
  align-items: center;
  gap: 2px;
  color: ${props => props.status === 'up' ? '#10b981' : props.status === 'down' ? '#ef4444' : '#f59e0b'};
`;

const KPICard = ({ title, value, trend, status, label, color }) => (
    <GlassCard>
        <CardTitle>{title}</CardTitle>
        <CardValueRow>
            <Value>{value}</Value>
            <Trend status={status}>
                <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>
                    {status === 'up' ? 'trending_up' : status === 'down' ? 'trending_down' : 'horizontal_rule'}
                </span>
                {trend}
            </Trend>
        </CardValueRow>
        {label && (
            <p style={{ fontSize: '10px', color: color || '#94a3b8', fontWeight: 800, marginTop: '8px', textTransform: 'uppercase' }}>
                {label}
            </p>
        )}
    </GlassCard>
);

export default KPICard;
