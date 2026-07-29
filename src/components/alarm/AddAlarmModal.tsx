import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Volume2, Bell, Vibrate, Clock, Sparkles, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Alarm, DayOfWeek, AlarmColor } from '../../types';
import { DAYS_SHORT, PRESET_SOUNDS } from '../../constants';
import { audioService } from '../../services/audioService';

export const AddAlarmModal: React.FC = () => {
  const { isAlarmModalOpen, closeAlarmModal, editingAlarm, addAlarm, updateAlarm, settings, showToast } = useApp();

  const [name, setName] = useState('Wake Up');
  const [hour, setHour] = useState(6);
  const [minute, setMinute] = useState(0);
  const [ampm, setAmpm] = useState<'AM' | 'PM'>('AM');
  const [repeatDays, setRepeatDays] = useState<DayOfWeek[]>([1, 2, 3, 4, 5]);
  const [sound, setSound] = useState(settings.defaultSound || 'celestial');
  const [volume, setVolume] = useState(settings.defaultVolume || 80);
  const [vibration, setVibration] = useState(true);
  const [snoozeDuration, setSnoozeDuration] = useState(settings.defaultSnooze || 10);
  const [color, setColor] = useState<AlarmColor>('purple');

  // Sync state when modal opens or editingAlarm changes
  useEffect(() => {
    if (editingAlarm) {
      setName(editingAlarm.name);
      const [h24, m] = editingAlarm.time.split(':').map(Number);
      setMinute(m || 0);
      
      if (settings.use24Hour) {
        setHour(h24);
      } else {
        const isPM = h24 >= 12;
        setAmpm(isPM ? 'PM' : 'AM');
        const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
        setHour(h12);
      }

      setRepeatDays(editingAlarm.repeatDays);
      setSound(editingAlarm.sound);
      setVolume(editingAlarm.volume);
      setVibration(editingAlarm.vibration);
      setSnoozeDuration(editingAlarm.snoozeDuration);
      setColor(editingAlarm.color);
    } else {
      // Default new alarm values
      setName('Wake Up');
      setHour(7);
      setMinute(0);
      setAmpm('AM');
      setRepeatDays([1, 2, 3, 4, 5]);
      setSound(settings.defaultSound || 'celestial');
      setVolume(settings.defaultVolume || 80);
      setVibration(true);
      setSnoozeDuration(settings.defaultSnooze || 10);
      setColor('purple');
    }
  }, [editingAlarm, isAlarmModalOpen, settings]);

  if (!isAlarmModalOpen) return null;

  const toggleDay = (day: DayOfWeek) => {
    if (repeatDays.includes(day)) {
      setRepeatDays(repeatDays.filter((d) => d !== day));
    } else {
      setRepeatDays([...repeatDays, day]);
    }
  };

  const setPresetDays = (preset: 'daily' | 'weekdays' | 'weekends' | 'none') => {
    if (preset === 'daily') setRepeatDays([0, 1, 2, 3, 4, 5, 6]);
    else if (preset === 'weekdays') setRepeatDays([1, 2, 3, 4, 5]);
    else if (preset === 'weekends') setRepeatDays([0, 6]);
    else setRepeatDays([]);
  };

  const handlePreviewSound = () => {
    audioService.previewSound(sound, volume);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast('Validation Error', 'Please enter an alarm label', 'warning');
      return;
    }

    // Convert time to 24h format "HH:mm"
    let h24 = hour;
    if (!settings.use24Hour) {
      if (ampm === 'PM' && hour < 12) h24 = hour + 12;
      if (ampm === 'AM' && hour === 12) h24 = 0;
    }

    const timeStr = `${h24.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;

    if (editingAlarm) {
      updateAlarm({
        ...editingAlarm,
        name: name.trim(),
        time: timeStr,
        repeatDays,
        sound,
        volume,
        vibration,
        snoozeDuration,
        color,
        enabled: true,
      });
    } else {
      addAlarm({
        name: name.trim(),
        time: timeStr,
        enabled: true,
        repeatDays,
        sound,
        volume,
        vibration,
        snoozeDuration,
        color,
      });
    }

    closeAlarmModal();
  };

  const colorsList: { id: AlarmColor; name: string; class: string }[] = [
    { id: 'purple', name: 'Purple', class: 'bg-purple-500 ring-purple-400' },
    { id: 'blue', name: 'Blue', class: 'bg-blue-500 ring-blue-400' },
    { id: 'pink', name: 'Pink', class: 'bg-pink-500 ring-pink-400' },
    { id: 'green', name: 'Green', class: 'bg-emerald-500 ring-emerald-400' },
    { id: 'red', name: 'Red', class: 'bg-red-500 ring-red-400' },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-lg glass-panel rounded-3xl p-6 border border-white/20 shadow-2xl shadow-purple-950/80 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white font-space">
                {editingAlarm ? 'Edit Alarm' : 'Add New Alarm'}
              </h3>
            </div>
            <button
              onClick={closeAlarmModal}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="space-y-5 py-4 overflow-y-auto pr-1 flex-1">
            {/* Time Picker */}
            <div className="p-4 rounded-2xl glass-card border border-white/10 flex flex-col items-center justify-center bg-gradient-to-b from-purple-900/20 to-transparent">
              <label className="text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2">
                Set Time
              </label>

              <div className="flex items-center space-x-3 text-white font-space">
                {/* Hour Select */}
                <select
                  value={hour}
                  onChange={(e) => setHour(Number(e.target.value))}
                  className="text-4xl sm:text-5xl font-bold bg-slate-900/80 border border-white/20 rounded-2xl px-3 py-2 text-center text-purple-300 focus:outline-none focus:border-purple-500"
                >
                  {Array.from({ length: settings.use24Hour ? 24 : 12 }).map((_, i) => {
                    const val = settings.use24Hour ? i : i + 1;
                    return (
                      <option key={val} value={val} className="bg-slate-900 text-white text-lg">
                        {val.toString().padStart(2, '0')}
                      </option>
                    );
                  })}
                </select>

                <span className="text-4xl font-bold text-slate-400">:</span>

                {/* Minute Select */}
                <select
                  value={minute}
                  onChange={(e) => setMinute(Number(e.target.value))}
                  className="text-4xl sm:text-5xl font-bold bg-slate-900/80 border border-white/20 rounded-2xl px-3 py-2 text-center text-purple-300 focus:outline-none focus:border-purple-500"
                >
                  {Array.from({ length: 60 }).map((_, i) => (
                    <option key={i} value={i} className="bg-slate-900 text-white text-lg">
                      {i.toString().padStart(2, '0')}
                    </option>
                  ))}
                </select>

                {/* AM / PM Toggle */}
                {!settings.use24Hour && (
                  <div className="flex flex-col space-y-1">
                    <button
                      type="button"
                      onClick={() => setAmpm('AM')}
                      className={`px-3 py-1 text-xs font-bold rounded-lg border transition ${
                        ampm === 'AM'
                          ? 'bg-purple-600 text-white border-purple-400 shadow-md'
                          : 'bg-slate-800 text-slate-400 border-white/5'
                      }`}
                    >
                      AM
                    </button>
                    <button
                      type="button"
                      onClick={() => setAmpm('PM')}
                      className={`px-3 py-1 text-xs font-bold rounded-lg border transition ${
                        ampm === 'PM'
                          ? 'bg-purple-600 text-white border-purple-400 shadow-md'
                          : 'bg-slate-800 text-slate-400 border-white/5'
                      }`}
                    >
                      PM
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Alarm Name Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Alarm Label / Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Wake Up, Gym, Study..."
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              />
              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {['Wake Up', 'Gym', 'Study', 'Meditation', 'Meeting', 'Medicine'].map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setName(label)}
                    className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 cursor-pointer transition"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Repeat Days */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300">Repeat Days</label>
                <div className="flex space-x-1.5 text-[10px]">
                  <button
                    type="button"
                    onClick={() => setPresetDays('daily')}
                    className="text-purple-300 hover:underline"
                  >
                    Daily
                  </button>
                  <span>•</span>
                  <button
                    type="button"
                    onClick={() => setPresetDays('weekdays')}
                    className="text-purple-300 hover:underline"
                  >
                    Weekdays
                  </button>
                  <span>•</span>
                  <button
                    type="button"
                    onClick={() => setPresetDays('weekends')}
                    className="text-purple-300 hover:underline"
                  >
                    Weekends
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {[1, 2, 3, 4, 5, 6, 0].map((dayNum) => {
                  const isSelected = repeatDays.includes(dayNum as DayOfWeek);
                  return (
                    <button
                      key={dayNum}
                      type="button"
                      onClick={() => toggleDay(dayNum as DayOfWeek)}
                      className={`py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                        isSelected
                          ? 'bg-purple-600 text-white border-purple-400 shadow-md shadow-purple-500/30'
                          : 'bg-slate-800/80 text-slate-400 border-white/5 hover:bg-slate-700/80'
                      }`}
                    >
                      {DAYS_SHORT[dayNum]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Alarm Sound Selector & Volume */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Alarm Sound
                </label>
                <div className="flex space-x-2">
                  <select
                    value={sound}
                    onChange={(e) => setSound(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl glass-input bg-slate-900 text-white"
                  >
                    {PRESET_SOUNDS.map((s) => (
                      <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handlePreviewSound}
                    title="Test Audio"
                    className="p-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 transition cursor-pointer flex-shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-semibold text-slate-300">Volume</label>
                  <span className="text-xs font-mono text-purple-300">{volume}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full accent-purple-500 bg-slate-800 rounded-lg cursor-pointer h-2"
                />
              </div>
            </div>

            {/* Snooze & Color Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Snooze Duration
                </label>
                <select
                  value={snoozeDuration}
                  onChange={(e) => setSnoozeDuration(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs rounded-xl glass-input bg-slate-900 text-white"
                >
                  <option value={5} className="bg-slate-900">5 Minutes</option>
                  <option value={10} className="bg-slate-900">10 Minutes</option>
                  <option value={15} className="bg-slate-900">15 Minutes</option>
                  <option value={20} className="bg-slate-900">20 Minutes</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Card Theme
                </label>
                <div className="flex space-x-2 pt-1">
                  {colorsList.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setColor(c.id)}
                      className={`w-6 h-6 rounded-full ${c.class} transition-all ${
                        color === c.id ? 'ring-2 ring-offset-2 ring-offset-slate-900 scale-110' : 'opacity-70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </form>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={closeAlarmModal}
              className="px-5 py-2.5 rounded-xl glass-card text-xs font-medium text-slate-300 hover:text-white transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-xs font-bold text-white shadow-lg shadow-purple-500/30 transition cursor-pointer flex items-center space-x-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{editingAlarm ? 'Save Changes' : 'Create Alarm'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
