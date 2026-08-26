import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldAlert, 
  Map, 
  AlertTriangle, 
  PhoneCall, 
  Activity, 
  CloudRain, 
  Compass, 
  FileText, 
  CheckCircle2, 
  Layers, 
  ArrowRight,
  Sparkles,
  Database,
  Radio
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Alert, District, OverviewStats } from '../types';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const { isAuthenticated, user } = useAuth();

  const [districts, setDistricts] = useState<District[]>([]);
  const [activeAlerts, setActiveAlerts] = useState<Alert[]>([]);
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [dList, aList, oStats] = await Promise.all([
          api.weather.getDistricts(),
          api.alerts.getActive(),
          api.dashboard.getOverview('IN-ML-EKH'),
        ]);
        setDistricts(dList);
        setActiveAlerts(aList);
        setStats(oStats);
      } catch (e) {
        console.warn('Error fetching homepage data:', e);
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

  return (
    <div className="space-y-12 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pb-24 border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950/0 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            
            {/* Tag badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold animate-fade-in">
              <Sparkles className="w-3.5 h-3.5" />
              <span>North Eastern Region Landslide Early Warning System</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              PahaarSaathi <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                Mountain Companion
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Real-time landslide susceptibility modeling, dynamic monsoon rainfall trigger forecasts, and multi-channel NDMA CAP 1.2 alerts for hill communities and emergency disaster managers across North East India.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/map"
                className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/20 transition-all flex items-center gap-2 group"
              >
                <Map className="w-4 h-4 text-slate-950" />
                <span>{t.viewRiskMap}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/report"
                className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>{t.reportLandslide}</span>
              </Link>

              <a
                href="tel:1077"
                className="px-4 py-3.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 text-sm font-bold flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4 animate-pulse" />
                <span>Helpline 1077</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Live Alert Marquee / Ticker */}
      {activeAlerts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-3.5 rounded-2xl bg-red-950/40 border border-red-500/40 shadow-lg flex items-center gap-3">
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-600 text-white text-xs font-bold shrink-0">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>LIVE ALERT</span>
            </span>
            <div className="overflow-hidden flex-1 text-xs text-red-200 truncate">
              <strong className="text-white font-bold">{activeAlerts[0].headline}:</strong> {activeAlerts[0].description}
            </div>
            <Link
              to="/alerts"
              className="text-xs text-red-300 hover:text-white font-bold underline shrink-0 hidden sm:block"
            >
              View All ({activeAlerts.length})
            </Link>
          </div>
        </section>
      )}

      {/* 3 Main Pillars / Core Modules */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Scientifically Honest Early Warning Architecture
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            A two-tier prediction methodology mirroring the Geological Survey of India (GSI) Landslide Early Warning System.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Tier 1 */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 hover:border-emerald-500/40 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-white">
              Tier 1 — Static Susceptibility
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Trained on DEM slope angles, plan curvature, elevation, distance to road cuts, land-cover, and lithology using Random Forest & XGBoost classifiers.
            </p>
            <div className="pt-2 text-[11px] text-emerald-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Evaluated on Spatial Holdouts</span>
            </div>
          </div>

          {/* Tier 2 */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 hover:border-amber-500/40 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center group-hover:scale-105 transition-transform">
              <CloudRain className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-white">
              Tier 2 — Dynamic Rainfall Trigger
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empirical rainfall intensity-duration threshold model tracking 1-day, 3-day, and 7-day cumulative antecedent saturation to calculate trigger levels (Watch, Warning, Alert).
            </p>
            <div className="pt-2 text-[11px] text-amber-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>High Safety Recall on Extreme Events</span>
            </div>
          </div>

          {/* Life Safety Dispatch */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 hover:border-red-500/40 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Radio className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-white">
              Multi-Channel NDMA CAP Alerting
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Asynchronous fan-out via RabbitMQ to SMS gateways, FCM push notifications, and OASIS CAP 1.2 XML with 9 pre-translated North Eastern regional languages.
            </p>
            <div className="pt-2 text-[11px] text-red-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Assamese, Bodo, Khasi, Garo, Mizo, Manipuri</span>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Districts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-xl font-bold text-white">
            Monitored NER Districts & Live Status
          </h3>
          <Link to="/map" className="text-xs text-emerald-400 hover:underline font-semibold flex items-center gap-1">
            <span>Explore Map</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {districts.map((d) => {
            const isHigh = d.currentRiskLevel === 'HIGH' || d.currentRiskLevel === 'VERY_HIGH';
            return (
              <Link
                key={d.id}
                to={`/map?district=${d.id}`}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-2.5 block group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">{d.name}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    isHigh ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {d.currentRiskLevel}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">{d.state}</p>
                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/80 text-slate-300">
                  <span>24h Rain: <strong className="text-white">{d.currentRainfall24h}mm</strong></span>
                  <span className="text-amber-400 font-bold text-[11px]">{d.triggerStatus}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

    </div>
  );
};
