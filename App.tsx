import React, { useState } from 'react';
import { AppView } from './types';
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';
import SendMoney from './components/SendMoney';
import Transactions from './components/Transactions';
import AiAssistant from './components/AiAssistant';
import ReceiveMoney from './components/ReceiveMoney';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard onChangeView={setCurrentView} />;
      case AppView.SEND:
        return <SendMoney onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.RECEIVE:
        return <ReceiveMoney onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.HISTORY:
        return <Transactions />;
      case AppView.ASSISTANT:
        return <AiAssistant />;
      default:
        return <Dashboard onChangeView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans selection:bg-indigo-100">
      {/* Max-width wrapper for desktop centered view ensuring mobile-app feel */}
      <div className="max-w-md mx-auto min-h-screen bg-slate-50 shadow-2xl relative overflow-hidden">
        
        {/* Status Bar Simulation (Top padding) */}
        <div className="h-safe-top w-full bg-slate-50"></div>

        {/* Main Content Area */}
        <main className="px-6 pt-6 h-screen overflow-y-auto no-scrollbar">
          {renderView()}
        </main>

        {/* Bottom Navigation (Hidden on full screens like Scanner/Receive to reduce clutter, but keeping standard nav for now) */}
        {currentView !== AppView.RECEIVE && (
            <BottomNav currentView={currentView} onChangeView={setCurrentView} />
        )}
      </div>
    </div>
  );
};

export default App;