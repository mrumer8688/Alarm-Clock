import React from 'react';
import { Clock, AlarmClock, Hourglass, Timer, Globe, Settings } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ActivePage } from '../../types';

export const MobileNav: React.FC = () => {
  const { activePage, setActivePage } = useApp();

  const navItems: { id: ActivePage; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Clock', icon: Clock },
    { id: 'alarms', label: 'Alarms', icon: AlarmClock },
    { id: 'timer', label: 'Timer', icon: Hourglass },
    { id: 'stopwatch', label: 'Stopwatch', icon: Timer },
    { id: 'worldclock', label: 'World', icon: Globe },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40">
      <nav className="glass-panel rounded-3xl p-2 border border-white/15 shadow-2xl shadow-purple-950/50 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'text-purple-300 bg-purple-500/20 border border-purple-500/30 shadow-lg shadow-purple-500/20 scale-105'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-purple-300' : ''}`} />
              <span className="text-[10px] font-medium mt-1 tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
