/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface District {
  id: string;
  nameEn: string;
  nameTa: string;
  lat: number;
  lng: number;
  region: 'North' | 'Central' | 'West' | 'Cauvery Delta' | 'South';
  majorCrops: string[];
  majorCropsTa: string[];
  // SVG relative coordinate offsets for rendering a clean interactive schema metric
  mapX: number;
  mapY: number;
}

export interface CurrentWeather {
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number; // degrees
  pressure: number;
  uvIndex: number;
  visibility: number; // km
  rainfall: number; // mm in last hr
  soilTemp?: number;
  soilMoisture?: number;
  weatherCode: number;
  conditionEn: string;
  conditionTa: string;
}

export interface HourlyForecast {
  time: string; // HH:00
  temp: number;
  humidity: number;
  windSpeed: number;
  rain: number; // mm
  conditionEn: string;
  conditionTa: string;
  weatherCode: number;
}

export interface DailyForecast {
  date: string; // YYYY-MM-DD
  dayNameEn: string;
  dayNameTa: string;
  tempMax: number;
  tempMin: number;
  humidity: number;
  windSpeed: number;
  rain: number; // mm
  uvIndex: number;
  weatherCode: number;
  conditionEn: string;
  conditionTa: string;
}

export interface WeatherAlert {
  id: string;
  districtId: string;
  districtName: string;
  districtNameTa: string;
  type: 'HEATWAVE' | 'CYCLONE' | 'HEAVY_RAIN' | 'THUNDERSTORM' | 'NORMAL';
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
  timestamp: string;
}

export interface FarmerAdvisory {
  cropNameEn: string;
  cropNameTa: string;
  stageEn: string;
  stageTa: string;
  advisoryEn: string;
  advisoryTa: string;
  riskEn: string;
  riskTa: string;
  riskSeverity: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface AIWeatherResponse {
  summaryEn: string;
  summaryTa: string;
  agriculturalAdvisoryEn: FarmerAdvisory[];
  agriculturalAdvisoryTa: FarmerAdvisory[];
  generatedTime: string;
}

export interface UserSettings {
  language: 'en' | 'ta';
  tempUnit: 'C' | 'F';
  showSoilMetrics: boolean;
  alertNotifications: boolean;
  heatThreshold: number; // °C
  windThreshold: number; // km/h
  rainThreshold: number; // mm
}
