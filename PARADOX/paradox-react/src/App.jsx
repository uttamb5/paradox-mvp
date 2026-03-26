// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme, GlobalStyles } from './design/Theme';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './context/AuthContext';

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
import LandingPage from './pages/LandingPage/LandingPage';

import { OnboardingProvider } from './context/OnboardingContext';
import { ScenarioProvider } from './context/ScenarioContext';


// Onboarding Pages
import RoleSelection from './pages/RoleSelection';
import FibraExecScreen1 from './pages/onboarding/fibra-exec/FibraOnboardingScreen1';
import FibraExecScreen2 from './pages/onboarding/fibra-exec/FibraOnboardingScreen2';
import FibraExecScreen3 from './pages/onboarding/fibra-exec/FibraOnboardingScreen3';
import FibraExecScreen4 from './pages/onboarding/fibra-exec/FibraOnboardingScreen4';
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
  const { user, loading } = useAuth();

  if (loading) return null; // Or a loading spinner

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <OnboardingProvider>
        <Router>
          <Routes>
            {/* Public Routes - Restored Theme */}
            <Route path="/" element={<ThemeProvider theme={theme}><GlobalStyles /><LandingPage /></ThemeProvider>} />
            <Route path="/login" element={<ThemeProvider theme={theme}><GlobalStyles /><Login /></ThemeProvider>} />
            <Route path="/signup" element={<ThemeProvider theme={theme}><GlobalStyles /><Signup /></ThemeProvider>} />
            <Route path="/recovery" element={<ThemeProvider theme={theme}><GlobalStyles /><Recovery /></ThemeProvider>} />

            {/* Onboarding Flow (Full Screen - Isolated from Styled Components GlobalStyles) */}
            <Route path="/onboarding/fibra-exec/step-1" element={<FibraExecScreen1 />} />
            <Route path="/onboarding/fibra-exec/step-2" element={<FibraExecScreen2 />} />
            <Route path="/onboarding/fibra-exec/step-3" element={<FibraExecScreen3 />} />
            <Route path="/onboarding/fibra-exec/step-4" element={<FibraExecScreen4 />} />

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
            <Route element={<RequireAuth><ThemeProvider theme={theme}><GlobalStyles /><ScenarioProvider><Layout /></ScenarioProvider></ThemeProvider></RequireAuth>}>
              <Route path="/launchpad" element={<Launchpad />} />
              <Route path="/onboarding/select-role" element={<RoleSelection />} />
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
    </AuthProvider>
  );
}

export default App;

