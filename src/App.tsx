import { useState } from 'react';
import type { User, ModulePage } from './types';
import LoginPage from './pages/LoginPage';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import VehiclesPage from './pages/VehiclesPage';
import MigrationPage from './pages/MigrationPage';
import SAGPage from './pages/SAGPage';
import RiskAnalysisPage from './pages/RiskAnalysisPage';
import StayMonitoringPage from './pages/StayMonitoringPage';
import ReportsPage from './pages/ReportsPage';
import SupportPage from './pages/SupportPage';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<ModulePage>('dashboard');

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('dashboard');
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage onNavigate={setCurrentPage} />;
      case 'vehicles':
        return <VehiclesPage />;
      case 'migration':
        return <MigrationPage />;
      case 'sag':
        return <SAGPage />;
      case 'risk':
        return <RiskAnalysisPage />;
      case 'stay':
        return <StayMonitoringPage />;
      case 'reports':
        return <ReportsPage />;
      case 'support':
        return <SupportPage />;
      default:
        return <DashboardPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <Layout
      user={user}
      currentPage={currentPage}
      onNavigate={setCurrentPage}
      onLogout={handleLogout}
    >
      {renderPage()}
    </Layout>
  );
}
