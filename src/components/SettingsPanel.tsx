/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { UserSettings } from '../types';
import { Settings, Sliders, Volume2, Database, ShieldCheck, Check } from 'lucide-react';

interface SettingsPanelProps {
  settings: UserSettings;
  onSettingsChange: (settings: UserSettings) => void;
  language: 'en' | 'ta';
}

export default function SettingsPanel({ settings, onSettingsChange, language }: SettingsPanelProps) {
  const [success, setSuccess] = React.useState(false);

  const t = {
    titleEn: 'Platform Settings & Thresholds',
    titleTa: 'அமைப்புகள் மற்றும் தனிப்பயன் வரம்புகள்',
    descEn: 'Configure customized meteorological warnings and unit selections',
    descTa: 'வானிலை விழிப்பூட்டல்கள் மற்றும் அலகுகளை உங்கள் விருப்பத்திற்கேற்ப அமைக்கவும்',
    tempUnitEn: 'Temperature Unit',
    tempUnitTa: 'வெப்பநிலை அலகு',
    soilToggleEn: 'Show Agro-Soil Metrics',
    soilToggleTa: 'மண் ஈரப்பதம் அறிக்கை காட்டு',
    notifyToggleEn: 'Enable Sound Warnings',
    notifyToggleTa: 'ஒலி விழிப்பூட்டல்களை அனுமதி',
    heatThresholdEn: 'Heatwave Alarm Trigger (°C)',
    heatThresholdTa: 'வெப்பநிலை எச்சரிக்கை வரம்பு (°C)',
    windThresholdEn: 'Cyclone Alarm Trigger (km/h)',
    windThresholdTa: 'காற்று வேகம் எச்சரிக்கை வரம்பு (கி.மீ/மணி)',
    rainThresholdEn: 'Flooding Rain Alarm Trigger (mm)',
    rainThresholdTa: 'கனமழை எச்சரிக்கை வரம்பு (மி.மீ)',
    sysTitleEn: 'Meteorological Pipeline Infrastructure',
    sysTitleTa: 'வானிலை தரவு கட்டமைப்பு விபரம்',
    sysDescEn: 'Hardware layers and API endpoints routing',
    sysDescTa: 'கணினி அமைப்புகள் மற்றும் தரவு சேவைகள் அடுக்கு',
    saveBtnEn: 'Save Preferences',
    saveBtnTa: 'அமைப்புகளைச் சேமி',
    savedEn: 'Preferences updated successfully',
    savedTa: 'விருப்பங்கள் வெற்றிகரமாகச் சேமிக்கப்பட்டன',
  };

  const handleUnitToggle = (unit: 'C' | 'F') => {
    onSettingsChange({ ...settings, tempUnit: unit });
  };

  const handleSliderChange = (field: keyof UserSettings, value: number) => {
    onSettingsChange({ ...settings, [field]: value });
  };

  const handleToggle = (field: 'showSoilMetrics' | 'alertNotifications') => {
    onSettingsChange({ ...settings, [field]: !settings[field] });
  };

  const saveSettings = () => {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Parameters configuration */}
      <div className="lg:col-span-2 bg-bento-card border border-bento-border rounded-3xl p-6 shadow-xl">
        <h3 className="text-md sm:text-lg font-bold text-white flex items-center gap-2 border-b border-bento-border pb-4 leading-none">
          <Settings className="w-5 h-5 text-blue-400 border border-bento-border p-0.5 rounded" />
          {language === 'en' ? t.titleEn : t.titleTa}
        </h3>

        <div className="mt-6 space-y-6">
          {/* Temperature unit settings */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-bento-bg border border-bento-border rounded-2xl p-4">
            <div>
              <h4 className="text-xs font-bold text-slate-200">
                {language === 'en' ? t.tempUnitEn : t.tempUnitTa}
              </h4>
              <span className="text-[10px] text-slate-500 font-medium leading-none">Select your preferred system metric scale</span>
            </div>
            <div className="flex bg-bento-card p-1 border border-bento-border rounded-xl w-fit">
              <button
                onClick={() => handleUnitToggle('C')}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  settings.tempUnit === 'C' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                °C (Celsius)
              </button>
              <button
                onClick={() => handleUnitToggle('F')}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  settings.tempUnit === 'F' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                °F (Fahrenheit)
              </button>
            </div>
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center justify-between bg-bento-bg border border-bento-border rounded-2xl p-4">
              <div>
                <h4 className="text-xs font-bold text-slate-200">
                  {language === 'en' ? t.soilToggleEn : t.soilToggleTa}
                </h4>
                <span className="text-[10px] text-slate-500 font-medium">Render underground agricultural stats</span>
              </div>
              <button
                onClick={() => handleToggle('showSoilMetrics')}
                className={`w-11 h-6 rounded-full transition-all relative outline-none border border-bento-border ${
                  settings.showSoilMetrics ? 'bg-blue-600' : 'bg-bento-card'
                }`}
              >
                <span className={`w-4 h-4 rounded-full bg-slate-100 absolute top-0.5 transition-all ${
                  settings.showSoilMetrics ? 'right-0.5' : 'left-0.5'
                }`} />
              </button>
            </div>

            <div className="flex items-center justify-between bg-bento-bg border border-bento-border rounded-2xl p-4">
              <div>
                <h4 className="text-xs font-bold text-slate-200">
                  {language === 'en' ? t.notifyToggleEn : t.notifyToggleTa}
                </h4>
                <span className="text-[10px] text-slate-400 font-medium">Bypass system silence for warnings</span>
              </div>
              <button
                onClick={() => handleToggle('alertNotifications')}
                className={`w-11 h-6 rounded-full transition-all relative outline-none border border-bento-border ${
                  settings.alertNotifications ? 'bg-blue-600' : 'bg-bento-card'
                }`}
              >
                <span className={`w-4 h-4 rounded-full bg-slate-100 absolute top-0.5 transition-all ${
                  settings.alertNotifications ? 'right-0.5' : 'left-0.5'
                }`} />
              </button>
            </div>
          </div>

          {/* Custom Alert Sliders thresholds */}
          <div className="bg-bento-bg border border-bento-border rounded-2xl p-4 space-y-5">
            <h4 className="text-xs font-bold flex items-center gap-1.5 text-slate-200 border-b border-bento-border pb-2.5 uppercase tracking-wider">
              <Sliders className="w-4 h-4 text-blue-400" />
              Customized Warning Threshold Sliders
            </h4>

            {/* Slider 1: Heatwave */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">
                  {language === 'en' ? t.heatThresholdEn : t.heatThresholdTa}
                </span>
                <span className="font-mono text-xs font-bold text-orange-400 bg-orange-500/10 border border-orange-500/10 rounded px-2 py-0.5">
                  {settings.heatThreshold}°C
                </span>
              </div>
              <input
                type="range"
                min="30"
                max="45"
                value={settings.heatThreshold}
                onChange={(e) => handleSliderChange('heatThreshold', Number(e.target.value))}
                className="w-full accent-blue-600 bg-bento-card h-1.5 rounded-lg appearance-none outline-none cursor-pointer"
              />
            </div>

            {/* Slider 2: Cyclone */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">
                  {language === 'en' ? t.windThresholdEn : t.windThresholdTa}
                </span>
                <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/10 rounded px-2 py-0.5">
                  {settings.windThreshold} km/h
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="70"
                value={settings.windThreshold}
                onChange={(e) => handleSliderChange('windThreshold', Number(e.target.value))}
                className="w-full accent-blue-600 bg-bento-card h-1.5 rounded-lg appearance-none outline-none cursor-pointer"
              />
            </div>

            {/* Slider 3: Heavy Rain */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">
                  {language === 'en' ? t.rainThresholdEn : t.rainThresholdTa}
                </span>
                <span className="font-mono text-xs font-bold text-teal-400 bg-teal-500/10 border border-teal-500/10 rounded px-2 py-0.5">
                  {settings.rainThreshold} mm
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={settings.rainThreshold}
                onChange={(e) => handleSliderChange('rainThreshold', Number(e.target.value))}
                className="w-full accent-blue-600 bg-bento-card h-1.5 rounded-lg appearance-none outline-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="mt-6 pt-4 border-t border-bento-border flex items-center justify-between">
          <span>{/* empty spacer */}</span>
          <button
            onClick={saveSettings}
            className="bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-lg transition-transform hover:scale-[1.02] flex items-center gap-1.5"
          >
            {success ? <Check className="w-4 h-4" /> : null}
            {language === 'en' ? t.saveBtnEn : t.saveBtnTa}
          </button>
        </div>

        {success && (
          <div className="mt-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-3 text-center text-xs text-emerald-400 font-semibold animate-fadeIn">
            {language === 'en' ? t.savedEn : t.savedTa}
          </div>
        )}
      </div>

      {/* System specifications / environmental logs */}
      <div className="bg-bento-card border border-bento-border rounded-3xl p-6 shadow-xl flex flex-col justify-between h-fit">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wide border-b border-bento-border pb-3 leading-none">
            <Database className="w-4 h-4 text-blue-400" />
            {language === 'en' ? t.sysTitleEn : t.sysTitleTa}
          </h3>

          <div className="mt-4 space-y-3 font-mono text-[10px] text-slate-400">
            <div className="bg-bento-bg border border-bento-border rounded-xl p-3">
              <span className="text-slate-500 font-bold block uppercase leading-none">CRAWLER STATUS</span>
              <span className="text-blue-400 font-bold mt-1.5 block flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                ONLINE (AUTO FAILOVER ACTIVE)
              </span>
            </div>

            <div className="bg-bento-bg border border-bento-border rounded-xl p-3">
              <span className="text-slate-500 font-bold block uppercase leading-none">PRIMARY ENDPOINT</span>
              <span className="text-slate-300 mt-1.5 block truncate">api.open-meteo.com/v1/forecast</span>
            </div>

            <div className="bg-bento-bg border border-bento-border rounded-xl p-3">
              <span className="text-slate-500 font-bold block uppercase leading-none">FALLBACK SERVICE</span>
              <span className="text-slate-300 mt-1.5 block">IMD-Alert Synthetic Mapping v1.2</span>
            </div>

            <div className="bg-bento-bg border border-bento-border rounded-xl p-3">
              <span className="text-slate-500 font-bold block uppercase leading-none">AI ACCELERATION</span>
              <span className="text-blue-400 font-bold mt-1.5 block text-xs flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                GEMINI 3.5 FLASH (ACTIVE)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
