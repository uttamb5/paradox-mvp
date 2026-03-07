// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme, GlobalStyles } from './design/Theme';
import Layout from './components/Layout';
import { paradoxGetSession } from './utils/auth';

// Pages
import PortfolioAnalysisDashboard from './pages/PortfolioAnalysisDashboard';
import FinancialMetricsDashboard from './pages/FinancialMetricsDashboard';
import ComplianceDashboard from './pages/ComplianceDashboard';
import ESGDashboard from './pages/ESGDashboard';
import Overview from './pages/Overview';
import RiskManagementDashboard from './pages/RiskManagementDashboard';
import Launchpad from './pages/Launchpad';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Recovery from './pages/Recovery';

import { OnboardingProvider } from './context/OnboardingContext';

// Onboarding Pages
import RoleSelection from './pages/RoleSelection';
import FibraExecScreen1 from './pages/onboarding/fibra-exec/FibraOnboardingScreen1';
import FibraExecScreen2 from './pages/onboarding/fibra-exec/FibraOnboardingScreen2';
import FibraExecScreen3 from './pages/onboarding/fibra-exec/FibraOnboardingScreen3';
import FibraExecScreen4 from './pages/onboarding/fibra-exec/FibraOnboardingScreen4';
import FibraExecScreen5 from './pages/onboarding/fibra-exec/FibraOnboardingScreen5';
import FibraExecScreen6 from './pages/onboarding/fibra-exec/FibraOnboardingScreen6';
import FibraExecScreen7 from './pages/onboarding/fibra-exec/FibraOnboardingScreen7';
import FibraExecScreen8 from './pages/onboarding/fibra-exec/FibraOnboardingScreen8';
import RegulatorScreen1 from './pages/onboarding/regulator/RegulatorOnboardingScreen1';
import RegulatorScreen2 from './pages/onboarding/regulator/RegulatorOnboardingScreen2';
import RegulatorScreen3 from './pages/onboarding/regulator/RegulatorOnboardingScreen3';
import RegulatorScreen4 from './pages/onboarding/regulator/RegulatorOnboardingScreen4';
import RegulatorScreen5 from './pages/onboarding/regulator/RegulatorOnboardingScreen5';
import RegulatorScreen6 from './pages/onboarding/regulator/RegulatorOnboardingScreen6';
import RegulatorScreen7 from './pages/onboarding/regulator/RegulatorOnboardingScreen7';
import RegulatorScreen8 from './pages/onboarding/regulator/RegulatorOnboardingScreen8';
import RegulatorScreen9 from './pages/onboarding/regulator/RegulatorOnboardingScreen9';

const RequireAuth = ({ children }) => {
  const session = paradoxGetSession();
  if (!session) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <OnboardingProvider>
      <Router>
        <Routes>
          {/* Public Routes - Restored Theme */}
          <Route path="/login" element={<ThemeProvider theme={theme}><GlobalStyles /><Login /></ThemeProvider>} />
          <Route path="/signup" element={<ThemeProvider theme={theme}><GlobalStyles /><Signup /></ThemeProvider>} />
          <Route path="/recovery" element={<ThemeProvider theme={theme}><GlobalStyles /><Recovery /></ThemeProvider>} />

          {/* Onboarding Flow (Full Screen - Isolated from Styled Components GlobalStyles) */}
          <Route path="/onboarding/select-role" element={<RoleSelection />} />
          <Route path="/onboarding/fibra-exec/step-1" element={<FibraExecScreen1 />} />
          <Route path="/onboarding/fibra-exec/step-2" element={<FibraExecScreen2 />} />
          <Route path="/onboarding/fibra-exec/step-3" element={<FibraExecScreen3 />} />
          <Route path="/onboarding/fibra-exec/step-4" element={<FibraExecScreen4 />} />
          <Route path="/onboarding/fibra-exec/step-5" element={<FibraExecScreen5 />} />
          <Route path="/onboarding/fibra-exec/step-6" element={<FibraExecScreen6 />} />
          <Route path="/onboarding/fibra-exec/step-7" element={<FibraExecScreen7 />} />
          <Route path="/onboarding/fibra-exec/step-8" element={<FibraExecScreen8 />} />

          <Route path="/onboarding/regulator/step-1" element={<RegulatorScreen1 />} />
          <Route path="/onboarding/regulator/step-2" element={<RegulatorScreen2 />} />
          <Route path="/onboarding/regulator/step-3" element={<RegulatorScreen3 />} />
          <Route path="/onboarding/regulator/step-4" element={<RegulatorScreen4 />} />
          <Route path="/onboarding/regulator/step-5" element={<RegulatorScreen5 />} />
          <Route path="/onboarding/regulator/step-6" element={<RegulatorScreen6 />} />
          <Route path="/onboarding/regulator/step-7" element={<RegulatorScreen7 />} />
          <Route path="/onboarding/regulator/step-8" element={<RegulatorScreen8 />} />
          <Route path="/onboarding/regulator/step-9" element={<RegulatorScreen9 />} />

          {/* Dashboard Routes (With Layout and Theme - RESTORED) */}
          <Route element={<RequireAuth><ThemeProvider theme={theme}><GlobalStyles /><Layout /></ThemeProvider></RequireAuth>}>
            <Route path="/launchpad" element={<Launchpad />} />
            <Route path="/" element={<Navigate to="/launchpad" replace />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/financial-metrics" element={<FinancialMetricsDashboard />} />
            <Route path="/portfolio-analysis" element={<PortfolioAnalysisDashboard />} />
            <Route path="/risk-management" element={<RiskManagementDashboard />} />
            <Route path="/compliance" element={<ComplianceDashboard />} />
            <Route path="/esg" element={<ESGDashboard />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/launchpad" replace />} />
        </Routes>
      </Router>
    </OnboardingProvider>
  );
}

export default App;
