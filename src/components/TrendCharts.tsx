/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { HourlyForecast, DailyForecast } from '../types';
import { TrendingUp, CloudSun } from 'lucide-react';

interface TrendChartsProps {
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  language: 'en' | 'ta';
}

export default function TrendCharts({ hourly, daily, language }: TrendChartsProps) {
  const [activeTab, setActiveTab] = React.useState<'hourly' | 'daily'>('hourly');

  const t = {
    titleEn: 'Weather Analytics & Trends',
    titleTa: 'விவரக் பகுப்பாய்வு விளக்கப்படங்கள்',
    hourlyBtnEn: 'Hourly Trend (24h)',
    hourlyBtnTa: 'மணிநேர போக்கு (24 மணி)',
    dailyBtnEn: '7-Day Outlook',
    dailyBtnTa: '7-நாள் பார்வை',
    tempUnitsEn: 'Temp (°C)',
    tempUnitsTa: 'வெப்பநிலை (°C)',
    rainUnitsEn: 'Rain (mm)',
    rainUnitsTa: 'மழை (மி.மீ)',
    windUnitsEn: 'Wind speed (km/h)',
    windUnitsTa: 'காற்றின் வேகம் (கி.மீ/மணி)',
    tempEn: 'Temperature',
    tempTa: 'வெப்பநிலை',
    rainEn: 'Precipitation',
    rainTa: 'மழைப்பொழிவு',
    windEn: 'Wind Speed',
    windTa: 'காற்றின் வேகம்',
  };

  // Format hourly dataset for Recharts to avoid clutter
  const stepHourlyData = hourly.filter((_, idx) => idx % 2 === 0);

  return (
    <div className="bg-bento-card border border-bento-border rounded-3xl p-6 shadow-xl flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-bento-border pb-4">
        <div>
          <h3 className="text-md sm:text-lg font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-400 border border-bento-border p-0.5 rounded" />
            {language === 'en' ? t.titleEn : t.titleTa}
          </h3>
        </div>

        {/* Chart Toggle tabs */}
        <div className="bg-bento-bg p-1 rounded-xl flex gap-1 border border-bento-border w-fit shrink-0">
          <button
            onClick={() => setActiveTab('hourly')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'hourly'
                ? 'bg-blue-600 text-white font-bold shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {language === 'en' ? t.hourlyBtnEn : t.hourlyBtnTa}
          </button>
          <button
            onClick={() => setActiveTab('daily')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'daily'
                ? 'bg-blue-600 text-white font-bold shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {language === 'en' ? t.dailyBtnEn : t.dailyBtnTa}
          </button>
        </div>
      </div>

      <div className="mt-5 flex-1 min-h-[300px]">
        {activeTab === 'hourly' ? (
          <div className="grid grid-cols-1 gap-6">
            {/* Template Chart 1: Hourly Temperature Wave */}
            <div>
              <p className="text-xs font-semibold text-slate-400 mb-3 ml-2 flex items-center gap-1.5 uppercase tracking-wider">
                <span className="w-1.5 h-3 rounded bg-blue-500" />
                {language === 'en' ? t.tempEn : t.tempTa} ({language === 'en' ? t.tempUnitsEn : t.tempUnitsTa})
              </p>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stepHourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                    <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0a0d12', borderColor: '#30363D', borderRadius: '12px' }}
                      labelStyle={{ color: '#94a3b8', fontWeight: 600, fontSize: 11 }}
                      itemStyle={{ color: '#3b82f6', fontSize: 12 }}
                    />
                    <Area type="monotone" dataKey="temp" stroke="#3a86ff" strokeWidth={2} fillOpacity={1} fill="url(#colorTemp)" name={language === 'en' ? t.tempEn : t.tempTa} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Template Chart 2: Hourly precipitation probability bar */}
            <div>
              <p className="text-xs font-semibold text-slate-400 mb-3 ml-2 flex items-center gap-1.5 uppercase tracking-wider">
                <span className="w-1.5 h-3 rounded bg-sky-400" />
                {language === 'en' ? t.rainEn : t.rainTa} ({language === 'en' ? t.rainUnitsEn : t.rainUnitsTa})
              </p>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stepHourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                    <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0a0d12', borderColor: '#30363D', borderRadius: '12px' }}
                      labelStyle={{ color: '#94a3b8', fontWeight: 600, fontSize: 11 }}
                      itemStyle={{ color: '#38bdf8', fontSize: 12 }}
                    />
                    <Bar dataKey="rain" fill="#38bdf8" radius={[4, 4, 0, 0]} name={language === 'en' ? t.rainEn : t.rainTa} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {/* Daily Temperature high bounds / low bounds */}
            <div>
              <p className="text-xs font-semibold text-slate-400 mb-3 ml-2 flex items-center gap-1.5 uppercase tracking-wider">
                <span className="w-1.5 h-3 rounded bg-amber-400" />
                7-Day Min/Max Ranges ({language === 'en' ? t.tempUnitsEn : t.tempUnitsTa})
              </p>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={daily} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                    <XAxis dataKey={language === 'en' ? 'dayNameEn' : 'dayNameTa'} stroke="#64748b" fontSize={10} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0a0d12', borderColor: '#30363D', borderRadius: '12px' }}
                      labelStyle={{ color: '#94a3b8', fontWeight: 600, fontSize: 11 }}
                      itemStyle={{ fontSize: 12 }}
                    />
                    <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: 10 }} />
                    <Line type="monotone" dataKey="tempMax" stroke="#f43f5e" strokeWidth={2} name="Max Temperature" dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="tempMin" stroke="#38bdf8" strokeWidth={2} name="Min Temperature" dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Daily expected rain probability and winds */}
            <div>
              <p className="text-xs font-semibold text-slate-450 mb-3 ml-2 flex items-center gap-1.5 uppercase tracking-wider">
                <span className="w-1.5 h-3 rounded bg-teal-400" />
                {language === 'en' ? t.windEn : t.windTa} ({language === 'en' ? t.windUnitsEn : t.windUnitsTa})
              </p>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={daily} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorWind" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.25}/>
                        <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                    <XAxis dataKey={language === 'en' ? 'dayNameEn' : 'dayNameTa'} stroke="#64748b" fontSize={10} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0a0d12', borderColor: '#30363D', borderRadius: '12px' }}
                      labelStyle={{ color: '#94a3b8', fontWeight: 600, fontSize: 11 }}
                      itemStyle={{ color: '#2dd4bf', fontSize: 12 }}
                    />
                    <Area type="monotone" dataKey="windSpeed" stroke="#2dd4bf" strokeWidth={2} fillOpacity={1} fill="url(#colorWind)" name={language === 'en' ? t.windEn : t.windTa} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
