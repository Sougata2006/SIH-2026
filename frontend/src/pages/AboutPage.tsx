import React from 'react';
import { ShieldAlert, Database, Server, Cpu, Smartphone, CheckCircle2, Globe, Heart } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-white">
      
      {/* Hero */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold">
          About PahaarSaathi
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          "Mountain Companion" — A unified, production-grade landslide early warning and risk monitoring platform built specifically for the vulnerable hill districts of North East India.
        </p>
      </div>

      {/* Project Mission */}
      <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="font-heading text-xl font-bold text-emerald-400">
          The Problem & Our Mission
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The North Eastern Region (NER) of India—spanning Meghalaya, Assam, Sikkim, Mizoram, Nagaland, Arunachal Pradesh, Manipur, and Tripura—experiences some of the highest monsoon precipitation globally. Steep topography, active tectonic thrust zones, and highway toe-cutting excavations create acute vulnerability to sudden, catastrophic debris flows and rockslides.
        </p>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          <strong className="text-white">PahaarSaathi</strong> provides an end-to-end bridge between scientific geomorphological susceptibility models, real-time meteorological rainfall telemetry, and actionable, multilingual emergency broadcasts conforming to the National Disaster Management Authority (NDMA) Common Alerting Protocol standard.
        </p>
      </div>

      {/* 3-Tier Technical Architecture */}
      <div className="space-y-6">
        <h2 className="font-heading text-xl font-bold text-white text-center">
          Three-Tier Production Architecture
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Backend */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="p-3 w-fit rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/30">
              <Server className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-base font-bold text-white">Java Spring Boot 3.x Backend</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Google OAuth2 & JWT session management, PostGIS spatial queries, MinIO media storage, and asynchronous RabbitMQ fanout to SMS & Push adapters.
            </p>
          </div>

          {/* ML Microservice */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-base font-bold text-white">Python ML Microservice</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              FastAPI scoring engine running Tier 1 Static Susceptibility (Random Forest & XGBoost) and Tier 2 Dynamic Rainfall Trigger Threshold models.
            </p>
          </div>

          {/* Frontend */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="p-3 w-fit rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-base font-bold text-white">React 18 + Vite GIS PWA</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Interactive Leaflet GIS heatmap, offline-first citizen reporting with camera & IndexedDB queue, and District Command Center.
            </p>
          </div>

        </div>
      </div>

      {/* Public Data Sources & Attribution Table */}
      <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="font-heading text-xl font-bold text-white flex items-center gap-2">
          <Database className="w-5 h-5 text-emerald-400" />
          Public Data Sources & Attribution
        </h2>
        <p className="text-xs text-slate-400">
          PahaarSaathi relies strictly on official open data repositories and verified government APIs:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="pb-2 font-semibold">Data Layer</th>
                <th className="pb-2 font-semibold">Official Source</th>
                <th className="pb-2 font-semibold">Access / Integration Mode</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td className="py-2.5 font-bold text-white">Live & Forecast Rainfall</td>
                <td className="py-2.5">Open-Meteo & IMD (api.imd.gov.in)</td>
                <td className="py-2.5 text-emerald-400 font-semibold">Open API (Open-Meteo active default; IMD swappable adapter)</td>
              </tr>
              <tr>
                <td className="py-2.5 font-bold text-white">Digital Elevation Model (DEM)</td>
                <td className="py-2.5">SRTM 30m / OpenTopography & ISRO Bhuvan</td>
                <td className="py-2.5 text-slate-300">Open spatial rasters</td>
              </tr>
              <tr>
                <td className="py-2.5 font-bold text-white">Historical Landslide Inventory</td>
                <td className="py-2.5">GSI Bhooskhalan & NRSC Landslide Portal</td>
                <td className="py-2.5 text-slate-300">Public geomorphological inventories</td>
              </tr>
              <tr>
                <td className="py-2.5 font-bold text-white">Roads & Village Vectors</td>
                <td className="py-2.5">OpenStreetMap (OSM) via Overpass</td>
                <td className="py-2.5 text-slate-300">Open Database License (ODbL)</td>
              </tr>
              <tr>
                <td className="py-2.5 font-bold text-white">Alert Protocol Standard</td>
                <td className="py-2.5">NDMA OASIS CAP v1.2 XML</td>
                <td className="py-2.5 text-emerald-400 font-semibold">Open Standard</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
