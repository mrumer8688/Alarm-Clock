import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Flag, Trash2, Award } from 'lucide-react';
import { StopwatchLap } from '../types';
import { formatStopwatch } from '../utils/timeUtils';
import { useApp } from '../context/AppContext';

export const StopwatchPage: React.FC = () => {
  const { showToast } = useApp();

  const [timeMs, setTimeMs] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [laps, setLaps] = useState<StopwatchLap[]>([]);

  const requestRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | null>(null);

  const updateStopwatch = (time: number) => {
    if (previousTimeRef.current !== null) {
      const deltaTime = time - previousTimeRef.current;
      setTimeMs((prev) => prev + deltaTime);
    }
    previousTimeRef.current = time;
    if (isRunning) {
      requestRef.current = requestAnimationFrame(updateStopwatch);
    }
  };

  useEffect(() => {
    if (isRunning) {
      previousTimeRef.current = performance.now();
      requestRef.current = requestAnimationFrame(updateStopwatch);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      previousTimeRef.current = null;
    }

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isRunning]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeMs(0);
    setLaps([]);
  };

  const handleLap = () => {
    if (timeMs === 0) return;

    const lastOverall = laps.length > 0 ? laps[0].overallTime : 0;
    const lapTime = timeMs - lastOverall;

    const newLap: StopwatchLap = {
      id: 'lap-' + Date.now(),
      lapNumber: laps.length + 1,
      lapTime,
      overallTime: timeMs,
    };

    setLaps([newLap, ...laps]);
  };

  const formatted = formatStopwatch(timeMs);

  // Find fastest and slowest lap (if at least 2 laps exist)
  let fastestLapId: string | null = null;
  let slowestLapId: string | null = null;

  if (laps.length >= 2) {
    let minTime = Infinity;
    let maxTime = -1;

    laps.forEach((lap) => {
      if (lap.lapTime < minTime) {
        minTime = lap.lapTime;
        fastestLapId = lap.id;
      }
      if (lap.lapTime > maxTime) {
        maxTime = lap.lapTime;
        slowestLapId = lap.id;
      }
    });
  }

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-space">Stopwatch</h2>
        <p className="text-xs text-slate-400 mt-1">
          Millisecond precision stopwatch with split time logging and lap analysis.
        </p>
      </div>

      {/* Main Glass Card Display */}
      <div className="glass-card rounded-[36px] p-8 sm:p-12 border border-white/15 shadow-2xl text-center relative overflow-hidden bg-gradient-to-br from-purple-900/10 via-slate-900/80 to-blue-900/10">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />

        {/* Stopwatch Digital Display */}
        <div className="flex items-baseline justify-center font-space text-white tracking-tight my-8">
          <span className="text-6xl sm:text-8xl font-bold bg-gradient-to-r from-white via-slate-100 to-purple-200 bg-clip-text text-transparent">
            {formatted.minutes}:{formatted.seconds}
          </span>
          <span className="text-2xl sm:text-4xl font-mono font-semibold text-purple-400 ml-2">
            .{formatted.milliseconds}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-4 my-6">
          {/* Reset */}
          <button
            onClick={handleReset}
            disabled={timeMs === 0}
            title="Reset"
            className="p-4 rounded-2xl glass-card hover:bg-white/10 text-slate-300 hover:text-white disabled:opacity-40 transition cursor-pointer border border-white/10"
          >
            <RotateCcw className="w-6 h-6" />
          </button>

          {/* Start / Pause Button */}
          <button
            onClick={handleStartPause}
            className={`px-8 py-4 rounded-2xl font-bold text-base text-white shadow-xl transition transform hover:scale-105 active:scale-95 flex items-center space-x-2 cursor-pointer ${
              isRunning
                ? 'bg-gradient-to-r from-amber-600 to-orange-600 shadow-amber-500/25'
                : 'bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 shadow-purple-500/30'
            }`}
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            <span>{isRunning ? 'Pause' : timeMs > 0 ? 'Resume' : 'Start'}</span>
          </button>

          {/* Lap Button */}
          <button
            onClick={handleLap}
            disabled={!isRunning}
            title="Record Lap"
            className="px-6 py-4 rounded-2xl glass-card hover:bg-white/10 text-purple-300 hover:text-white disabled:opacity-40 font-bold text-sm transition cursor-pointer border border-purple-500/30 flex items-center space-x-2"
          >
            <Flag className="w-5 h-5 text-purple-400" />
            <span>Lap</span>
          </button>
        </div>
      </div>

      {/* Lap History Table */}
      {laps.length > 0 && (
        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-base font-bold text-white font-space flex items-center gap-2">
              <Flag className="w-4 h-4 text-purple-400" />
              Lap Records ({laps.length})
            </h3>
            <button
              onClick={() => setLaps([])}
              className="text-xs text-slate-400 hover:text-red-400 transition flex items-center space-x-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Laps</span>
            </button>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {laps.map((lap) => {
              const lapFormatted = formatStopwatch(lap.lapTime);
              const overallFormatted = formatStopwatch(lap.overallTime);
              const isFastest = lap.id === fastestLapId;
              const isSlowest = lap.id === slowestLapId;

              return (
                <div
                  key={lap.id}
                  className={`flex items-center justify-between p-3.5 rounded-2xl transition border ${
                    isFastest
                      ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
                      : isSlowest
                      ? 'bg-red-950/40 border-red-500/30 text-red-200'
                      : 'bg-white/5 border-white/5 text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-black/30">
                      Lap {lap.lapNumber}
                    </span>
                    {isFastest && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Award className="w-3 h-3" /> Fastest
                      </span>
                    )}
                    {isSlowest && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-red-400 bg-red-500/20 px-2 py-0.5 rounded-full">
                        Slowest
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-6 font-mono text-xs sm:text-sm">
                    <div>
                      <span className="text-slate-400 text-[10px] block font-poppins">Lap Time</span>
                      <span className="font-bold">
                        {lapFormatted.minutes}:{lapFormatted.seconds}.{lapFormatted.milliseconds}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-400 text-[10px] block font-poppins">Overall</span>
                      <span className="font-medium text-slate-300">
                        {overallFormatted.minutes}:{overallFormatted.seconds}.{overallFormatted.milliseconds}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
