import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ToggleSwitch } from '../components/common/ToggleSwitch';
import { PRESET_SOUNDS } from '../constants';
import { audioService } from '../services/audioService';
import {
  Settings,
  Bell,
  Volume2,
  Clock,
  User,
  Sparkles,
  Shield,
  RotateCcw,
  Check,
  Vibrate,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, resetAllData, showToast } = useApp();

  const [userName, setUserName] = useState(settings.userName);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  const handleSaveName = () => {
    if (!userName.trim()) return;
    updateSettings({ userName: userName.trim() });
  };

  const handleTestSound = () => {
    audioService.previewSound(settings.defaultSound, settings.defaultVolume);
  };

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      showToast('Not Supported', 'Browser notifications are not supported in this browser', 'warning');
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        updateSettings({ notificationsEnabled: true });
        showToast('Notifications Enabled', 'You will receive alarm ring alerts in your browser', 'success');
      } else {
        updateSettings({ notificationsEnabled: false });
        showToast('Permission Denied', 'Browser notification permission was declined', 'warning');
      }
    } catch {
      showToast('Notification Error', 'Could not request notification permissions', 'error');
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-space">Settings</h2>
        <p className="text-xs text-slate-400 mt-1">
          Customize theme glow, time formats, default alarm preferences, and browser audio alerts.
        </p>
      </div>

      {/* User Profile Card */}
      <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white font-space flex items-center gap-2">
          <User className="w-4 h-4 text-purple-400" />
          User Profile
        </h3>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center font-bold text-xl text-white shadow-xl shadow-purple-500/30">
            {userName.charAt(0).toUpperCase()}
          </div>

          <div className="flex-1 w-full flex items-center space-x-3">
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Your Name"
              className="px-4 py-2.5 rounded-xl glass-input text-sm flex-1"
            />
            <button
              onClick={handleSaveName}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md transition cursor-pointer"
            >
              Save Name
            </button>
          </div>
        </div>
      </div>

      {/* Theme Glow Accent Selector */}
      <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white font-space flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          Theme Glow Accent
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { id: 'purple', label: 'Purple Nebula', color: 'bg-purple-600 border-purple-400' },
            { id: 'blue', label: 'Blue Aura', color: 'bg-blue-600 border-blue-400' },
            { id: 'pink', label: 'Rose Quartz', color: 'bg-pink-600 border-pink-400' },
            { id: 'emerald', label: 'Emerald Cyber', color: 'bg-emerald-600 border-emerald-400' },
          ].map((theme) => {
            const isSelected = settings.themeGlow === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => updateSettings({ themeGlow: theme.id as any })}
                className={`p-4 rounded-2xl glass-card flex items-center space-x-3 border transition cursor-pointer ${
                  isSelected
                    ? 'border-purple-500 bg-purple-500/20 shadow-lg shadow-purple-500/20'
                    : 'border-white/5 hover:bg-white/5'
                }`}
              >
                <span className={`w-4 h-4 rounded-full ${theme.color}`} />
                <span className="text-xs font-semibold text-slate-200">{theme.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time & Clock Preferences */}
      <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white font-space flex items-center gap-2">
          <Clock className="w-4 h-4 text-purple-400" />
          Time & Format Options
        </h3>

        <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
          <div>
            <p className="text-sm font-bold text-white">24-Hour Time Format</p>
            <p className="text-xs text-slate-400">Display clocks as 14:30 instead of 02:30 PM</p>
          </div>
          <ToggleSwitch
            checked={settings.use24Hour}
            onChange={(checked) => updateSettings({ use24Hour: checked })}
          />
        </div>
      </div>

      {/* Default Alarm Settings */}
      <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white font-space flex items-center gap-2">
          <Bell className="w-4 h-4 text-purple-400" />
          Default Alarm Preferences
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Default Sound */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Default Sound Preset
            </label>
            <div className="flex space-x-2">
              <select
                value={settings.defaultSound}
                onChange={(e) => updateSettings({ defaultSound: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl glass-input bg-slate-900 text-white"
              >
                {PRESET_SOUNDS.map((s) => (
                  <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                    {s.name}
                  </option>
                ))}
              </select>
              <button
                onClick={handleTestSound}
                title="Test Sound"
                className="p-2.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 transition cursor-pointer flex-shrink-0"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Default Volume */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-slate-300">Default Volume</label>
              <span className="text-xs font-mono text-purple-300">{settings.defaultVolume}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={settings.defaultVolume}
              onChange={(e) => updateSettings({ defaultVolume: Number(e.target.value) })}
              className="w-full accent-purple-500 bg-slate-800 rounded-lg cursor-pointer h-2 mt-2"
            />
          </div>

          {/* Default Snooze */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Default Snooze Duration
            </label>
            <select
              value={settings.defaultSnooze}
              onChange={(e) => updateSettings({ defaultSnooze: Number(e.target.value) })}
              className="w-full px-3 py-2 text-xs rounded-xl glass-input bg-slate-900 text-white"
            >
              <option value={5} className="bg-slate-900">5 Minutes</option>
              <option value={10} className="bg-slate-900">10 Minutes</option>
              <option value={15} className="bg-slate-900">15 Minutes</option>
              <option value={20} className="bg-slate-900">20 Minutes</option>
            </select>
          </div>

          {/* Browser Notifications Permission */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5">
            <div>
              <p className="text-xs font-bold text-white">Browser Notifications</p>
              <p className="text-[10px] text-slate-400">Desktop popup when alarms ring</p>
            </div>
            <button
              onClick={requestNotificationPermission}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                settings.notificationsEnabled
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-purple-600 text-white shadow-md'
              }`}
            >
              {settings.notificationsEnabled ? 'Enabled' : 'Request'}
            </button>
          </div>
        </div>
      </div>

      {/* About & Reset Section */}
      <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white font-space flex items-center gap-2">
          <Shield className="w-4 h-4 text-purple-400" />
          About App & Data
        </h3>

        <div className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 gap-4">
          <div>
            <p className="text-sm font-bold text-white">Aura Luxury Alarm Clock v1.0</p>
            <p className="text-xs text-slate-400">
              Designed with glassmorphism UI, Web Audio API synthesis, and LocalStorage persistence.
            </p>
          </div>

          <button
            onClick={() => setIsResetConfirmOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 font-bold text-xs transition cursor-pointer flex items-center space-x-1.5 flex-shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Data</span>
          </button>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="w-full max-w-sm glass-panel rounded-3xl p-6 border border-red-500/40 shadow-2xl space-y-4 text-center">
            <RotateCcw className="w-10 h-10 text-red-400 mx-auto" />
            <h3 className="text-lg font-bold text-white font-space">Reset All App Data?</h3>
            <p className="text-xs text-slate-300">
              This will restore default sample alarms, world cities, and reset settings to original values.
            </p>
            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setIsResetConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-xl glass-card text-xs font-bold text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  resetAllData();
                  setIsResetConfirmOpen(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs shadow-lg"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
