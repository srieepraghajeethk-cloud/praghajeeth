/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sun, CloudRain, Bell, Search, Globe, ChevronDown, Flame, Waves } from 'lucide-react';
import { District, WeatherAlert } from '../types';

interface HeaderProps {
  districts: District[];
  selectedDistrict: District;
  onDistrictSelect: (dist: District) => void;
  language: 'en' | 'ta';
  onLanguageChange: (lang: 'en' | 'ta') => void;
  alerts: WeatherAlert[];
}

export default function Header({
  districts,
  selectedDistrict,
  onDistrictSelect,
  language,
  onLanguageChange,
  alerts,
}: HeaderProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [showDropdown, setShowDropdown] = React.useState(false);

  const filteredDistricts = districts.filter(d =>
    d.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.nameTa.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCriticalAlerts = alerts.filter(a => a.severity === 'CRITICAL');

  const t = {
    titleEn: 'Tamil Nadu Weather Intel',
    titleTa: 'தமிழ்நாடு வானிலை தகவல் மையம்',
    subtitleEn: 'Regional Meteorological Center | Chennai',
    subtitleTa: 'விவசாய-வானிலை கண்காணிப்பு போர்டல்',
    searchPlaceholderEn: 'Search district...',
    searchPlaceholderTa: 'மாவட்டம் தேடுக...',
    languageBtnEn: 'தமிழ் (Ta)',
    languageBtnTa: 'English (En)',
    tickerAlertEn: 'CRITICAL ALERT:',
    tickerAlertTa: 'அவசர எச்சரிக்கை:',
    noAlertsEn: 'All districts reporting within safe limits',
    noAlertsTa: 'அனைத்து மாவட்டங்களின் வானிலை பாதுகாப்பான வரம்பில் உள்ளது',
  };

  return (
    <header className="bg-bento-card border-b border-bento-border sticky top-0 z-40 shadow-xl">
      {/* Dynamic Emergency Live Ticker */}
      <div className="bg-red-950/80 h-9 overflow-hidden flex items-center border-b border-bento-border text-white text-xs font-medium">
        <div className="bg-red-700 px-4 py-2 flex items-center gap-1.5 font-bold uppercase shrink-0 animate-pulse tracking-wide">
          <Bell className="w-3.5 h-3.5" />
          <span>{language === 'en' ? t.tickerAlertEn : t.tickerAlertTa}</span>
        </div>
        <div className="overflow-hidden relative w-full h-full flex items-center">
          <div className="animate-marquee whitespace-nowrap flex gap-12 absolute pl-8">
            {activeCriticalAlerts.length > 0 ? (
              activeCriticalAlerts.map(alert => (
                <span key={alert.id} className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-red-100">
                  {alert.type === 'HEATWAVE' ? <Flame className="w-4 h-4 text-orange-400" /> : <Waves className="w-4 h-4 text-cyan-300" />}
                  <span>
                    [{language === 'en' ? alert.districtName : alert.districtNameTa}] - {language === 'en' ? alert.titleEn : alert.titleTa}: {language === 'en' ? alert.descEn : alert.descTa}
                  </span>
                </span>
              ))
            ) : (
              <span className="text-slate-300 text-xs font-light">
                {language === 'en' ? t.noAlertsEn : t.noAlertsTa}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Branding Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/10">
            TN
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white leading-none">
              {language === 'en' ? t.titleEn : t.titleTa}
            </h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">
              {language === 'en' ? t.subtitleEn : t.subtitleTa}
            </p>
          </div>
        </div>

        {/* Action Controls & District Selector */}
        <div className="flex flex-wrap items-center gap-3.5">
          {/* Custom District Selector with Search dropdown */}
          <div className="relative w-full sm:w-60">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="w-full bg-bento-bg hover:bg-bento-card-hover text-slate-200 px-4 py-2 rounded-xl flex items-center justify-between text-sm font-medium border border-bento-border transition-colors focus:ring-2 focus:ring-blue-500/40 outline-none"
            >
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-400" />
                {language === 'en' ? selectedDistrict.nameEn : selectedDistrict.nameTa}
              </span>
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </button>

            {showDropdown && (
              <div className="absolute right-0 left-0 mt-2 bg-bento-bg border border-bento-border rounded-xl shadow-2xl z-50 overflow-hidden max-h-72 flex flex-col">
                <div className="p-2 border-b border-bento-border flex items-center gap-2 bg-bento-bg/50">
                  <Search className="w-4 h-4 text-slate-500 shrink-0" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={language === 'en' ? t.searchPlaceholderEn : t.searchPlaceholderTa}
                    className="w-full bg-transparent text-slate-200 text-xs border-none outline-none py-1"
                  />
                </div>
                <div className="overflow-y-auto flex-1 divide-y divide-bento-border custom-scrollbar">
                  {filteredDistricts.length > 0 ? (
                    filteredDistricts.map(dist => (
                      <button
                        key={dist.id}
                        onClick={() => {
                          onDistrictSelect(dist);
                          setShowDropdown(false);
                          setSearchTerm('');
                        }}
                        className={`w-full text-left px-4 py-2.5 text-xs font-medium transition-colors flex items-center justify-between ${
                          dist.id === selectedDistrict.id
                            ? 'bg-blue-600/10 text-blue-400 font-semibold'
                            : 'text-slate-300 hover:bg-bento-card-hover hover:text-white'
                        }`}
                      >
                        <span>{language === 'en' ? dist.nameEn : dist.nameTa}</span>
                        <span className="text-[10px] uppercase font-mono text-slate-550 tracking-wider">
                          {dist.region}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-xs text-slate-500 text-center">
                      {language === 'en' ? 'No districts found' : 'மாவட்டம் எதுவுமில்லை'}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Lang Selector Toggle */}
          <button
            onClick={() => onLanguageChange(language === 'en' ? 'ta' : 'en')}
            className="flex items-center gap-2 bg-bento-bg hover:bg-bento-card-hover border border-bento-border text-slate-300 hover:text-white px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors"
          >
            <Sun className="w-3.5 h-3.5 text-orange-400" />
            <span>{language === 'en' ? t.languageBtnEn : t.languageBtnTa}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
