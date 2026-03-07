// src/design/Theme.js
import { createGlobalStyle } from 'styled-components';

export const theme = {
  colors: {
    primary: '#0f1729',
    accent: '#3b82f6',
    baseline: '#3b82f6',
    stressed: '#f59e0b',
    accel: '#10b981',
    background: '#10131c',
    surface: '#1b1f2d',
    border: '#252a3a',
    text: '#f1f5f9',
    textMuted: '#94a3b8',
    bgDark: '#0f172a',
  },
  glass: {
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    blur: '12px',
    shadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
  },
  transitions: {
    default: 'all 0.3s ease',
  }
};

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Inter', sans-serif;
    background-color: ${theme.colors.background};
    color: ${theme.colors.text};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    min-height: 100vh;
  }

  #root {
    height: 100%;
  }

  .material-symbols-outlined {
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    vertical-align: middle;
  }

  /* Utility Classes for Onboarding Module */
  .glass-card {
    background: rgba(255, 255, 255, 0.03) !important;
    backdrop-filter: blur(20px) !important;
    border: 1px solid rgba(255, 255, 255, 0.05) !important;
    border-radius: 24px !important;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5) !important;
  }

  .onboarding-input {
    width: 100% !important;
    background: rgba(255, 255, 255, 0.03) !important;
    border: 1px solid rgba(255, 255, 255, 0.05) !important;
    border-radius: 12px !important;
    padding: 0.75rem 1rem !important;
    color: white !important;
    font-size: 0.875rem !important;
    transition: all 0.2s !important;
    outline: none !important;
    
    &:focus {
      border-color: ${theme.colors.accent}80 !important;
      box-shadow: 0 0 0 4px ${theme.colors.accent}15 !important;
    }

    &::placeholder {
      color: #475569 !important;
    }
  }

  select.onboarding-input {
    appearance: none !important;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23475569'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E") !important;
    background-repeat: no-repeat !important;
    background-position: right 1rem center !important;
    background-size: 1rem !important;
    padding-right: 2.5rem !important;

    option {
      background: #1e293b !important;
      color: white !important;
    }
  }

  .btn-primary {
    background: ${theme.colors.accent} !important;
    color: white !important;
    padding: 0.875rem 2rem !important;
    border-radius: 12px !important;
    font-weight: 700 !important;
    font-size: 0.875rem !important;
    border: none !important;
    cursor: pointer !important;
    transition: all 0.2s !important;
    box-shadow: 0 4px 12px ${theme.colors.accent}40 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;

    &:hover:not(:disabled) {
      transform: translateY(-1px) !important;
      filter: brightness(1.1) !important;
    }

    &:disabled {
      opacity: 0.5 !important;
      cursor: not-allowed !important;
    }
  }

  .btn-secondary {
    background: rgba(255, 255, 255, 0.03) !important;
    border: 1px solid rgba(255, 255, 255, 0.05) !important;
    color: #94a3b8 !important;
    padding: 0.875rem 1.5rem !important;
    border-radius: 12px !important;
    font-weight: 700 !important;
    font-size: 0.875rem !important;
    cursor: pointer !important;
    transition: all 0.2s !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;

    &:hover {
      background: rgba(255, 255, 255, 0.05) !important;
      color: white !important;
      border-color: rgba(255, 255, 255, 0.1) !important;
    }
  }

  /* Tailwind shims removed to avoid conflict with Tailwind v4 */

  @media (min-width: 768px) {
    .md\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .md\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .md\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }

  /* Scrollbar */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background: ${theme.colors.border};
    border-radius: 10px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: ${theme.colors.accent};
  }
`;
