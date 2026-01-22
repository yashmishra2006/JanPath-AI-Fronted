import React, { useState } from 'react';
import { ViewState } from './types';
import { Layout } from './components/Layout';
import { Dashboard } from './views/Dashboard';
import { Directory } from './views/Directory';
import { Navigator } from './views/Navigator';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'directory':
        return <Directory />;
      case 'navigator':
        return <Navigator />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

export default App;