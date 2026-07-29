import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AlarmCard } from '../components/alarm/AlarmCard';
import { Plus, Bell, Search, Filter } from 'lucide-react';

export const AlarmPage: React.FC = () => {
  const { alarms, openAddAlarmModal, searchQuery, setSearchQuery } = useApp();
  const [filterTab, setFilterTab] = useState<'all' | 'active' | 'inactive'>('all');

  const filteredAlarms = alarms.filter((alarm) => {
    // Tab filter
    if (filterTab === 'active' && !alarm.enabled) return false;
    if (filterTab === 'inactive' && alarm.enabled) return false;

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const nameMatch = alarm.name.toLowerCase().includes(q);
      const timeMatch = alarm.time.includes(q);
      return nameMatch || timeMatch;
    }

    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-space">My Alarms</h2>
          <p className="text-xs text-slate-400 mt-1">
            Manage your daily wake-up schedules, study reminders, and custom audio alarms.
          </p>
        </div>

        <button
          onClick={() => openAddAlarmModal()}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-purple-500/30 flex items-center space-x-2 transition transform hover:scale-105 cursor-pointer flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Alarm</span>
        </button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-card p-3 rounded-2xl border border-white/10">
        {/* Filter Tabs */}
        <div className="flex items-center space-x-1.5 w-full sm:w-auto">
          {(['all', 'active', 'inactive'] as const).map((tab) => {
            const count =
              tab === 'all'
                ? alarms.length
                : tab === 'active'
                ? alarms.filter((a) => a.enabled).length
                : alarms.filter((a) => !a.enabled).length;

            return (
              <button
                key={tab}
                onClick={() => setFilterTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition cursor-pointer flex items-center space-x-1.5 ${
                  filterTab === tab
                    ? 'bg-purple-600 text-white border border-purple-400 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{tab}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/30 font-mono">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by label or time..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl glass-input placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Alarms Cards Grid */}
      {filteredAlarms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAlarms.map((alarm) => (
            <AlarmCard key={alarm.id} alarm={alarm} />
          ))}
        </div>
      ) : (
        <div className="py-16 px-6 glass-card rounded-3xl text-center border border-white/10 max-w-md mx-auto my-8">
          <div className="w-16 h-16 rounded-3xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-4 text-purple-400">
            <Bell className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white font-space">No Alarms Found</h3>
          <p className="text-xs text-slate-400 mt-1 mb-6">
            {searchQuery
              ? `No alarms matched "${searchQuery}"`
              : filterTab !== 'all'
              ? `No ${filterTab} alarms in your list.`
              : 'You have not set any alarms yet.'}
          </p>
          <button
            onClick={() => openAddAlarmModal()}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-xs shadow-lg shadow-purple-500/30 cursor-pointer"
          >
            + Add New Alarm
          </button>
        </div>
      )}
    </div>
  );
};
