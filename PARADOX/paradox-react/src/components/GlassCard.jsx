// src/components/GlassCard.jsx
import styled from 'styled-components';

const GlassCard = styled.div`
  background: ${props => props.theme.glass.background};
  backdrop-filter: blur(${props => props.theme.glass.blur});
  border: ${props => props.theme.glass.border};
  border-radius: 16px;
  box-shadow: ${props => props.theme.glass.shadow};
  padding: ${props => props.padding || '1.25rem'};
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 40px 0 rgba(0, 0, 0, 0.45);
  }
`;

export default GlassCard;
