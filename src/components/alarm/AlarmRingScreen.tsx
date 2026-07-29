import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, BellRing, Clock, XCircle, Volume2, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatTimeDisplay } from '../../utils/timeUtils';

export const AlarmRingScreen: React.FC = () => {
  const { ringingAlarm, snoozeRingingAlarm, stopRingingAlarm, settings } = useApp();

  if (!ringingAlarm) return null;

  const { mainTime, ampm } = formatTimeDisplay(ringingAlarm.time, settings.use24Hour);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#081120]/90 backdrop-blur-2xl overflow-hidden">
        {/* Continuous Animated Radial Glow Rings */}
        <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-purple-600/30 via-pink-600/20 to-blue-600/30 blur-3xl animate-ping opacity-30 pointer-events-none" />
        <div className="absolute w-[350px] h-[350px] rounded-full bg-gradient-to-br from-purple-500/40 to-pink-500/40 blur-2xl animate-pulse opacity-40 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="relative z-10 flex flex-col items-center text-center max-w-md w-full glass-card p-8 sm:p-10 rounded-[36px] border border-purple-500/40 shadow-[0_0_80px_rgba(139,92,246,0.3)]"
        >
          {/* Animated Bell Icon */}
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 to-pink-600 p-1 shadow-2xl shadow-purple-500/50 flex items-center justify-center animate-glow-pulse">
              <div className="w-full h-full bg-[#081120] rounded-full flex items-center justify-center">
                <BellRing className="w-12 h-12 text-purple-400 animate-bell-ring" />
              </div>
            </div>
            <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-pink-500 border-2 border-[#081120] flex items-center justify-center animate-bounce">
              <Sparkles className="w-3 h-3 text-white" />
            </span>
          </div>

          {/* Alarm Name & Subtitle */}
          <span className="text-xs font-bold uppercase tracking-widest text-purple-300 bg-purple-500/20 px-3 py-1 rounded-full border border-purple-500/30 mb-2">
            Alarm Ringing
          </span>

          <h2 className="text-3xl font-extrabold text-white tracking-tight font-space">
            {ringingAlarm.name}
          </h2>

          {/* Large Ringing Time */}
          <div className="my-6 flex items-baseline space-x-2 font-space">
            <span className="text-6xl sm:text-7xl font-bold bg-gradient-to-r from-white via-purple-100 to-slate-200 bg-clip-text text-transparent tracking-tight">
              {mainTime}
            </span>
            {ampm && (
              <span className="text-xl font-bold text-purple-400 uppercase tracking-widest">
                {ampm}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 w-full mt-4">
            {/* Snooze Button */}
            <button
              onClick={snoozeRingingAlarm}
              className="py-4 px-6 rounded-2xl glass-card border border-white/20 hover:bg-white/10 text-white font-bold text-sm shadow-lg flex flex-col items-center justify-center space-y-1 transition transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Clock className="w-5 h-5 text-purple-300" />
              <span>Snooze</span>
              <span className="text-[10px] text-purple-300/80 font-normal">
                ({ringingAlarm.snoozeDuration || 10} min)
              </span>
            </button>

            {/* Stop Alarm Button */}
            <button
              onClick={stopRingingAlarm}
              className="py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-500 hover:to-red-500 text-white font-bold text-sm shadow-xl shadow-purple-500/40 flex flex-col items-center justify-center space-y-1 transition transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <XCircle className="w-5 h-5 text-white" />
              <span>Dismiss</span>
              <span className="text-[10px] text-white/80 font-normal">Stop Ringing</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
