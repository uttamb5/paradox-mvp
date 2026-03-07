// src/components/Table.jsx
import React from 'react';
import styled from 'styled-components';

export const TableContainer = styled.div`
  width: 100%;
  overflow-x: auto;
  background: ${props => props.theme.glass.background};
  backdrop-filter: blur(${props => props.theme.glass.blur});
  border: ${props => props.theme.glass.border};
  border-radius: 16px;
  box-shadow: ${props => props.theme.glass.shadow};
`;

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
`;

export const THead = styled.thead`
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid ${props => props.theme.colors.border};
`;

export const TH = styled.th`
  padding: 1rem 1.5rem;
  font-size: 0.65rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${props => props.theme.colors.textMuted};
`;

export const TD = styled.td`
  padding: 1rem 1.5rem;
  font-size: 0.875rem;
  border-bottom: 1px solid ${props => props.theme.colors.border};
  color: ${props => props.theme.colors.text};
`;

export const TRow = styled.tr`
  transition: background 0.2s;
  &:last-child ${TD} { border-bottom: none; }
  &:hover { background: rgba(255, 255, 255, 0.03); }
`;
