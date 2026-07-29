import React from 'react';
import { DAYS_FULL } from '../../constants';

interface DigitalClockProps {
  date?: Date;
  use24Hour?: boolean;
}

export const DigitalClock: React.FC<DigitalClockProps> = ({ date = new Date(), use24Hour = false }) => {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const minStr = minutes.toString().padStart(2, '0');
  const secStr = seconds.toString().padStart(2, '0');

  let hourStr = hours.toString().padStart(2, '0');
  let ampm = '';

  if (!use24Hour) {
    ampm = hours >= 12 ? 'PM' : 'AM';
    const h12 = hours % 12 === 0 ? 12 : hours % 12;
    hourStr = h12.toString().padStart(2, '0');
  }

  const dayName = DAYS_FULL[date.getDay()];
  const dateStr = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="flex flex-col items-center sm:items-start text-white">
      {/* Time Digits */}
      <div className="flex items-baseline space-x-1 sm:space-x-2 font-space">
        <span className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
          {hourStr}:{minStr}
        </span>

        {/* Seconds & AM/PM Column */}
        <div className="flex flex-col items-start ml-2">
          {!use24Hour && (
            <span className="text-sm sm:text-lg font-semibold tracking-wider text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">
              {ampm}
            </span>
          )}
          <span className="text-xl sm:text-2xl font-mono text-slate-400 mt-1">
            :{secStr}
          </span>
        </div>
      </div>

      {/* Date & Day */}
      <div className="mt-3 flex items-center space-x-3 text-sm sm:text-base text-slate-300 font-medium">
        <span className="px-3 py-1 rounded-full glass-pill text-purple-300 font-semibold border border-purple-500/20">
          {dayName}
        </span>
        <span className="text-slate-400">•</span>
        <span className="text-slate-200 tracking-wide">{dateStr}</span>
      </div>
    </div>
  );
};
