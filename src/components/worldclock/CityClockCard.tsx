import React from 'react';
import { WorldCity } from '../../types';
import { getCityTimeInfo } from '../../utils/timeUtils';
import { useApp } from '../../context/AppContext';
import { Sun, Moon, Trash2, Globe } from 'lucide-react';

interface CityClockCardProps {
  city: WorldCity;
}

export const CityClockCard: React.FC<CityClockCardProps> = ({ city }) => {
  const { currentTime, removeCity, settings } = useApp();

  const { timeStr, dateStr, isDayTime, diffText } = getCityTimeInfo(
    city.timezone,
    settings.use24Hour
  );

  return (
    <div className="glass-card glass-card-hover rounded-3xl p-5 border border-white/10 relative overflow-hidden flex flex-col justify-between group">
      {/* Background Day/Night Glow */}
      <div
        className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10 ${
          isDayTime ? 'bg-amber-500/10' : 'bg-indigo-500/15'
        }`}
      />

      {/* Header: Country, Flag, Sun/Moon Indicator */}
      <div className="flex items-center justify-between relative z-10 mb-2">
        <div className="flex items-center space-x-2">
          <span className="text-xl">{city.flagEmoji || '🌐'}</span>
          <div>
            <h4 className="text-base font-bold text-white leading-tight">{city.city}</h4>
            <p className="text-xs text-slate-400">{city.country}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Day / Night Badge */}
          <div
            className={`p-1.5 rounded-xl border flex items-center justify-center ${
              isDayTime
                ? 'bg-amber-500/10 text-amber-300 border-amber-500/20'
                : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
            }`}
          >
            {isDayTime ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </div>

          <button
            onClick={() => removeCity(city.id)}
            title="Remove City"
            className="p-1.5 rounded-xl hover:bg-red-500/20 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Time Display */}
      <div className="my-3">
        <div className="text-3xl sm:text-4xl font-bold font-space text-white tracking-tight">
          {timeStr}
        </div>
        <p className="text-xs text-slate-300 mt-0.5">{dateStr}</p>
      </div>

      {/* Timezone & Offset Footer */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <span className="truncate max-w-[120px] text-purple-300">{city.timezone}</span>
        <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
          {diffText}
        </span>
      </div>
    </div>
  );
};
