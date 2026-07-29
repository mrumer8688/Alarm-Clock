import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Plus, Bell } from 'lucide-react';
import { audioService } from '../../services/audioService';
import { useApp } from '../../context/AppContext';

export const CircularTimer: React.FC = () => {
  const { showToast } = useApp();

  // Custom timer duration in seconds (default 5 mins = 300s)
  const [initialSeconds, setInitialSeconds] = useState<number>(300);
  const [secondsLeft, setSecondsLeft] = useState<number>(300);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Custom Input Mode
  const [inputHours, setInputHours] = useState<number>(0);
  const [inputMinutes, setInputMinutes] = useState<number>(5);
  const [inputSeconds, setInputSeconds] = useState<number>(0);

  const timerRef = useRef<number | null>(null);

  // Countdown Ticker
  useEffect(() => {
    if (isRunning) {
      timerRef.current = window.setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setIsRunning(false);
            // Play timer finish sound
            audioService.playNoteSequence('celestial', 90);
            showToast('Timer Finished!', 'Your countdown timer has completed', 'success');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, showToast]);

  const toggleTimer = () => {
    if (secondsLeft <= 0) {
      resetTimer();
      return;
    }
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(initialSeconds);
  };

  const applyPreset = (mins: number) => {
    const totalSecs = mins * 60;
    setIsRunning(false);
    setInitialSeconds(totalSecs);
    setSecondsLeft(totalSecs);
    setInputHours(Math.floor(mins / 60));
    setInputMinutes(mins % 60);
    setInputSeconds(0);
  };

  const addExtraMinute = () => {
    setSecondsLeft((prev) => prev + 60);
    setInitialSeconds((prev) => prev + 60);
    showToast('Timer Extended', 'Added 1 minute', 'info');
  };

  const applyCustomInput = () => {
    const totalSecs = inputHours * 3600 + inputMinutes * 60 + inputSeconds;
    if (totalSecs <= 0) {
      showToast('Invalid Time', 'Please set a duration greater than 0', 'warning');
      return;
    }
    setIsRunning(false);
    setInitialSeconds(totalSecs);
    setSecondsLeft(totalSecs);
  };

  // Progress percentage (100% to 0%)
  const progressPercent = initialSeconds > 0 ? (secondsLeft / initialSeconds) * 100 : 0;

  // Format MM:SS or HH:MM:SS
  const formatTimerDisplay = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;

    const mStr = m.toString().padStart(2, '0');
    const sStr = s.toString().padStart(2, '0');

    if (h > 0) {
      const hStr = h.toString().padStart(2, '0');
      return `${hStr}:${mStr}:${sStr}`;
    }
    return `${mStr}:${sStr}`;
  };

  // SVG ring parameters
  const radius = 120;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto py-4">
      {/* Timer Circular Progress Container */}
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center my-6">
        {/* Background Outer Glass Ring */}
        <div className="absolute inset-0 rounded-full glass-card p-2 border border-white/10 shadow-2xl shadow-purple-500/10 flex items-center justify-center" />

        {/* SVG Progress Circle */}
        <svg className="w-full h-full transform -rotate-90 relative z-10" viewBox="0 0 280 280">
          <defs>
            <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {/* Track Circle */}
          <circle
            cx="140"
            cy="140"
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth={strokeWidth}
          />

          {/* Animated Progress Circle */}
          <circle
            cx="140"
            cy="140"
            r={radius}
            fill="none"
            stroke="url(#timerGradient)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-linear"
          />
        </svg>

        {/* Center Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-white font-space">
          <span className="text-4xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-purple-200 bg-clip-text text-transparent">
            {formatTimerDisplay(secondsLeft)}
          </span>

          <span className="text-xs text-purple-300 font-poppins font-medium mt-1">
            {isRunning ? 'Timer Running' : secondsLeft === 0 ? 'Time Up!' : 'Paused / Ready'}
          </span>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2 my-4">
        {[1, 5, 15, 30, 45, 60].map((mins) => (
          <button
            key={mins}
            onClick={() => applyPreset(mins)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              initialSeconds === mins * 60 && !isRunning
                ? 'bg-purple-600 text-white border border-purple-400 shadow-md shadow-purple-500/30'
                : 'glass-card hover:bg-white/10 text-slate-300 border border-white/10'
            }`}
          >
            {mins >= 60 ? `${mins / 60} Hour` : `${mins} Min`}
          </button>
        ))}
      </div>

      {/* Primary Controls */}
      <div className="flex items-center space-x-4 my-4">
        {/* Reset */}
        <button
          onClick={resetTimer}
          title="Reset Timer"
          className="p-3.5 rounded-2xl glass-card hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer border border-white/10"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        {/* Start / Pause Main Button */}
        <button
          onClick={toggleTimer}
          className={`px-8 py-4 rounded-2xl font-bold text-base text-white shadow-xl transition transform hover:scale-105 active:scale-95 flex items-center space-x-2 cursor-pointer ${
            isRunning
              ? 'bg-gradient-to-r from-amber-600 to-orange-600 shadow-amber-500/25'
              : 'bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 shadow-purple-500/30'
          }`}
        >
          {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
          <span>{isRunning ? 'Pause' : secondsLeft === 0 ? 'Restart' : 'Start'}</span>
        </button>

        {/* +1 Min Quick Boost */}
        <button
          onClick={addExtraMinute}
          title="Add 1 Minute"
          className="px-4 py-3 rounded-2xl glass-card hover:bg-white/10 text-purple-300 font-semibold text-xs transition cursor-pointer border border-purple-500/30 flex items-center space-x-1"
        >
          <Plus className="w-4 h-4" />
          <span>1 Min</span>
        </button>
      </div>

      {/* Custom Duration Input Drawer */}
      <div className="w-full max-w-md p-4 rounded-2xl glass-card border border-white/10 mt-4 text-center">
        <label className="text-xs font-semibold text-purple-300 uppercase tracking-wider block mb-2">
          Custom Duration
        </label>
        <div className="flex items-center justify-center space-x-2">
          <input
            type="number"
            min="0"
            max="23"
            value={inputHours}
            onChange={(e) => setInputHours(Math.max(0, parseInt(e.target.value) || 0))}
            className="w-16 py-1.5 text-center text-sm font-space font-bold rounded-xl glass-input"
            placeholder="HH"
          />
          <span className="text-slate-400 font-bold">:</span>
          <input
            type="number"
            min="0"
            max="59"
            value={inputMinutes}
            onChange={(e) => setInputMinutes(Math.max(0, parseInt(e.target.value) || 0))}
            className="w-16 py-1.5 text-center text-sm font-space font-bold rounded-xl glass-input"
            placeholder="MM"
          />
          <span className="text-slate-400 font-bold">:</span>
          <input
            type="number"
            min="0"
            max="59"
            value={inputSeconds}
            onChange={(e) => setInputSeconds(Math.max(0, parseInt(e.target.value) || 0))}
            className="w-16 py-1.5 text-center text-sm font-space font-bold rounded-xl glass-input"
            placeholder="SS"
          />
          <button
            onClick={applyCustomInput}
            className="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition cursor-pointer"
          >
            Set
          </button>
        </div>
      </div>
    </div>
  );
};
