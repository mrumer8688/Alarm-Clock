import { Alarm, WorldCity, UserSettings } from '../types';

export const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const DAYS_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const PRESET_SOUNDS = [
  { id: 'celestial', name: 'Celestial Bell', description: 'Soft harmonic crystal chime' },
  { id: 'sunrise', name: 'Sunrise Synth', description: 'Warm ambient swelling synth' },
  { id: 'pulse', name: 'Digital Pulse', description: 'Futuristic clear dual-tone' },
  { id: 'chime', name: 'Chime Symphony', description: 'Gentle pentatonic melody' },
  { id: 'breeze', name: 'Calm Breeze', description: 'Relaxing zen meditation gong' },
  { id: 'beacon', name: 'Energetic Beacon', description: 'Upbeat rhythm wake-up' },
];

export const DEFAULT_SETTINGS: UserSettings = {
  userName: 'Umer',
  themeGlow: 'purple',
  use24Hour: false,
  defaultSound: 'celestial',
  defaultVolume: 80,
  defaultSnooze: 10,
  vibrationEnabled: true,
  notificationsEnabled: true,
  language: 'English',
};

export const INITIAL_ALARMS: Alarm[] = [
  {
    id: 'alarm-1',
    name: 'Wake Up',
    time: '06:00',
    enabled: true,
    repeatDays: [1, 2, 3, 4, 5], // Mon-Fri
    sound: 'sunrise',
    volume: 85,
    vibration: true,
    snoozeDuration: 10,
    color: 'purple',
  },
  {
    id: 'alarm-2',
    name: 'Gym Workout',
    time: '07:30',
    enabled: true,
    repeatDays: [1, 3, 5], // Mon, Wed, Fri
    sound: 'pulse',
    volume: 90,
    vibration: true,
    snoozeDuration: 5,
    color: 'blue',
  },
  {
    id: 'alarm-3',
    name: 'Deep Study',
    time: '21:00',
    enabled: true,
    repeatDays: [0, 1, 2, 3, 4, 5, 6], // Daily
    sound: 'celestial',
    volume: 75,
    vibration: false,
    snoozeDuration: 15,
    color: 'pink',
  },
  {
    id: 'alarm-4',
    name: 'Weekend Meditation',
    time: '08:30',
    enabled: false,
    repeatDays: [0, 6], // Sat, Sun
    sound: 'breeze',
    volume: 70,
    vibration: true,
    snoozeDuration: 10,
    color: 'green',
  }
];

export const INITIAL_CITIES: WorldCity[] = [
  { id: 'city-1', city: 'Karachi', country: 'Pakistan', timezone: 'Asia/Karachi', flagEmoji: '🇵🇰' },
  { id: 'city-2', city: 'Dubai', country: 'United Arab Emirates', timezone: 'Asia/Dubai', flagEmoji: '🇦🇪' },
  { id: 'city-3', city: 'London', country: 'United Kingdom', timezone: 'Europe/London', flagEmoji: '🇬🇧' },
  { id: 'city-4', city: 'New York', country: 'United States', timezone: 'America/New_York', flagEmoji: '🇺🇸' },
  { id: 'city-5', city: 'Tokyo', country: 'Japan', timezone: 'Asia/Tokyo', flagEmoji: '🇯🇵' },
];

export const AVAILABLE_ALL_CITIES: WorldCity[] = [
  ...INITIAL_CITIES,
  { id: 'city-6', city: 'Sydney', country: 'Australia', timezone: 'Australia/Sydney', flagEmoji: '🇦🇺' },
  { id: 'city-7', city: 'Paris', country: 'France', timezone: 'Europe/Paris', flagEmoji: '🇫🇷' },
  { id: 'city-8', city: 'San Francisco', country: 'United States', timezone: 'America/Los_Angeles', flagEmoji: '🇺🇸' },
  { id: 'city-9', city: 'Singapore', country: 'Singapore', timezone: 'Asia/Singapore', flagEmoji: '🇸🇬' },
  { id: 'city-10', city: 'Berlin', country: 'Germany', timezone: 'Europe/Berlin', flagEmoji: '🇩🇪' },
  { id: 'city-11', city: 'Riyadh', country: 'Saudi Arabia', timezone: 'Asia/Riyadh', flagEmoji: '🇸🇦' },
  { id: 'city-12', city: 'Toronto', country: 'Canada', timezone: 'America/Toronto', flagEmoji: '🇨🇦' },
];
