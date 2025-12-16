import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { UserDetails } from './components/UserDetails';
import { UsersPage } from './components/pages/UsersPage';
import { CreditsPage } from './components/pages/CreditsPage';
import { AnalyticsPage } from './components/pages/AnalyticsPage';
import { ReportsPage } from './components/pages/ReportsPage';
import { SecurityPage } from './components/pages/SecurityPage';
import { SettingsPage } from './components/pages/SettingsPage';

export type Page = 'dashboard' | 'users' | 'credits' | 'analytics' | 'reports' | 'security' | 'settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  const renderPage = () => {
    if (selectedUser) {
      return <UserDetails userId={selectedUser} onBack={() => setSelectedUser(null)} onNavigate={setCurrentPage} />;
    }

    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onUserSelect={setSelectedUser} onNavigate={setCurrentPage} />;
      case 'users':
        return <UsersPage onUserSelect={setSelectedUser} onNavigate={setCurrentPage} />;
      case 'credits':
        return <CreditsPage onNavigate={setCurrentPage} />;
      case 'analytics':
        return <AnalyticsPage onNavigate={setCurrentPage} />;
      case 'reports':
        return <ReportsPage onNavigate={setCurrentPage} />;
      case 'security':
        return <SecurityPage onNavigate={setCurrentPage} />;
      case 'settings':
        return <SettingsPage onNavigate={setCurrentPage} />;
      default:
        return <Dashboard onUserSelect={setSelectedUser} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="size-full bg-background">
      {renderPage()}
    </div>
  );
}