import React from 'react';
import { DigitalClock } from '../components/common/DigitalClock';
import { AnalogClock } from '../components/common/AnalogClock';
import { useApp } from '../context/AppContext';
import { AlarmCard } from '../components/alarm/AlarmCard';
import { CityClockCard } from '../components/worldclock/CityClockCard';
import { AlarmClock, Globe, Plus, Sparkles, ShieldCheck, ChevronRight } from 'lucide-react';
import { getTimeUntilNextAlarm } from '../utils/timeUtils';

export const DashboardPage: React.FC = () => {
  const { currentTime, alarms, cities, openAddAlarmModal, setActivePage, settings, searchQuery } = useApp();

  // Filter active alarms
  const activeAlarms = alarms.filter((a) => a.enabled);
  const nextAlarm = activeAlarms.length > 0 ? activeAlarms[0] : null;
  const timeUntilNext = nextAlarm ? getTimeUntilNextAlarm(nextAlarm) : null;

  // Filtered alarms if search query entered
  const displayedAlarms = searchQuery
    ? alarms.filter(
        (a) =>
          a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.time.includes(searchQuery)
      )
    : alarms.slice(0, 3); // show top 3 on dashboard

  return (
    <div className="space-y-8 pb-12">
      {/* Main Glass Hero Card: Digital + Analog Clock */}
      <div className="glass-card rounded-[36px] p-6 sm:p-10 border border-white/15 shadow-2xl relative overflow-hidden bg-gradient-to-br from-purple-900/20 via-slate-900/60 to-blue-900/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          {/* Left: Digital Clock & Upcoming Alarm Banner */}
          <div className="flex-1 w-full text-center sm:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold text-purple-300 border border-purple-500/30 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Live Clock Engine</span>
            </div>

            <DigitalClock date={currentTime} use24Hour={settings.use24Hour} />

            {/* Next Upcoming Alarm Highlight */}
            {nextAlarm ? (
              <div className="mt-6 p-4 rounded-2xl glass-panel border border-purple-500/30 flex items-center justify-between max-w-md">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300">
                    <AlarmClock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-purple-300 uppercase tracking-wider">
                      Next Alarm
                    </p>
                    <p className="text-base font-bold text-white font-space">
                      {nextAlarm.time} — <span className="font-poppins font-normal text-slate-300">{nextAlarm.name}</span>
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-purple-200 bg-purple-500/20 px-3 py-1 rounded-full border border-purple-500/30">
                  {timeUntilNext}
                </span>
              </div>
            ) : (
              <div className="mt-6 p-4 rounded-2xl glass-panel border border-white/10 flex items-center justify-between max-w-md">
                <span className="text-xs text-slate-400">No active alarms set</span>
                <button
                  onClick={() => openAddAlarmModal()}
                  className="text-xs font-bold text-purple-400 hover:underline"
                >
                  + Add One Now
                </button>
              </div>
            )}
          </div>

          {/* Right: Glowing Analog Clock */}
          <div className="flex-shrink-0">
            <AnalogClock date={currentTime} size={220} />
          </div>
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-3xl p-5 border border-white/10 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300">
            <AlarmClock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold font-space text-white">{activeAlarms.length}</p>
            <p className="text-xs text-slate-400">Active Alarms</p>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-5 border border-white/10 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-300">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold font-space text-white">{cities.length}</p>
            <p className="text-xs text-slate-400">World Clock Cities</p>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-5 border border-white/10 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold font-space text-white">Active</p>
            <p className="text-xs text-slate-400">Audio & Notifications</p>
          </div>
        </div>
      </div>

      {/* Alarms Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h3 className="text-xl font-bold text-white font-space">My Alarms</h3>
            <span className="text-xs font-semibold text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded-full">
              {alarms.length}
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => openAddAlarmModal()}
              className="text-xs font-bold text-purple-400 hover:text-purple-300 transition flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Alarm</span>
            </button>
            <button
              onClick={() => setActivePage('alarms')}
              className="text-xs font-bold text-slate-400 hover:text-white transition flex items-center space-x-1"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Alarm Cards Grid */}
        {displayedAlarms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedAlarms.map((alarm) => (
              <AlarmCard key={alarm.id} alarm={alarm} />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-3xl glass-card text-center text-slate-400 border border-white/10">
            <p className="text-sm font-medium">No alarms found</p>
            <button
              onClick={() => openAddAlarmModal()}
              className="mt-3 px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold shadow-lg"
            >
              + Create Alarm
            </button>
          </div>
        )}
      </div>

      {/* World Clock Section */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white font-space">World Clock Preview</h3>
          <button
            onClick={() => setActivePage('worldclock')}
            className="text-xs font-bold text-slate-400 hover:text-white transition flex items-center space-x-1"
          >
            <span>Manage Cities</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cities.slice(0, 3).map((city) => (
            <CityClockCard key={city.id} city={city} />
          ))}
        </div>
      </div>
    </div>
  );
};
