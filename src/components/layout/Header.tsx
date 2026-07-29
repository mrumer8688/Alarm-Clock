import React from 'react';
import { Search, Plus, Bell, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getGreeting } from '../../utils/timeUtils';

export const Header: React.FC = () => {
  const {
    currentTime,
    settings,
    searchQuery,
    setSearchQuery,
    openAddAlarmModal,
    activePage,
    setActivePage,
  } = useApp();

  const greeting = getGreeting(currentTime, settings.userName);

  return (
    <header className="sticky top-0 z-20 px-4 sm:px-8 py-4 glass-panel border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Greeting & Subtitle */}
      <div className="flex items-center space-x-3 w-full sm:w-auto">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            {greeting}
          </h2>
          <p className="text-xs text-slate-400">
            {currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
        {/* Search Bar */}
        {(activePage === 'alarms' || activePage === 'worldclock' || activePage === 'dashboard') && (
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activePage === 'worldclock'
                  ? 'Search cities or timezones...'
                  : 'Search alarms...'
              }
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl glass-input placeholder:text-slate-500"
            />
          </div>
        )}

        {/* Quick Add Alarm Button */}
        <button
          onClick={() => openAddAlarmModal()}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-medium text-xs sm:text-sm shadow-lg shadow-purple-500/25 flex items-center space-x-2 transition-all transform hover:scale-[1.02] cursor-pointer flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Alarm</span>
          <span className="sm:hidden">Add</span>
        </button>

        {/* Notification Bell / Quick Settings Shortcut */}
        <button
          onClick={() => setActivePage('settings')}
          className="p-2.5 rounded-xl glass-card hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer relative"
          title="Settings"
        >
          <Bell className="w-4 h-4 text-purple-300" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-purple-500 animate-ping" />
        </button>

        {/* User Avatar */}
        <div
          onClick={() => setActivePage('settings')}
          className="flex items-center space-x-2 p-1 pl-1 pr-3 rounded-full glass-pill border border-white/10 cursor-pointer hover:border-purple-500/30 transition"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center font-bold text-xs text-white shadow-md">
            {settings.userName.charAt(0).toUpperCase()}
          </div>
          <span className="text-xs font-semibold text-slate-200 hidden md:inline truncate max-w-[80px]">
            {settings.userName}
          </span>
        </div>
      </div>
    </header>
  );
};
