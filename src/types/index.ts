export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0=Sun, 1=Mon...

export type AlarmColor = 'blue' | 'purple' | 'pink' | 'green' | 'red';

export interface Alarm {
  id: string;
  name: string;
  time: string; // 24h format "HH:mm"
  enabled: boolean;
  repeatDays: DayOfWeek[];
  sound: string;
  volume: number; // 0 - 100
  vibration: boolean;
  snoozeDuration: number; // in minutes
  color: AlarmColor;
  snoozedUntil?: number | null; // timestamp when snooze expires
  lastRungDate?: string | null; // "YYYY-MM-DD" to avoid double ring in same minute
}

export interface WorldCity {
  id: string;
  city: string;
  country: string;
  timezone: string;
  flagEmoji?: string;
}

export interface StopwatchLap {
  id: string;
  lapNumber: number;
  lapTime: number; // in milliseconds
  overallTime: number; // in milliseconds
}

export interface UserSettings {
  userName: string;
  themeGlow: 'blue' | 'purple' | 'pink' | 'emerald';
  use24Hour: boolean;
  defaultSound: string;
  defaultVolume: number;
  defaultSnooze: number;
  vibrationEnabled: boolean;
  notificationsEnabled: boolean;
  language: string;
}

export type ActivePage = 'dashboard' | 'alarms' | 'timer' | 'stopwatch' | 'worldclock' | 'settings';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}
