import React from 'react';
import { Alarm } from '../../types';
import { DAYS_SHORT } from '../../constants';
import { formatTimeDisplay, getTimeUntilNextAlarm } from '../../utils/timeUtils';
import { ToggleSwitch } from '../common/ToggleSwitch';
import { useApp } from '../../context/AppContext';
import { Bell, Edit3, Trash2, Play, Volume2, Repeat, Clock, ShieldCheck } from 'lucide-react';
import { audioService } from '../../services/audioService';

interface AlarmCardProps {
  alarm: Alarm;
}

export const AlarmCard: React.FC<AlarmCardProps> = ({ alarm }) => {
  const { toggleAlarm, deleteAlarm, openAddAlarmModal, settings, showToast } = useApp();

  const { mainTime, ampm } = formatTimeDisplay(alarm.time, settings.use24Hour);
  const timeUntilNext = getTimeUntilNextAlarm(alarm);

  // Color mapping
  const colorGradients: Record<string, string> = {
    purple: 'from-purple-500/20 via-indigo-500/10 to-transparent border-purple-500/30 text-purple-300',
    blue: 'from-blue-500/20 via-cyan-500/10 to-transparent border-blue-500/30 text-blue-300',
    pink: 'from-pink-500/20 via-rose-500/10 to-transparent border-pink-500/30 text-pink-300',
    green: 'from-emerald-500/20 via-teal-500/10 to-transparent border-emerald-500/30 text-emerald-300',
    red: 'from-red-500/20 via-orange-500/10 to-transparent border-red-500/30 text-red-300',
  };

  const activeGradient = colorGradients[alarm.color] || colorGradients.purple;

  const handleTestSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioService.previewSound(alarm.sound, alarm.volume);
    showToast('Sound Preview', `Playing ${alarm.sound} at ${alarm.volume}% volume`, 'info');
  };

  return (
    <div
      className={`glass-card glass-card-hover rounded-3xl p-5 border relative overflow-hidden transition-all duration-300 ${
        alarm.enabled ? 'opacity-100' : 'opacity-60 grayscale-[30%]'
      }`}
    >
      {/* Background Subtle Color Glow */}
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${activeGradient} rounded-full blur-2xl pointer-events-none -mr-10 -mt-10`} />

      {/* Header Row: Label & Toggle Switch */}
      <div className="flex items-center justify-between mb-3 relative z-10">
        <div className="flex items-center space-x-2 min-w-0">
          <div className={`w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center`}>
            <Bell className={`w-4 h-4 ${alarm.enabled ? 'text-purple-400' : 'text-slate-400'}`} />
          </div>
          <span className="font-semibold text-sm text-slate-200 truncate">{alarm.name}</span>
        </div>

        <div className="flex items-center space-x-3">
          <ToggleSwitch checked={alarm.enabled} onChange={() => toggleAlarm(alarm.id)} size="md" />
        </div>
      </div>

      {/* Main Time Display */}
      <div className="flex items-baseline space-x-2 my-2">
        <span className="text-4xl sm:text-5xl font-bold font-space text-white tracking-tight">
          {mainTime}
        </span>
        {ampm && (
          <span className="text-xs sm:text-sm font-semibold text-purple-400 uppercase tracking-widest bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">
            {ampm}
          </span>
        )}
      </div>

      {/* Days Badge */}
      <div className="flex flex-wrap gap-1 my-3">
        {[1, 2, 3, 4, 5, 6, 0].map((dayNum) => {
          const isSelected = alarm.repeatDays.includes(dayNum as 0 | 1 | 2 | 3 | 4 | 5 | 6);
          return (
            <span
              key={dayNum}
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full transition-all ${
                isSelected
                  ? 'bg-purple-500/30 text-purple-200 border border-purple-500/40 shadow-sm'
                  : 'bg-slate-800/60 text-slate-500 border border-white/5'
              }`}
            >
              {DAYS_SHORT[dayNum]}
            </span>
          );
        })}
      </div>

      {/* Footer Info & Actions */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
        {/* Countdown Badge */}
        <div className="flex items-center space-x-1.5 font-mono text-[11px] text-purple-300">
          <Clock className="w-3.5 h-3.5 text-purple-400" />
          <span>{timeUntilNext}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-1">
          <button
            onClick={handleTestSound}
            title="Preview Sound"
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-purple-300 transition cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
          </button>

          <button
            onClick={() => openAddAlarmModal(alarm)}
            title="Edit Alarm"
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-blue-300 transition cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
          </button>

          <button
            onClick={() => deleteAlarm(alarm.id)}
            title="Delete Alarm"
            className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
