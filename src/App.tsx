import { useState } from 'react';
import type { User, ModulePage } from './types';
import LoginPage from './pages/LoginPage';
import Layout, { hasAccess, AccessDenied } from './components/Layout';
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
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('dashboard');
  };

  const handleNavigate = (page: ModulePage) => {
    setCurrentPage(page);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderPage = () => {
    if (!hasAccess(user.role, currentPage)) {
      return <AccessDenied role={user.role} onNavigate={handleNavigate} />;
    }

    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigate} />;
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
        return <DashboardPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout
      user={user}
      currentPage={currentPage}
      onNavigate={handleNavigate}
      onLogout={handleLogout}
    >
      {renderPage()}
    </Layout>
  );
}
