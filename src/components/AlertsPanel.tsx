/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WeatherAlert } from '../types';
import { ShieldAlert, Flame, CloudRain, AlertTriangle, PhoneCall, HelpCircle, CheckCircle } from 'lucide-react';

interface AlertsPanelProps {
  alerts: WeatherAlert[];
  language: 'en' | 'ta';
}

export default function AlertsPanel({ alerts, language }: AlertsPanelProps) {
  const t = {
    titleEn: 'Severe Weather Alert Center',
    titleTa: 'அவசர வானிலை எச்சரிக்கை மையம்',
    secTitleEn: 'Active Regional Mitigation Guides',
    secTitleTa: 'செயலில் உள்ள மாவட்ட பாதுகாப்பு வழிகாட்டி',
    contactsTitleEn: 'Disaster Helplines & Rescue Desk',
    contactsTitleTa: 'பேரிடர் உதவி எண்கள் & மீட்புக்குழு',
    disasterEn: 'TN State Emergency Helpline',
    disasterTa: 'மாநில பேரிடர் அவசர எண்',
    controlEn: 'National Disaster Response Force (NDRF)',
    controlTa: 'தேசிய பேரிடர் மீட்புப் படை',
    noAlertsEn: 'No extreme climatic warnings are active for this district. Weather remains stable.',
    noAlertsTa: 'இந்த மாவட்டத்திற்கு தீவிர எச்சரிக்கைகள் எதுவும் இல்லை. வானிலை சீராக உள்ளது.',
    alertTypeHelpEn: 'Helpline advice:',
    alertTypeHelpTa: 'உதவி எண் வழிகாட்டுதல்:',
  };

  const helplineContacts = [
    { number: '1070', labelEn: 'TN State Control Center', labelTa: 'மாநில கட்டுப்பாட்டு அறைகள்' },
    { number: '1077', labelEn: 'District Collector Advisory Desk', labelTa: 'மாவட்ட ஆட்சியர் அவசர உதவி' },
    { number: '1913', labelEn: 'Greater Chennai Disaster Control', labelTa: 'சென்னை மாநகராட்சி அவசரகாலம்' },
    { number: '108', labelEn: 'Emergency Ambulance Unit', labelTa: 'அவசர ஆம்புலன்ஸ் சேவை' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* List of active alerts */}
      <div className="lg:col-span-2 bg-bento-card border border-bento-border rounded-3xl p-6 shadow-xl flex flex-col h-full">
        <div>
          <h3 className="text-md sm:text-lg font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-500 border border-red-500/20 p-0.5 rounded" />
            {language === 'en' ? t.titleEn : t.titleTa}
          </h3>
        </div>

        <div className="mt-5 space-y-4 flex-1">
          {alerts.length > 0 ? (
            alerts.map((alert) => {
              const theme = alert.severity === 'CRITICAL'
                ? 'border-red-500/30 bg-red-950/15 text-red-100'
                : alert.severity === 'WARNING'
                ? 'border-amber-500/30 bg-amber-950/15 text-amber-100'
                : 'border-emerald-555/20 bg-emerald-950/10 text-emerald-100';

              const icon = alert.type === 'HEATWAVE'
                ? <Flame className="w-6 h-6 text-orange-400 shrink-0" />
                : alert.type === 'HEAVY_RAIN' || alert.type === 'CYCLONE'
                ? <CloudRain className="w-6 h-6 text-cyan-400 shrink-0" />
                : <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />;

              return (
                <div key={alert.id} className={`border rounded-2xl p-5 flex gap-4 items-start shadow-md ${theme}`}>
                  <div className="bg-bento-bg p-2.5 rounded-xl border border-bento-border">
                    {icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <h4 className="text-sm font-bold tracking-tight text-white leading-none">
                        {language === 'en' ? alert.titleEn : alert.titleTa}
                      </h4>
                      <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded border ${
                        alert.severity === 'CRITICAL' ? 'bg-red-500/10 border-red-500/40 text-red-400' : alert.severity === 'WARNING' ? 'bg-amber-500/10 border-amber-500/40 text-amber-400' : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                      }`}>
                        {alert.severity}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed mt-2 text-slate-300 font-medium whitespace-pre-line">
                      {language === 'en' ? alert.descEn : alert.descTa}
                    </p>
                    <div className="flex items-center gap-2 mt-4 text-[10px] text-slate-500 font-mono font-medium">
                      <span>Ref District: {language === 'en' ? alert.districtName : alert.districtNameTa}</span>
                      <span>•</span>
                      <span>Verified: {new Date(alert.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs text-balance">
              {language === 'en' ? t.noAlertsEn : t.noAlertsTa}
            </div>
          )}
        </div>
      </div>

      {/* Emergency desks & mitigation panel */}
      <div className="space-y-6">
        {/* Helper desks */}
        <div className="bg-bento-card border border-bento-border rounded-3xl p-6 shadow-xl">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wide">
            <PhoneCall className="w-4 h-4 text-blue-400" />
            {language === 'en' ? t.contactsTitleEn : t.contactsTitleTa}
          </h3>

          <div className="mt-4 space-y-3.5">
            {helplineContacts.map((contact, idx) => (
              <div key={idx} className="bg-bento-bg hover:bg-bento-card-hover border border-bento-border rounded-2xl p-4 flex items-center justify-between shadow-sm transition-colors">
                <div>
                  <h4 className="text-xs font-bold text-slate-200">
                    {language === 'en' ? contact.labelEn : contact.labelTa}
                  </h4>
                  <span className="text-[10px] font-mono text-slate-500 font-medium">Tamil Nadu Relief Desk</span>
                </div>
                <a
                  href={`tel:${contact.number}`}
                  className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl px-3.5 py-1.5 font-mono text-xs font-extrabold flex items-center gap-1 shadow-md hover:scale-105 transition-transform"
                >
                  {contact.number}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Action guidelines */}
        <div className="bg-bento-card border border-bento-border rounded-3xl p-6 shadow-xl">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wide border-b border-bento-border pb-3 leading-none">
            <AlertTriangle className="w-4 h-4 text-orange-400" />
            {language === 'en' ? t.secTitleEn : t.secTitleTa}
          </h3>
          <ul className="space-y-3 mt-4 text-xs font-medium text-slate-400 leading-relaxed">
            <li className="flex gap-2.5 items-start">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5" />
              <span>
                {language === 'en'
                  ? 'Keep matching standard agricultural timers and water crops during non-sun peak hours.'
                  : 'வெயில் உச்சத்தில் இல்லாத அதிகாலை அல்லது மாலை வேளைகளில் பயிர்களுக்கு நீர் பாய்ச்சவும்.'}
              </span>
            </li>
            <li className="flex gap-2.5 items-start">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5" />
              <span>
                {language === 'en'
                  ? 'Ensure cattle sheds are properly shaded and clean drinking water reservoirs are filled.'
                  : 'கால்நடை கொட்டகைகளில் போதிய நிழல் வசதி மற்றும் மாடுகளுக்கு சுத்தமான குடிநீர் வழங்குவதை உறுதி செய்யவும்.'}
              </span>
            </li>
            <li className="flex gap-2.5 items-start">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5" />
              <span>
                {language === 'en'
                  ? 'Keep local backup batteries and portable torches fully insulated if storm/rain is flagged.'
                  : 'மழை/காற்று எச்சரிக்கை விடப்படும்போது பேட்டரிகள் மற்றும் டார்ச் லைட்டுகளை தயாராக வைக்கவும்.'}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
