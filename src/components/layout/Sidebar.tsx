import React from 'react';
import { Clock, AlarmClock, Hourglass, Timer, Globe, Settings, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ActivePage } from '../../types';
import { getTimeUntilNextAlarm } from '../../utils/timeUtils';

export const Sidebar: React.FC = () => {
  const { activePage, setActivePage, alarms } = useApp();

  const navItems: { id: ActivePage; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Clock },
    { id: 'alarms', label: 'My Alarms', icon: AlarmClock },
    { id: 'timer', label: 'Timer', icon: Hourglass },
    { id: 'stopwatch', label: 'Stopwatch', icon: Timer },
    { id: 'worldclock', label: 'World Clock', icon: Globe },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Find next upcoming active alarm
  const activeAlarms = alarms.filter((a) => a.enabled);
  const nextAlarm = activeAlarms.length > 0 ? activeAlarms[0] : null;
  const timeUntilNext = nextAlarm ? getTimeUntilNextAlarm(nextAlarm) : null;

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 p-4 border-r border-white/10 glass-panel z-30">
      {/* Brand Logo */}
      <div className="flex items-center space-x-3 px-3 py-4 mb-4">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-blue-600 to-pink-500 p-0.5 shadow-lg shadow-purple-500/30 flex items-center justify-center">
          <div className="w-full h-full bg-[#081120] rounded-[14px] flex items-center justify-center">
            <AlarmClock className="w-5 h-5 text-purple-400 animate-pulse" />
          </div>
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-purple-200 to-blue-300 bg-clip-text text-transparent font-space">
            Aura
          </h1>
          <p className="text-[10px] text-purple-300/70 font-medium uppercase tracking-widest">
            Luxury Clock
          </p>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-300 cursor-pointer relative group ${
                isActive
                  ? 'text-white bg-gradient-to-r from-purple-600/30 via-blue-600/20 to-transparent border border-purple-500/30 shadow-lg shadow-purple-500/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-2 bottom-2 w-1 bg-gradient-to-b from-purple-500 to-pink-500 rounded-r-full shadow-glow" />
              )}
              <Icon
                className={`w-5 h-5 transition-all duration-300 ${
                  isActive ? 'text-purple-400 scale-110' : 'group-hover:text-purple-300'
                }`}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Next Alarm Card Widget */}
      {nextAlarm && (
        <div className="mt-auto p-4 rounded-2xl glass-card border border-purple-500/20 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-purple-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Next Alarm
            </span>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-full border border-white/5">
              {timeUntilNext}
            </span>
          </div>
          <p className="text-2xl font-bold text-white font-space tracking-tight">{nextAlarm.time}</p>
          <p className="text-xs text-slate-300 truncate mt-0.5">{nextAlarm.name}</p>
        </div>
      )}
    </aside>
  );
};
