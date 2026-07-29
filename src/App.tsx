import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ParticleCanvas } from './components/background/ParticleCanvas';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { MobileNav } from './components/layout/MobileNav';
import { AddAlarmModal } from './components/alarm/AddAlarmModal';
import { AlarmRingScreen } from './components/alarm/AlarmRingScreen';
import { ToastContainer } from './components/common/Toast';

import { DashboardPage } from './pages/DashboardPage';
import { AlarmPage } from './pages/AlarmPage';
import { TimerPage } from './pages/TimerPage';
import { StopwatchPage } from './pages/StopwatchPage';
import { WorldClockPage } from './pages/WorldClockPage';
import { SettingsPage } from './pages/SettingsPage';

const MainLayout: React.FC = () => {
  const { activePage, settings } = useApp();

  const renderActivePage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'alarms':
        return <AlarmPage />;
      case 'timer':
        return <TimerPage />;
      case 'stopwatch':
        return <StopwatchPage />;
      case 'worldclock':
        return <WorldClockPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#081120] text-slate-100 flex relative overflow-x-hidden">
      {/* Dynamic Animated Particles Canvas */}
      <ParticleCanvas themeGlow={settings.themeGlow} />

      {/* Desktop Vertical Glass Sidebar */}
      <Sidebar />

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10 pb-20 lg:pb-0">
        <Header />

        <main className="flex-1 px-4 sm:px-8 py-6 max-w-7xl w-full mx-auto">
          {renderActivePage()}
        </main>
      </div>

      {/* Mobile Glass Navigation */}
      <MobileNav />

      {/* Modals & Full Screen Overlays */}
      <AddAlarmModal />
      <AlarmRingScreen />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
