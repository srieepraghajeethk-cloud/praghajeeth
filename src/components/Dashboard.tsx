/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CurrentWeather, DailyForecast, UserSettings } from '../types';
import {
  Sun,
  CloudSun,
  CloudRain,
  Compass,
  Thermometer,
  Wind,
  Droplet,
  Compass as WindCompass,
  Eye,
  Info,
  Calendar,
  Waves
} from 'lucide-react';

interface DashboardProps {
  current: CurrentWeather;
  daily: DailyForecast[];
  settings: UserSettings;
  language: 'en' | 'ta';
}

export default function Dashboard({ current, daily, settings, language }: DashboardProps) {
  // Convert temperature metric safely
  const formatTemp = (celsius: number) => {
    if (settings.tempUnit === 'F') {
      return `${Math.round((celsius * 9) / 5 + 32)}°F`;
    }
    return `${Math.round(celsius)}°C`;
  };

  // Convert Wind Direction Degrees to Compass Cardinal Label
  const getWindDirectionLabel = (deg: number) => {
    const directionsEn = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const directionsTa = ['வடை', 'வடகிழக்கு', 'கிழக்கு', 'தென்கிழக்கு', 'தெற்கு', 'தென்மேற்கு', 'மேற்கு', 'வடமேற்கு'];
    const index = Math.round(deg / 45) % 8;
    return language === 'en' ? directionsEn[index] : directionsTa[index];
  };

  // Evaluate UV level text
  const getUVStatus = (uv: number) => {
    if (uv <= 2) return { text: language === 'en' ? 'LOW' : 'குறைவு', style: 'text-emerald-450 bg-emerald-500/10 border-emerald-500/10' };
    if (uv <= 5) return { text: language === 'en' ? 'MODERATE' : 'மிதமானது', style: 'text-yellow-450 bg-yellow-500/10 border-yellow-500/10' };
    if (uv <= 7) return { text: language === 'en' ? 'HIGH' : 'அதிகம்', style: 'text-orange-450 bg-orange-500/10 border-orange-500/10' };
    return { text: language === 'en' ? 'VERY HIGH' : 'மிக அதிகம்', style: 'text-red-450 bg-red-500/10 border-red-500/10' };
  };

  const uvMeta = getUVStatus(current.uvIndex);

  const t = {
    apparentEn: 'RealFeel apparent index',
    apparentTa: 'இயல்பான வெப்பநிலை உணர்வு',
    humidityEn: 'Humidity Log',
    humidityTa: 'மண்ணின் ஈரப்பதம்',
    windEn: 'Wind Vector',
    windTa: 'காற்றின் வேகம்',
    pressureEn: 'Air Pressure',
    pressureTa: 'காற்றழுத்தம்',
    uvEn: 'UV Hazard Index',
    uvTa: 'புற ஊதாக் கதிர் குறியீடு',
    visibilityEn: 'Visibility',
    visibilityTa: 'பார்வைத் திறன்',
    rainfallTitleEn: 'Precipitation',
    rainfallTitleTa: 'மழைப்பொழிவு',
    weeklyEn: '7-Day Extended Weather Outlook',
    weeklyTa: '7-நாள் விரிவாக்கப்பட்ட வானிலை அறிக்கை',
    maxEn: 'Max',
    maxTa: 'அதிகபட்சம்',
    minEn: 'Min',
    minTa: 'குறைந்தபட்சம்',
  };

  // Maps condition code to weather visual icon
  const renderWeatherIcon = (code: number, sizeClass = 'w-6 h-6') => {
    if (code === 0 || code === 1) return <Sun className={`${sizeClass} text-orange-400`} />;
    if (code === 2 || code === 3) return <CloudSun className={`${sizeClass} text-slate-400`} />;
    if (code >= 51 && code <= 67) return <CloudRain className={`${sizeClass} text-sky-400`} />;
    if (code >= 80 && code <= 82) return <CloudRain className={`${sizeClass} text-cyan-400`} />;
    if (code >= 95) return <Waves className={`${sizeClass} text-red-400`} />;
    return <Sun className={`${sizeClass} text-amber-400`} />;
  };

  return (
    <div className="space-y-6">
      {/* Current weather primary bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Main temperature gauge hero panel */}
        <div className="md:col-span-2 bg-bento-card border border-bento-border rounded-3xl p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-25">
            <svg className="w-32 h-32 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.42 1.42c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L5.99 4.58zm12.02 12.02a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.42 1.42c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41l-1.42-1.42zm-12.02 0l-1.42 1.42a.996.996 0 101.41 1.41l1.42-1.42a.996.996 0 000-1.41.996.996 0 00-1.41 0zM18.01 4.58l-1.42 1.42a.996.996 0 101.41 1.41l1.42-1.42a.996.996 0 000-1.41.996.996 0 00-1.41 0z" />
            </svg>
          </div>
          
          <div className="flex items-center justify-between z-10">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#58A6FF]">REAL-TIME WEATHER</span>
            <span className="bg-blue-650/10 text-[#58A6FF] text-[10px] px-2 py-0.5 rounded-full font-bold border border-bento-border uppercase font-mono">
              STA_OK
            </span>
          </div>

          <div className="mt-6 flex items-end gap-6 z-10">
            {renderWeatherIcon(current.weatherCode, 'w-16 h-16 shrink-0')}
            <div className="pb-2">
              <span className="font-mono text-6xl sm:text-7xl font-black text-white leading-none block">
                {formatTemp(current.temperature)}
              </span>
              <span className="text-xl font-medium text-slate-100 mt-2 block">
                {language === 'en' ? current.conditionEn : current.conditionTa}
              </span>
            </div>
          </div>

          <div className="mt-8 border-t border-bento-border pt-4 flex justify-between items-center z-10 text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5 font-medium">
              <Thermometer className="w-4 h-4 text-orange-400 shrink-0" />
              <span>{language === 'en' ? t.apparentEn : t.apparentTa}</span>
            </div>
            <span className="font-mono font-bold text-slate-100">
              {formatTemp(current.temperature - 1)}
            </span>
          </div>
        </div>

        {/* Current sub parameters grid block 1 */}
        <div className="bg-bento-card border border-bento-border rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-bento-border pb-3 leading-none">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400">
              {language === 'en' ? t.humidityEn : t.humidityTa}
            </span>
            <Droplet className="w-4 h-4 text-sky-400" />
          </div>
          <div className="mt-4 flex-1 flex flex-col justify-center">
            <span className="font-mono text-3xl font-bold tracking-tight text-white block">
              {current.humidity}%
            </span>
            <div className="w-full bg-bento-bg h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-sky-400 h-full rounded-full" style={{ width: `${current.humidity}%` }} />
            </div>
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-3 block leading-none">Typical coastal ambient moisture range</span>
        </div>

        {/* Current sub parameters grid block 2 */}
        <div className="bg-bento-card border border-bento-border rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-bento-border pb-3 leading-none">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400">
              {language === 'en' ? t.windEn : t.windTa}
            </span>
            <Wind className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-4 flex-1 flex flex-col justify-center">
            <span className="font-mono text-3xl font-bold tracking-tight text-white block">
              {current.windSpeed} <span className="text-xs font-normal text-slate-500">km/h</span>
            </span>
            <span className="text-xs font-bold text-slate-350 mt-2 block flex items-center gap-1">
              <WindCompass className="w-3.5 h-3.5 text-slate-400" style={{ transform: `rotate(${current.windDirection}deg)` }} />
              Direction: {current.windDirection}° ({getWindDirectionLabel(current.windDirection)})
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-3 block leading-none">Anemometer wind sweeps</span>
        </div>

      </div>

      {/* Extra sub parameters row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* Air pressure */}
        <div className="bg-bento-card border border-bento-border rounded-2xl p-4 shadow-xl flex items-center gap-4">
          <div className="bg-bento-bg p-2.5 rounded-xl border border-bento-border">
            <WindCompass className="w-4 h-4 text-teal-400" />
          </div>
          <div>
            <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block leading-none">
              {language === 'en' ? t.pressureEn : t.pressureTa}
            </span>
            <span className="font-mono text-base font-bold text-slate-200 mt-1 block">
              {current.pressure} <span className="text-[10px] text-slate-500 font-normal">hPa</span>
            </span>
          </div>
        </div>

        {/* UV Danger */}
        <div className="bg-bento-card border border-bento-border rounded-2xl p-4 shadow-xl flex items-center gap-4">
          <div className="bg-bento-bg p-2.5 rounded-xl border border-bento-border">
            <Sun className="w-4 h-4 text-orange-400" />
          </div>
          <div>
            <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block leading-none">
              {language === 'en' ? t.uvEn : t.uvTa}
            </span>
            <span className="font-mono text-base font-bold text-slate-200 mt-1 block flex items-baseline gap-1.5">
              {current.uvIndex}
              <span className={`text-[8px] font-sans font-bold px-1.5 py-0.2 rounded border ${uvMeta.style}`}>
                {uvMeta.text}
              </span>
            </span>
          </div>
        </div>

        {/* Visibility */}
        <div className="bg-bento-card border border-bento-border rounded-2xl p-4 shadow-xl flex items-center gap-4">
          <div className="bg-bento-bg p-2.5 rounded-xl border border-bento-border">
            <Eye className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block leading-none">
              {language === 'en' ? t.visibilityEn : t.visibilityTa}
            </span>
            <span className="font-mono text-base font-bold text-slate-200 mt-1 block">
              {current.visibility} <span className="text-[10px] text-slate-500 font-normal">km</span>
            </span>
          </div>
        </div>

        {/* Rainfall */}
        <div className="bg-bento-card border border-bento-border rounded-2xl p-4 shadow-xl flex items-center gap-4">
          <div className="bg-bento-bg p-2.5 rounded-xl border border-bento-border">
            <CloudRain className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block leading-none">
              {language === 'en' ? t.rainfallTitleEn : t.rainfallTitleTa}
            </span>
            <span className="font-mono text-base font-bold text-slate-200 mt-1 block">
              {current.rainfall} <span className="text-[10px] text-slate-500 font-normal">mm</span>
            </span>
          </div>
        </div>

      </div>

      {/* 7-Day Forecast card grid */}
      <div className="bg-bento-card border border-bento-border rounded-3xl p-6 shadow-xl">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wide border-b border-bento-border pb-4 leading-none">
          <Calendar className="w-4 h-4 text-blue-500" />
          {language === 'en' ? t.weeklyEn : t.weeklyTa}
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-7 gap-3 mt-5">
          {daily.map((day, index) => (
            <div
              key={index}
              className={`bg-bento-bg border rounded-2xl p-4 flex flex-col items-center text-center shadow transition-all hover:scale-[1.03] ${
                index === 0 ? 'border-blue-500/30 bg-blue-500/[0.02]' : 'border-bento-border hover:bg-bento-card-hover'
              }`}
            >
              <span className="text-xs font-bold text-slate-300">
                {language === 'en' ? day.dayNameEn : day.dayNameTa}
              </span>
              <span className="text-[9px] font-mono text-slate-500 font-semibold tracking-wider uppercase mt-1">
                {day.date.split('-').slice(1).reverse().join('/')}
              </span>

              <div className="my-3">
                {renderWeatherIcon(day.weatherCode, 'w-8 h-8')}
              </div>

              <span className="text-[10px] font-bold text-slate-400 truncate w-full">
                {language === 'en' ? day.conditionEn : day.conditionTa}
              </span>

              <div className="mt-3 flex items-center justify-center gap-2 font-mono text-xs w-full pt-2.5 border-t border-bento-border">
                <span className="font-bold text-rose-400">{formatTemp(day.tempMax)}</span>
                <span className="text-slate-600 font-light">/</span>
                <span className="text-sky-400 font-light">{formatTemp(day.tempMin)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
