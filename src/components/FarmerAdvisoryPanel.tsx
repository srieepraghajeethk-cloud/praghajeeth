/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AIWeatherResponse, District, CurrentWeather } from '../types';
import { Sprout, RefreshCw, Thermometer, Droplet, AlertTriangle, CheckCircle, BrainCircuit } from 'lucide-react';

interface FarmerAdvisoryPanelProps {
  district: District;
  currentWeather: CurrentWeather;
  advisory: AIWeatherResponse | null;
  loading: boolean;
  onRefresh: () => void;
  language: 'en' | 'ta';
}

export default function FarmerAdvisoryPanel({
  district,
  currentWeather,
  advisory,
  loading,
  onRefresh,
  language,
}: FarmerAdvisoryPanelProps) {
  const t = {
    titleEn: 'AI Agricultural Advisor',
    titleTa: 'விவசாயத்திற்கான AI ஆலோசனை',
    subtitleEn: 'Crop guidance synchronized with current soil and weather metrics',
    subtitleTa: 'முழு வேளாண் சுழற்சி மற்றும் மண்ணின் ஈரப்பதம் சார்ந்த நுண் ஆலோசனைகள்',
    refreshBtnEn: 'Regenerate AI Advice',
    refreshBtnTa: 'AI ஆலோசனையைப் புதுப்பி',
    generatingEn: 'Analyzing weather parameters...',
    generatingTa: 'வானிலை காரணிகளை பகுப்பாய்வு செய்கிறது...',
    soilTempEn: 'Soil Temp',
    soilTempTa: 'மண் வெப்பம்',
    soilMoisEn: 'Soil Moisture',
    soilMoisTa: 'மண்ணின் ஈரப்பதம்',
    wetEn: 'WET',
    wetTa: 'ஈரமானது',
    dryEn: 'DRY',
    dryTa: 'வறண்டது',
    modEn: 'OPTIMAL',
    modTa: 'மிதமானது',
    cropEn: 'Crop Type',
    cropTa: 'பயிர் வகை',
    stageEn: 'Growth Stage',
    stageTa: 'வளர்ச்சி நிலை',
    advisoryEn: 'Advisory Guidance',
    advisoryTa: 'வேளாண் வழிகாட்டுதல்கள்',
    riskEn: 'Risk Warning',
    riskTa: 'பயிர் ஆபத்து எச்சரிக்கை',
    noDataEn: 'Please select a district to load real-time advisory profiles.',
    noDataTa: 'வேளாண் ஆலோசனையைப் பெற தயவுசெய்து ஒரு மாவட்டத்தைத் தேர்ந்தெடுக்கவும்.',
    generatedAtEn: 'Synched via Agro-Intelli at',
    generatedAtTa: 'புதுப்பிக்கப்பட்ட நேரம்:',
  };

  // Evaluate descriptive moisture status
  const getMoistureStatus = (mv?: number) => {
    if (!mv) return { label: language === 'en' ? 'N/A' : 'இல்லை', style: 'text-slate-400 bg-bento-bg border border-bento-border' };
    if (mv > 70) return { label: language === 'en' ? t.wetEn : t.wetTa, style: 'text-cyan-400 bg-cyan-950/40 border border-cyan-800' };
    if (mv < 30) return { label: language === 'en' ? t.dryEn : t.dryTa, style: 'text-orange-400 bg-orange-950/40 border border-orange-850' };
    return { label: language === 'en' ? t.modEn : t.modTa, style: 'text-emerald-400 bg-emerald-950/40 border border-emerald-800' };
  };

  const moistureMeta = getMoistureStatus(currentWeather.soilMoisture);

  return (
    <div className="bg-bento-card border border-bento-border rounded-3xl p-6 shadow-xl flex flex-col h-full">
      {/* Advisor Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-bento-border pb-5">
        <div className="flex items-start gap-3">
          <div className="bg-blue-500/10 border border-blue-500/20 p-2.5 rounded-2xl text-blue-405">
            <Sprout className="w-5.5 h-5.5" />
          </div>
          <div>
            <h3 className="text-md sm:text-lg font-bold text-white flex items-center gap-2">
              <span>{language === 'en' ? t.titleEn : t.titleTa}</span>
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 text-slate-950 text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded tracking-wider flex items-center gap-1">
                <BrainCircuit className="w-3 h-3" />
                Gemini 3.5
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-1 lines-clamp-2">
              {language === 'en' ? t.subtitleEn : t.subtitleTa}
            </p>
          </div>
        </div>

        <button
          disabled={loading}
          onClick={onRefresh}
          className="bg-bento-bg hover:bg-bento-card-hover border border-bento-border font-semibold text-slate-300 hover:text-white px-3.5 py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 shrink-0 self-start sm:self-center"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-blue-400 ${loading ? 'animate-spin' : ''}`} />
          {language === 'en' ? t.refreshBtnEn : t.refreshBtnTa}
        </button>
      </div>

      {/* Soil Meteorological Dials */}
      <div className="grid grid-cols-2 gap-4 mt-5">
        <div className="bg-bento-bg border border-bento-border rounded-2xl p-4 flex items-center justify-between shadow-inner">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block leading-none">
              {language === 'en' ? t.soilTempEn : t.soilTempTa}
            </span>
            <span className="font-mono text-lg sm:text-xl font-bold text-slate-200 mt-1.5 block">
              {currentWeather.soilTemp ? `${currentWeather.soilTemp}°C` : 'N/A'}
            </span>
          </div>
          <div className="bg-orange-500/10 text-orange-400 p-2 rounded-xl border border-orange-500/10">
            <Thermometer className="w-4.5 h-4.5" />
          </div>
        </div>

        <div className="bg-bento-bg border border-bento-border rounded-2xl p-4 flex items-center justify-between shadow-inner">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block leading-none">
              {language === 'en' ? t.soilMoisEn : t.soilMoisTa}
            </span>
            <span className="font-mono text-lg sm:text-xl font-bold text-slate-200 mt-1.5 block flex items-baseline gap-1.5">
              {currentWeather.soilMoisture ? `${currentWeather.soilMoisture}%` : 'N/A'}
              <span className={`text-[9px] font-sans font-extrabold px-1.5 py-0.5 rounded border ${moistureMeta.style}`}>
                {moistureMeta.label}
              </span>
            </span>
          </div>
          <div className="bg-cyan-500/10 text-cyan-400 p-2 rounded-xl border border-cyan-500/10">
            <Droplet className="w-4.5 h-4.5" />
          </div>
        </div>
      </div>

      {/* Dynamic Gemini Core Context Advisory */}
      <div className="mt-5 flex-1 flex flex-col justify-center animate-fadeIn">
        {loading ? (
          /* Animated skeleton blocks */
          <div className="space-y-4 py-8 animate-pulse">
            <div className="h-6 bg-bento-bg rounded-xl w-3/4 mx-auto" />
            <div className="h-4 bg-bento-bg rounded-lg w-1/2 mx-auto" />
            <div className="space-y-2 mt-6">
              <div className="h-10 bg-bento-bg rounded-2xl w-full" />
              <div className="h-10 bg-bento-bg rounded-2xl w-full" />
            </div>
            <p className="text-xs text-center text-slate-500 mt-2">
              {language === 'en' ? t.generatingEn : t.generatingTa}
            </p>
          </div>
        ) : advisory ? (
          <div className="space-y-5">
            {/* Executive summary banner card */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4 shadow-sm">
              <p className="text-xs leading-relaxed text-slate-300 outline-none">
                {language === 'en' ? advisory.summaryEn : advisory.summaryTa}
              </p>
            </div>

            {/* Individual Crop Cards */}
            <div className="space-y-4">
              {advisory.agriculturalAdvisoryEn.map((item, idx) => {
                // Fetch dual indexes
                const itemTa = advisory.agriculturalAdvisoryTa?.[idx] || item;
                const riskColor = item.riskSeverity === 'HIGH' ? 'border-red-550/20 bg-red-950/10 text-red-400 text-xs' : item.riskSeverity === 'MEDIUM' ? 'border-orange-500/25 bg-orange-950/10 text-orange-400 text-xs' : 'border-bento-border bg-bento-bg/50 text-slate-400 text-xs';

                return (
                  <div key={idx} className="bg-bento-bg border border-bento-border rounded-2xl p-4 hover:border-slate-500 transition-all shadow">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bento-border pb-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                        <h4 className="text-xs font-bold text-slate-200">
                          {language === 'en' ? item.cropNameEn : itemTa.cropNameTa}
                        </h4>
                      </div>
                      <span className="bg-bento-card border border-bento-border text-[10px] text-slate-400 px-2.5 py-0.5 rounded-lg font-medium">
                        <span className="text-slate-500 mr-1 text-[9px]">{language === 'en' ? t.stageEn : t.stageTa}:</span>
                        {language === 'en' ? item.stageEn : itemTa.stageTa}
                      </span>
                    </div>

                    <div className="mt-3">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                        {language === 'en' ? t.advisoryEn : t.advisoryTa}
                      </span>
                      <p className="text-xs font-medium text-slate-300 mt-1 leading-relaxed">
                        {language === 'en' ? item.advisoryEn : itemTa.advisoryTa}
                      </p>
                    </div>

                    {/* Integrated hazard flags */}
                    <div className={`mt-3.5 rounded-xl border p-3 flex gap-2.5 items-start ${riskColor}`}>
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider leading-none block">
                          {language === 'en' ? t.riskEn : t.riskTa}
                        </span>
                        <p className="text-[11px] leading-relaxed mt-1 text-slate-450 font-medium">
                          {language === 'en' ? item.riskEn : itemTa.riskTa}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Advisory status footprint */}
            <div className="flex items-center gap-1.5 justify-center py-2 text-[10px] text-slate-500 border-t border-bento-border">
              <CheckCircle className="w-3 h-3 text-blue-500" />
              <span>
                {language === 'en' ? t.generatedAtEn : t.generatedAtTa} {advisory.generatedTime || '14:24 PM'}
              </span>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500 text-xs px-4">
            {language === 'en' ? t.noDataEn : t.noDataTa}
          </div>
        )}
      </div>
    </div>
  );
}
