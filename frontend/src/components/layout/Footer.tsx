import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, PhoneCall, ExternalLink, Heart, Clock, Database, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentTimestamp = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }) + ' IST, ' + new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950 text-slate-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Column 1 — Brand & Purpose */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500 text-slate-950">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <span className="font-heading text-xl font-bold text-white tracking-tight">
                PahaarSaathi
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering North Eastern hill communities, travelers, and district disaster administrators with real-time landslide early warning, terrain susceptibility, and dynamic rainfall trigger intelligence.
            </p>
            <div className="flex items-center gap-2 pt-1 text-[11px] text-emerald-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>NDMA CAP 1.2 Compliant Platform</span>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading text-xs uppercase tracking-wider text-slate-200 font-bold">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors">
                  {t.navHome}
                </Link>
              </li>
              <li>
                <Link to="/map" className="hover:text-emerald-400 transition-colors">
                  {t.navRiskMap}
                </Link>
              </li>
              <li>
                <Link to="/report" className="hover:text-emerald-400 transition-colors">
                  {t.navReport}
                </Link>
              </li>
              <li>
                <Link to="/alerts" className="hover:text-emerald-400 transition-colors">
                  {t.navAlerts} & Archive
                </Link>
              </li>
              <li>
                <Link to="/model-insights" className="hover:text-emerald-400 transition-colors">
                  {t.navModelInsights} (Real Metrics)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Data Sources & Scientific Attribution */}
          <div className="space-y-3">
            <h4 className="font-heading text-xs uppercase tracking-wider text-slate-200 font-bold flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              Data Sources & Attribution
            </h4>
            <p className="text-[11px] text-slate-400">
              Built on verified open data and official spatial infrastructures:
            </p>
            <ul className="space-y-1.5 text-[11px]">
              <li className="flex items-center justify-between">
                <span>• Weather & Forecast:</span>
                <span className="text-slate-300 font-medium">Open-Meteo & IMD</span>
              </li>
              <li className="flex items-center justify-between">
                <span>• Digital Elevation (DEM 30m):</span>
                <span className="text-slate-300 font-medium">SRTM / OpenTopography</span>
              </li>
              <li className="flex items-center justify-between">
                <span>• Historical Landslides:</span>
                <span className="text-slate-300 font-medium">GSI Bhooskhalan & NRSC</span>
              </li>
              <li className="flex items-center justify-between">
                <span>• Road & Village Infrastructure:</span>
                <span className="text-slate-300 font-medium">OpenStreetMap (OSM)</span>
              </li>
            </ul>
          </div>

          {/* Column 4 — Support & Emergency Helplines */}
          <div className="space-y-3">
            <h4 className="font-heading text-xs uppercase tracking-wider text-slate-200 font-bold">
              Emergency & Support
            </h4>
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-red-400">
                <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
                <span>Disaster Helplines</span>
              </div>
              <p className="text-[11px] text-slate-300 font-medium">
                National Helpline: <span className="text-emerald-400 font-bold">112</span>
              </p>
              <p className="text-[11px] text-slate-300 font-medium">
                NER State DMA Helpline: <span className="text-red-400 font-bold">1077 / 1070</span>
              </p>
            </div>
            <div className="text-[11px] text-slate-400 space-y-1">
              <p>State DMA Partners: Meghalaya, Assam, Sikkim, Mizoram, Nagaland.</p>
            </div>
          </div>
        </div>

        {/* Bottom Trust & Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 PahaarSaathi. Built for community life-safety and disaster resilience in the North East.</p>
          
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400">
              v1.2.0-ner-production
            </span>
            <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-medium bg-emerald-950/40 border border-emerald-800/40 px-2.5 py-1 rounded-full">
              <Clock className="w-3 h-3 animate-spin" style={{ animationDuration: '6s' }} />
              <span>{t.dataUpdated}: {currentTimestamp}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
