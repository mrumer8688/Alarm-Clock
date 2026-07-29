import { Alarm } from '../types';
import dayjs from 'dayjs';

export function getGreeting(date: Date = new Date(), userName: string = 'Umer'): string {
  const hour = date.getHours();
  let timeGreeting = 'Good Evening';
  if (hour >= 5 && hour < 12) timeGreeting = 'Good Morning';
  else if (hour >= 12 && hour < 17) timeGreeting = 'Good Afternoon';
  else if (hour >= 17 && hour < 22) timeGreeting = 'Good Evening';
  else timeGreeting = 'Good Night';

  return `${timeGreeting}, ${userName} 👋`;
}

export function parse24HourTime(timeStr: string): { hours: number; minutes: number } {
  const [h, m] = timeStr.split(':').map(Number);
  return { hours: h || 0, minutes: m || 0 };
}

export function formatTimeDisplay(time24: string, use24Hour: boolean): { mainTime: string; ampm: string } {
  const { hours, minutes } = parse24HourTime(time24);
  const minStr = minutes.toString().padStart(2, '0');

  if (use24Hour) {
    return {
      mainTime: `${hours.toString().padStart(2, '0')}:${minStr}`,
      ampm: '',
    };
  }

  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  return {
    mainTime: `${h12.toString().padStart(2, '0')}:${minStr}`,
    ampm,
  };
}

/**
 * Calculates remaining time until next occurrence of an alarm
 */
export function getTimeUntilNextAlarm(alarm: Alarm): string {
  if (!alarm.enabled) return 'Disabled';

  const now = new Date();
  const currentDay = now.getDay(); // 0 = Sun
  const { hours, minutes } = parse24HourTime(alarm.time);

  let targetDate = new Date(now);
  targetDate.setHours(hours, minutes, 0, 0);

  // If repeatDays is empty, treat as today or tomorrow
  const activeDays = alarm.repeatDays.length === 0 ? [0, 1, 2, 3, 4, 5, 6] : alarm.repeatDays;

  // Find next valid day
  let daysToAdd = 0;
  
  if (targetDate <= now) {
    // If target time today has already passed
    daysToAdd = 1;
  }

  while (daysToAdd < 7) {
    const checkDay = (currentDay + daysToAdd) % 7;
    if (activeDays.includes(checkDay as 0 | 1 | 2 | 3 | 4 | 5 | 6)) {
      if (daysToAdd === 0 && targetDate > now) {
        break; // Today at future time
      } else if (daysToAdd > 0) {
        targetDate = new Date(now);
        targetDate.setDate(now.getDate() + daysToAdd);
        targetDate.setHours(hours, minutes, 0, 0);
        break;
      }
    }
    daysToAdd++;
  }

  const diffMs = targetDate.getTime() - now.getTime();
  if (diffMs <= 0) return 'Ringing soon';

  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMins / 60);
  const remMins = diffMins % 60;

  if (diffHours === 0) {
    return `In ${remMins} min${remMins === 1 ? '' : 's'}`;
  } else if (diffHours < 24) {
    return `In ${diffHours} hr${diffHours === 1 ? '' : 's'} ${remMins} min${remMins === 1 ? '' : 's'}`;
  } else {
    const days = Math.floor(diffHours / 24);
    const remHours = diffHours % 24;
    return `In ${days} day${days === 1 ? '' : 's'} ${remHours}h`;
  }
}

/**
 * Format stopwatch time into { minutes, seconds, milliseconds }
 */
export function formatStopwatch(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = Math.floor((ms % 1000) / 10); // 2 digits

  return {
    minutes: minutes.toString().padStart(2, '0'),
    seconds: seconds.toString().padStart(2, '0'),
    milliseconds: milliseconds.toString().padStart(2, '0'),
  };
}

/**
 * Format time for city in timezone
 */
export function getCityTimeInfo(timezone: string, use24Hour: boolean = false) {
  try {
    const now = new Date();
    
    const timeOptions: Intl.DateTimeFormatOptions = {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: !use24Hour,
    };

    const dateOptions: Intl.DateTimeFormatOptions = {
      timeZone: timezone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    };

    const hour24Option: Intl.DateTimeFormatOptions = {
      timeZone: timezone,
      hour: 'numeric',
      hour12: false,
    };

    const timeFormatter = new Intl.DateTimeFormat('en-US', timeOptions);
    const dateFormatter = new Intl.DateTimeFormat('en-US', dateOptions);
    const hour24Formatter = new Intl.DateTimeFormat('en-US', hour24Option);

    const timeStr = timeFormatter.format(now);
    const dateStr = dateFormatter.format(now);
    const hourNum = parseInt(hour24Formatter.format(now), 10);
    const isDayTime = hourNum >= 6 && hourNum < 18;

    // Calculate timezone offset relative to local
    const localNow = new Date();
    const cityDate = new Date(localNow.toLocaleString('en-US', { timeZone: timezone }));
    const localDate = new Date(localNow.toLocaleString('en-US'));
    const diffHours = Math.round((cityDate.getTime() - localDate.getTime()) / (1000 * 60 * 60));

    let diffText = 'Same time';
    if (diffHours > 0) diffText = `${diffHours}h ahead`;
    else if (diffHours < 0) diffText = `${Math.abs(diffHours)}h behind`;

    return {
      timeStr,
      dateStr,
      isDayTime,
      diffText,
    };
  } catch {
    return {
      timeStr: '12:00 PM',
      dateStr: 'Mon, Jan 1',
      isDayTime: true,
      diffText: 'Local',
    };
  }
}
