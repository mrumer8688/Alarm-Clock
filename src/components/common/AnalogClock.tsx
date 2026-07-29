import React from 'react';

interface AnalogClockProps {
  date?: Date;
  size?: number; // size in px
}

export const AnalogClock: React.FC<AnalogClockProps> = ({ date = new Date(), size = 200 }) => {
  const seconds = date.getSeconds();
  const minutes = date.getMinutes();
  const hours = date.getHours() % 12;

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;

  return (
    <div
      className="relative flex items-center justify-center rounded-full glass-card p-2 border border-white/15 shadow-2xl shadow-purple-500/10 group"
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      {/* Outer Glow Ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500/10 via-blue-500/10 to-pink-500/10 blur-md pointer-events-none group-hover:from-purple-500/20 group-hover:to-pink-500/20 transition-all duration-500" />

      {/* Clock Face SVG */}
      <svg className="w-full h-full relative z-10 overflow-visible" viewBox="0 0 100 100">
        {/* Subtle Dial Ring */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
        <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.5" />

        {/* Hour Markers */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const isMajor = i % 3 === 0;
          const x1 = 50 + Math.sin(angle) * (isMajor ? 38 : 41);
          const y1 = 50 - Math.cos(angle) * (isMajor ? 38 : 41);
          const x2 = 50 + Math.sin(angle) * 44;
          const y2 = 50 - Math.cos(angle) * 44;

          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isMajor ? '#a855f7' : 'rgba(255, 255, 255, 0.25)'}
              strokeWidth={isMajor ? 1.8 : 1}
              strokeLinecap="round"
            />
          );
        })}

        {/* Hour Hand */}
        <line
          x1="50"
          y1="50"
          x2={50 + Math.sin((hourDeg * Math.PI) / 180) * 24}
          y2={50 - Math.cos((hourDeg * Math.PI) / 180) * 24}
          stroke="#f8fafc"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Minute Hand */}
        <line
          x1="50"
          y1="50"
          x2={50 + Math.sin((minuteDeg * Math.PI) / 180) * 33}
          y2={50 - Math.cos((minuteDeg * Math.PI) / 180) * 33}
          stroke="#c084fc"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Second Hand */}
        <line
          x1="50"
          y1="50"
          x2={50 + Math.sin((secondDeg * Math.PI) / 180) * 38}
          y2={50 - Math.cos((secondDeg * Math.PI) / 180) * 38}
          stroke="#ec4899"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Center Pivot */}
        <circle cx="50" cy="50" r="3" fill="#ec4899" />
        <circle cx="50" cy="50" r="1.2" fill="#ffffff" />
      </svg>
    </div>
  );
};
