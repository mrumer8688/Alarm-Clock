import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CityClockCard } from '../components/worldclock/CityClockCard';
import { Plus, Globe, Search, X, Check } from 'lucide-react';
import { AVAILABLE_ALL_CITIES } from '../constants';
import { WorldCity } from '../types';

export const WorldClockPage: React.FC = () => {
  const { cities, addCity, searchQuery, setSearchQuery } = useApp();
  const [isAddCityOpen, setIsAddCityOpen] = useState(false);
  const [citySearch, setCitySearch] = useState('');

  // Cities matching main search or page search
  const filteredUserCities = cities.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q);
  });

  // Modal searchable cities list
  const availableToAdd = AVAILABLE_ALL_CITIES.filter((c) => {
    const isAlreadyAdded = cities.some((userC) => userC.timezone === c.timezone);
    if (isAlreadyAdded) return false;

    if (!citySearch.trim()) return true;
    const q = citySearch.toLowerCase();
    return c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q);
  });

  const handleSelectCity = (city: WorldCity) => {
    addCity(city);
    setIsAddCityOpen(false);
    setCitySearch('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-space">World Clock</h2>
          <p className="text-xs text-slate-400 mt-1">
            Track real-time digital clocks across major international timezones.
          </p>
        </div>

        <button
          onClick={() => setIsAddCityOpen(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-purple-500/30 flex items-center space-x-2 transition transform hover:scale-105 cursor-pointer flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add City</span>
        </button>
      </div>

      {/* Grid of Cities */}
      {filteredUserCities.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredUserCities.map((city) => (
            <CityClockCard key={city.id} city={city} />
          ))}
        </div>
      ) : (
        <div className="py-16 px-6 glass-card rounded-3xl text-center border border-white/10 max-w-md mx-auto my-8">
          <Globe className="w-12 h-12 text-purple-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white font-space">No Cities Found</h3>
          <p className="text-xs text-slate-400 mt-1 mb-6">
            {searchQuery ? `No cities matched "${searchQuery}"` : 'Your World Clock list is empty.'}
          </p>
          <button
            onClick={() => setIsAddCityOpen(true)}
            className="px-6 py-3 rounded-2xl bg-purple-600 text-white font-bold text-xs shadow-lg cursor-pointer"
          >
            + Add World City
          </button>
        </div>
      )}

      {/* Add City Modal */}
      {isAddCityOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="w-full max-w-lg glass-panel rounded-3xl p-6 border border-white/20 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-lg font-bold text-white font-space flex items-center gap-2">
                <Globe className="w-5 h-5 text-purple-400" />
                Add World City
              </h3>
              <button
                onClick={() => setIsAddCityOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* City Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={citySearch}
                onChange={(e) => setCitySearch(e.target.value)}
                placeholder="Search city or country (e.g., Tokyo, London, Sydney)..."
                className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl glass-input placeholder:text-slate-500"
              />
            </div>

            {/* Available Cities List */}
            <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
              {availableToAdd.length > 0 ? (
                availableToAdd.map((city) => (
                  <div
                    key={city.id}
                    onClick={() => handleSelectCity(city)}
                    className="flex items-center justify-between p-3 rounded-2xl glass-card hover:bg-white/10 transition cursor-pointer border border-white/5"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{city.flagEmoji || '🌐'}</span>
                      <div>
                        <p className="text-sm font-bold text-white">{city.city}</p>
                        <p className="text-xs text-slate-400">{city.country}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-purple-300 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
                      {city.timezone}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 text-center py-6">
                  No additional cities available matching your query.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
