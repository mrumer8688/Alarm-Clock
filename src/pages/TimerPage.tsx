import React from 'react';
import { CircularTimer } from '../components/timer/CircularTimer';

export const TimerPage: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-space">Timer</h2>
        <p className="text-xs text-slate-400 mt-1">
          Precision countdown timer with visual progress ring, quick presets, and audio alert notification.
        </p>
      </div>

      <div className="glass-card rounded-[36px] p-6 sm:p-10 border border-white/15 shadow-2xl relative overflow-hidden bg-gradient-to-br from-purple-900/10 via-slate-900/80 to-blue-900/10">
        <CircularTimer />
      </div>
    </div>
  );
};
