import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Alarm, WorldCity, UserSettings, ActivePage, ToastMessage } from '../types';
import { DEFAULT_SETTINGS, INITIAL_ALARMS, INITIAL_CITIES } from '../constants';
import { audioService } from '../services/audioService';
import confetti from 'canvas-confetti';

interface AppContextType {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  currentTime: Date;
  
  // Alarms
  alarms: Alarm[];
  addAlarm: (alarmData: Omit<Alarm, 'id'>) => void;
  updateAlarm: (alarm: Alarm) => void;
  deleteAlarm: (id: string) => void;
  toggleAlarm: (id: string) => void;
  triggerAlarmRing: (alarm: Alarm) => void;
  
  // Ring Screen
  ringingAlarm: Alarm | null;
  snoozeRingingAlarm: () => void;
  stopRingingAlarm: () => void;
  
  // Modal
  isAlarmModalOpen: boolean;
  editingAlarm: Alarm | null;
  openAddAlarmModal: (alarmToEdit?: Alarm | null) => void;
  closeAlarmModal: () => void;

  // Cities
  cities: WorldCity[];
  addCity: (city: WorldCity) => void;
  removeCity: (id: string) => void;

  // Settings
  settings: UserSettings;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  resetAllData: () => void;

  // UI / Toast
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  toasts: ToastMessage[];
  showToast: (title: string, description?: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_ALARMS = 'aura_clock_alarms_v1';
const LOCAL_STORAGE_KEY_CITIES = 'aura_clock_cities_v1';
const LOCAL_STORAGE_KEY_SETTINGS = 'aura_clock_settings_v1';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<ActivePage>('dashboard');
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Alarms
  const [alarms, setAlarms] = useState<Alarm[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_ALARMS);
      return saved ? JSON.parse(saved) : INITIAL_ALARMS;
    } catch {
      return INITIAL_ALARMS;
    }
  });

  // Cities
  const [cities, setCities] = useState<WorldCity[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_CITIES);
      return saved ? JSON.parse(saved) : INITIAL_CITIES;
    } catch {
      return INITIAL_CITIES;
    }
  });

  // Settings
  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_SETTINGS);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Modals & Ringing
  const [isAlarmModalOpen, setIsAlarmModalOpen] = useState(false);
  const [editingAlarm, setEditingAlarm] = useState<Alarm | null>(null);
  const [ringingAlarm, setRingingAlarm] = useState<Alarm | null>(null);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_ALARMS, JSON.stringify(alarms));
  }, [alarms]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_CITIES, JSON.stringify(cities));
  }, [cities]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_SETTINGS, JSON.stringify(settings));
  }, [settings]);

  // Toast Helper
  const showToast = useCallback((title: string, description?: string, type: ToastMessage['type'] = 'info') => {
    const id = Date.now().toString() + Math.random();
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Alarm Ringing Engine
  const stopAudioLoopRef = React.useRef<(() => void) | null>(null);

  const triggerAlarmRing = useCallback((alarm: Alarm) => {
    setRingingAlarm(alarm);
    // Play audio loop
    stopAudioLoopRef.current = audioService.startAlarmLoop(alarm.sound, alarm.volume);

    // Browser Notification
    if ('Notification' in window && Notification.permission === 'granted' && settings.notificationsEnabled) {
      new Notification(`Alarm: ${alarm.name}`, {
        body: `It's ${alarm.time}! Time for ${alarm.name}`,
        icon: '/favicon.ico',
      });
    }
  }, [settings.notificationsEnabled]);

  // Live Timer Ticker (1 second)
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      const hoursStr = now.getHours().toString().padStart(2, '0');
      const minutesStr = now.getMinutes().toString().padStart(2, '0');
      const timeStr = `${hoursStr}:${minutesStr}`;
      const dayOfWeek = now.getDay() as 0 | 1 | 2 | 3 | 4 | 5 | 6;
      const todayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${timeStr}`;

      // Check alarms if not already ringing
      if (!ringingAlarm) {
        alarms.forEach((alarm) => {
          if (!alarm.enabled) return;

          // Check snooze
          if (alarm.snoozedUntil) {
            if (now.getTime() >= alarm.snoozedUntil) {
              // Snooze expired -> Ring!
              setAlarms((prev) =>
                prev.map((a) => (a.id === alarm.id ? { ...a, snoozedUntil: null } : a))
              );
              triggerAlarmRing(alarm);
              return;
            }
          }

          // Check normal time match
          const matchesTime = alarm.time === timeStr;
          const matchesDay = alarm.repeatDays.length === 0 || alarm.repeatDays.includes(dayOfWeek);
          const notRungYetThisMinute = alarm.lastRungDate !== todayKey;

          if (matchesTime && matchesDay && notRungYetThisMinute && now.getSeconds() < 2) {
            // Mark as rung for this minute to prevent duplicate triggers
            setAlarms((prev) =>
              prev.map((a) => (a.id === alarm.id ? { ...a, lastRungDate: todayKey } : a))
            );
            triggerAlarmRing(alarm);
          }
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [alarms, ringingAlarm, triggerAlarmRing]);

  // Snooze Ringing Alarm
  const snoozeRingingAlarm = useCallback(() => {
    if (!ringingAlarm) return;
    if (stopAudioLoopRef.current) {
      stopAudioLoopRef.current();
      stopAudioLoopRef.current = null;
    }

    const snoozeMins = ringingAlarm.snoozeDuration || settings.defaultSnooze || 10;
    const snoozeUntil = Date.now() + snoozeMins * 60 * 1000;

    setAlarms((prev) =>
      prev.map((a) => (a.id === ringingAlarm.id ? { ...a, snoozedUntil: snoozeUntil } : a))
    );

    showToast('Alarm Snoozed', `Snoozed for ${snoozeMins} minutes`, 'info');
    setRingingAlarm(null);
  }, [ringingAlarm, settings.defaultSnooze, showToast]);

  // Stop Ringing Alarm
  const stopRingingAlarm = useCallback(() => {
    if (stopAudioLoopRef.current) {
      stopAudioLoopRef.current();
      stopAudioLoopRef.current = null;
    }
    audioService.stopAlarmLoop();

    if (ringingAlarm) {
      // Confetti burst!
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {}

      showToast('Alarm Dismissed', `Have a great time with ${ringingAlarm.name}!`, 'success');
    }

    setRingingAlarm(null);
  }, [ringingAlarm, showToast]);

  // Alarm CRUD
  const addAlarm = useCallback((alarmData: Omit<Alarm, 'id'>) => {
    const newAlarm: Alarm = {
      ...alarmData,
      id: 'alarm-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
    };
    setAlarms((prev) => [newAlarm, ...prev]);
    showToast('Alarm Created', `Set for ${newAlarm.time} (${newAlarm.name})`, 'success');
  }, [showToast]);

  const updateAlarm = useCallback((updatedAlarm: Alarm) => {
    setAlarms((prev) => prev.map((a) => (a.id === updatedAlarm.id ? updatedAlarm : a)));
    showToast('Alarm Updated', `Saved changes for ${updatedAlarm.name}`, 'info');
  }, [showToast]);

  const deleteAlarm = useCallback((id: string) => {
    const target = alarms.find((a) => a.id === id);
    setAlarms((prev) => prev.filter((a) => a.id !== id));
    showToast('Alarm Deleted', target ? `Removed ${target.name}` : 'Alarm removed', 'warning');
  }, [alarms, showToast]);

  const toggleAlarm = useCallback((id: string) => {
    setAlarms((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const nextState = !a.enabled;
          showToast(
            nextState ? 'Alarm Enabled' : 'Alarm Disabled',
            `${a.name} is now ${nextState ? 'active' : 'turned off'}`,
            nextState ? 'success' : 'info'
          );
          return { ...a, enabled: nextState, snoozedUntil: null };
        }
        return a;
      })
    );
  }, [showToast]);

  // Modal Handlers
  const openAddAlarmModal = useCallback((alarmToEdit?: Alarm | null) => {
    setEditingAlarm(alarmToEdit || null);
    setIsAlarmModalOpen(true);
  }, []);

  const closeAlarmModal = useCallback(() => {
    setIsAlarmModalOpen(false);
    setEditingAlarm(null);
  }, []);

  // City Handlers
  const addCity = useCallback((city: WorldCity) => {
    if (cities.some((c) => c.timezone === city.timezone)) {
      showToast('City Already Added', `${city.city} is already in your World Clock list`, 'info');
      return;
    }
    setCities((prev) => [...prev, city]);
    showToast('City Added', `Added ${city.city}, ${city.country}`, 'success');
  }, [cities, showToast]);

  const removeCity = useCallback((id: string) => {
    setCities((prev) => prev.filter((c) => c.id !== id));
    showToast('City Removed', 'Removed city from World Clock', 'info');
  }, [showToast]);

  // Settings
  const updateSettings = useCallback((newSettings: Partial<UserSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      showToast('Settings Updated', 'Your preferences have been saved', 'success');
      return updated;
    });
  }, [showToast]);

  const resetAllData = useCallback(() => {
    setAlarms(INITIAL_ALARMS);
    setCities(INITIAL_CITIES);
    setSettings(DEFAULT_SETTINGS);
    localStorage.removeItem(LOCAL_STORAGE_KEY_ALARMS);
    localStorage.removeItem(LOCAL_STORAGE_KEY_CITIES);
    localStorage.removeItem(LOCAL_STORAGE_KEY_SETTINGS);
    showToast('Reset Complete', 'Restored default settings and sample alarms', 'info');
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        activePage,
        setActivePage,
        currentTime,
        alarms,
        addAlarm,
        updateAlarm,
        deleteAlarm,
        toggleAlarm,
        triggerAlarmRing,
        ringingAlarm,
        snoozeRingingAlarm,
        stopRingingAlarm,
        isAlarmModalOpen,
        editingAlarm,
        openAddAlarmModal,
        closeAlarmModal,
        cities,
        addCity,
        removeCity,
        settings,
        updateSettings,
        resetAllData,
        searchQuery,
        setSearchQuery,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
