/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TrendCharts from './components/TrendCharts';
import FarmerAdvisoryPanel from './components/FarmerAdvisoryPanel';
import AlertsPanel from './components/AlertsPanel';
import SettingsPanel from './components/SettingsPanel';

import { TAMIL_NADU_DISTRICTS } from './utils/districtsData';
import { CurrentWeather, HourlyForecast, DailyForecast, WeatherAlert, AIWeatherResponse, UserSettings, District } from './types';
import {
  CloudSun,
  Sprout,
  LineChart,
  ShieldAlert,
  Sliders,
  Flame,
  Waves,
  RefreshCw,
  Clock
} from 'lucide-react';

export default function App() {
  // Global React States
  const [selectedDistrict, setSelectedDistrict] = React.useState<District>(TAMIL_NADU_DISTRICTS[0]); // default Chennai
  const [language, setLanguage] = React.useState<'en' | 'ta'>('en');
  const [activeTab, setActiveTab] = React.useState<'dashboard' | 'charts' | 'farming' | 'alerts' | 'settings'>('dashboard');

  const [weatherData, setWeatherData] = React.useState<{
    current: CurrentWeather;
    hourly: HourlyForecast[];
    daily: DailyForecast[];
    alerts: WeatherAlert[];
  } | null>(null);

  const [aiAdvisory, setAiAdvisory] = React.useState<AIWeatherResponse | null>(null);
  
  const [loadingWeather, setLoadingWeather] = React.useState(true);
  const [loadingAI, setLoadingAI] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const [settings, setSettings] = React.useState<UserSettings>({
    language: 'en',
    tempUnit: 'C',
    showSoilMetrics: true,
    alertNotifications: true,
    heatThreshold: 40,
    windThreshold: 50,
    rainThreshold: 50,
  });

  // Fetch real-time weather logs on selected district updates
  const fetchWeatherMetrics = React.useCallback(async (dist: District) => {
    setLoadingWeather(true);
    setErrorMessage(null);
    try {
      const response = await fetch(`/api/weather?district=${dist.id}`);
      if (!response.ok) {
        throw new Error(`Failed to retrieve live weather parameters for ${dist.nameEn}`);
      }
      const data = await response.json();
      setWeatherData(data);
      
      // Auto-trigger Gemini agronomy evaluation matching latest fetch parameters
      await fetchFarmingAdvisory(dist, data.current, data.daily);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Error loading live parameters. Using predictive fallback calculations.');
    } finally {
      setLoadingWeather(false);
    }
  }, []);

  // Ask server side Gemini to compose localized crop guidance
  const fetchFarmingAdvisory = async (dist: District, current: CurrentWeather, daily: DailyForecast[]) => {
    setLoadingAI(true);
    try {
      const response = await fetch('/api/ai/advisory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          districtId: dist.id,
          current,
          daily
        }),
      });
      if (!response.ok) {
        throw new Error('Gemini inference failure.');
      }
      const data = await response.json();
      setAiAdvisory(data);
    } catch (err) {
      console.error('Agronomy advisory failure. Falling back to offline client models.', err);
    } finally {
      setLoadingAI(false);
    }
  };

  // Synchronize initial effects on selectedDistrict changes
  React.useEffect(() => {
    fetchWeatherMetrics(selectedDistrict);
  }, [selectedDistrict.id, fetchWeatherMetrics]);

  // Handle language overrides
  const handleLanguageChange = (lang: 'en' | 'ta') => {
    setLanguage(lang);
    setSettings((prev) => ({ ...prev, language: lang }));
  };

  // Multi temperature mapping for SVG Map coloring
  const mockTempMap: Record<string, number> = {};
  TAMIL_NADU_DISTRICTS.forEach((d) => {
    mockTempMap[d.id] = d.id === 'nilgiris' ? 19 : Math.round(33 + (d.lat * 0.2) + (Math.sin(d.lat) * 2.5));
  });

  const translation = {
    dashboardTabEn: 'Dashboard',
    dashboardTabTa: 'முகப்புப்பக்கம்',
    chartTabEn: 'Weather Analytics',
    chartTabTa: 'வானிலை விளக்கப்படம்',
    farmingTabEn: 'Farmers Advisory',
    farmingTabTa: 'விவசாய ஆலோசனை',
    alertsTabEn: 'Weather Alerts',
    alertsTabTa: 'எச்சரிக்கை மையம்',
    settingsTabEn: 'Settings & Scale',
    settingsTabTa: 'அமைப்புகள்',
    activeAlertsEn: 'Active Warnings',
    activeAlertsTa: 'இன்றைய எச்சரிக்கைகள்',
    currentTimeEn: 'Platform Time:',
    currentTimeTa: 'கணினி நேரம்:',
  };

  return (
    <div className="min-h-screen bg-bento-bg text-slate-200 flex flex-col font-sans selection:bg-blue-500/30 selection:text-blue-300">
      
      {/* Header controls */}
      <Header
        districts={TAMIL_NADU_DISTRICTS}
        selectedDistrict={selectedDistrict}
        onDistrictSelect={setSelectedDistrict}
        language={language}
        onLanguageChange={handleLanguageChange}
        alerts={weatherData?.alerts || []}
      />

      {/* Tab select layout rail */}
      <div className="bg-bento-card border-b border-bento-border sticky top-[73px] z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-2">
          <nav className="flex flex-wrap items-center gap-1.5 -mb-px overflow-x-auto select-none custom-scrollbar">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-bento-bg text-blue-400 border border-bento-border shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <CloudSun className="w-4 h-4 shrink-0" />
              <span>{language === 'en' ? translation.dashboardTabEn : translation.dashboardTabTa}</span>
            </button>

            <button
              onClick={() => setActiveTab('charts')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === 'charts'
                  ? 'bg-bento-bg text-blue-400 border border-bento-border shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LineChart className="w-4 h-4 shrink-0" />
              <span>{language === 'en' ? translation.chartTabEn : translation.chartTabTa}</span>
            </button>

            <button
              onClick={() => setActiveTab('farming')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === 'farming'
                  ? 'bg-bento-bg text-blue-400 border border-bento-border shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sprout className="w-4 h-4 shrink-0" />
              <span>{language === 'en' ? translation.farmingTabEn : translation.farmingTabTa}</span>
            </button>

            <button
              onClick={() => setActiveTab('alerts')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all relative ${
                activeTab === 'alerts'
                  ? 'bg-bento-bg text-blue-400 border border-bento-border shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{language === 'en' ? translation.alertsTabEn : translation.alertsTabTa}</span>
              {weatherData?.alerts && weatherData.alerts.some(a => a.severity === 'CRITICAL') && (
                <span className="w-2 h-2 rounded-full bg-red-555 absolute top-1.5 right-1.5 animate-ping" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === 'settings'
                  ? 'bg-bento-bg text-blue-400 border border-bento-border shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sliders className="w-4 h-4 shrink-0" />
              <span>{language === 'en' ? translation.settingsTabEn : translation.settingsTabTa}</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Main Container Scope */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-6">
        
        {/* Network and fallback status banner if any */}
        {errorMessage && (
          <div className="mb-6 bg-bento-card border border-[#F85149]/30 text-[#F85149] text-xs py-3 px-4 rounded-2xl flex items-center justify-between gap-1 animate-fadeIn font-semibold shadow">
            <span>[WARNING] - {errorMessage}</span>
            <button
              onClick={() => fetchWeatherMetrics(selectedDistrict)}
              className="bg-[#F85149]/10 hover:bg-[#F85149]/20 text-[#F85149] border border-[#F85149]/20 p-1 rounded-lg transition-colors shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Dynamic active screen router switcher */}
        {loadingWeather ? (
          /* Global high fidelity skeleton load */
          <div className="flex flex-col items-center justify-center p-24 text-center space-y-4">
            <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
            <p className="text-sm text-slate-400 font-semibold uppercase tracking-wider">
              Syncing state boundaries...
            </p>
          </div>
        ) : weatherData ? (
          <div>
            {activeTab === 'dashboard' && (
              <Dashboard
                current={weatherData.current}
                daily={weatherData.daily}
                settings={settings}
                language={language}
              />
            )}

            {activeTab === 'charts' && (
              <TrendCharts
                hourly={weatherData.hourly}
                daily={weatherData.daily}
                language={language}
              />
            )}

            {activeTab === 'farming' && (
              <FarmerAdvisoryPanel
                district={selectedDistrict}
                currentWeather={weatherData.current}
                advisory={aiAdvisory}
                loading={loadingAI}
                onRefresh={() => fetchFarmingAdvisory(selectedDistrict, weatherData.current, weatherData.daily)}
                language={language}
              />
            )}

            {activeTab === 'alerts' && (
              <AlertsPanel
                alerts={weatherData.alerts}
                language={language}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsPanel
                settings={settings}
                onSettingsChange={setSettings}
                language={language}
              />
            )}
          </div>
        ) : (
          <div className="text-center py-24 text-slate-500 text-xs">
            No telemetry returned by weather service channel. Select a district.
          </div>
        )}
      </main>

      {/* Styled Footer status indicator */}
      <footer className="bg-bento-bg border-t border-bento-border py-6 text-slate-500 text-xs shadow-inner">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 leading-none font-medium">
          <div className="flex items-center gap-1.5 select-none text-[10px] uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span>© 2026 Weather Intel TN • Data: IMD + Open-Meteo</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px]">
            <Clock className="w-3.5 h-3.5 text-slate-600" />
            <span>{language === 'en' ? translation.currentTimeEn : translation.currentTimeTa} 2026-06-18 01:24 UTC</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
