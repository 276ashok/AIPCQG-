import React, { useState, useMemo } from 'react';
import { 
  ViewType, 
  UserRole, 
  OperationalMode, 
  IssueDetail 
} from './types';
import { MOCK_DATA } from './constants/mockData';

// Layout Components
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';

// View Components
import { DashboardView } from './components/modules/dashboard/DashboardView';
import { SchedulingView } from './components/modules/scheduling/SchedulingView';
import { RegressionView } from './components/modules/regression/RegressionView';
import { DiscoveryView } from './components/modules/discovery/DiscoveryView';
import { UsersView } from './components/modules/users/UsersView';
import { SettingsView } from './components/modules/settings/SettingsView';
import { SecurityView } from './components/modules/security/SecurityView';
import { PerformanceView } from './components/modules/performance/PerformanceView';
import { AccessibilityView } from './components/modules/accessibility/AccessibilityView';
import { ReportingAnalyticsView } from './components/modules/reporting/ReportingAnalyticsView';

// Modal Components
import { IssueDetailModal } from './components/modals/IssueDetailModal';
import { UrlIssuesModal } from './components/modals/UrlIssuesModal';

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [userRole, setUserRole] = useState<UserRole>('Admin');
  const [opMode, setOpMode] = useState<OperationalMode>('Validated');
  const [selectedClient, setSelectedClient] = useState('Acme Corp');
  const [selectedWebsite, setSelectedWebsite] = useState('vanguard-app.com');
  const [selectedEnv, setSelectedEnv] = useState('Production');

  const [filterSeverity, setFilterSeverity] = useState<'All' | 'High+'>('All');
  const [viewMode, setViewMode] = useState<'list' | 'card'>('list');
  const [urlSearch, setUrlSearch] = useState('');
  const [selectedIssue, setSelectedIssue] = useState<IssueDetail | null>(null);
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);

  const filteredIssues = useMemo(() => {
    if (filterSeverity === 'All') return MOCK_DATA.issues;
    return MOCK_DATA.issues.filter(i => i.severity === 'Critical' || i.severity === 'High');
  }, [filterSeverity]);

  const filteredUrlAnalysis = useMemo(() => {
    if (!urlSearch) return MOCK_DATA.urlAnalysis;
    return MOCK_DATA.urlAnalysis.filter(item => 
      item.url.toLowerCase().includes(urlSearch.toLowerCase())
    );
  }, [urlSearch]);

  const handlePrint = () => {
    window.print();
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <DashboardView 
            filterSeverity={filterSeverity}
            setFilterSeverity={setFilterSeverity}
            viewMode={viewMode}
            setViewMode={setViewMode}
            urlSearch={urlSearch}
            setUrlSearch={setUrlSearch}
            filteredIssues={filteredIssues}
            filteredUrlAnalysis={filteredUrlAnalysis}
            setSelectedIssue={setSelectedIssue}
            setSelectedUrl={setSelectedUrl}
            handlePrint={handlePrint}
          />
        );
      case 'scheduling':
        return <SchedulingView />;
      case 'regression':
        return <RegressionView />;
      case 'discovery':
        return <DiscoveryView />;
      case 'users':
        return <UsersView />;
      case 'settings':
        return <SettingsView />;
      case 'security':
        return <SecurityView />;
      case 'performance':
        return <PerformanceView />;
      case 'accessibility':
        return <AccessibilityView />;
      case 'reporting':
        return <ReportingAnalyticsView />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        userRole={userRole} 
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar 
          selectedClient={selectedClient}
          setSelectedClient={setSelectedClient}
          selectedWebsite={selectedWebsite}
          setSelectedWebsite={setSelectedWebsite}
          selectedEnv={selectedEnv}
          setSelectedEnv={setSelectedEnv}
          opMode={opMode}
          setOpMode={setOpMode}
          userRole={userRole}
          setUserRole={setUserRole}
        />

        {/* View Content */}
        <main className="flex-1 overflow-y-auto p-8 no-print">
          {renderView()}
        </main>
      </div>

      {/* Modals */}
      <IssueDetailModal 
        issue={selectedIssue} 
        onClose={() => setSelectedIssue(null)} 
      />

      <UrlIssuesModal 
        url={selectedUrl}
        issues={filteredIssues}
        onClose={() => setSelectedUrl(null)}
        onSelectIssue={(issue) => {
          setSelectedIssue(issue);
          setSelectedUrl(null);
        }}
      />
    </div>
  );
}
