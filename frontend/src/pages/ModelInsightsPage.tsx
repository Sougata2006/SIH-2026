import React from 'react';
import { ModelMetricsCard } from '../components/dashboard/ModelMetricsCard';
import { BarChart3, Compass, CloudRain, ShieldCheck, Database, Layers, CheckCircle2 } from 'lucide-react';

export const ModelInsightsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Transparent Scientific AI Framework</span>
        </div>
        <h1 className="font-heading text-3xl font-extrabold text-white">
          Machine Learning Model Card & Performance Insights
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Evaluated strictly on spatial and temporal holdouts to eliminate spatial autocorrelation inflation. Live metrics exposed via Python FastAPI microservice.
        </p>
      </div>

      {/* Live Model Metrics Card */}
      <ModelMetricsCard />

      {/* Architectural Deep-Dive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Tier 1 Static Model Details */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-base">
            <Compass className="w-5 h-5" />
            <h3 className="font-heading">Tier 1: Geomorphological Susceptibility</h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Estimates continuous intrinsic slope failure probability independent of instantaneous weather. Combines high-resolution DEM derivatives with rock lithology and infrastructure toe-cut excavations:
          </p>
          <ul className="space-y-1.5 text-xs text-slate-400 pt-1">
            <li>• <strong className="text-slate-200">Slope Angle (°):</strong> Primary driver of shear stress across mountain ghats.</li>
            <li>• <strong className="text-slate-200">Plan Curvature:</strong> Concave profiles aggregate subsurface pore water channels.</li>
            <li>• <strong className="text-slate-200">Proximity to Road Cuts:</strong> Quantifies toe-destabilization from highway excavations (NH-6, NH-27).</li>
            <li>• <strong className="text-slate-200">Lithology / Rock Strength:</strong> Accounts for fractured phyllite/schist vs granite.</li>
          </ul>
        </div>

        {/* Tier 2 Dynamic Model Details */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2.5 text-amber-400 font-bold text-base">
            <CloudRain className="w-5 h-5" />
            <h3 className="font-heading">Tier 2: Dynamic Rainfall Intensity-Duration Trigger</h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Applies empirical Caine/Guzzetti intensity-duration rainfall thresholds calibrated to North Eastern monsoon cloudburst conditions:
          </p>
          <ul className="space-y-1.5 text-xs text-slate-400 pt-1">
            <li>• <strong className="text-slate-200">1-Day Precipitation (mm):</strong> Current peak storm intensity triggering shallow debris flows.</li>
            <li>• <strong className="text-slate-200">3-Day & 7-Day Cumulative (mm):</strong> Measures progressive antecedent soil saturation.</li>
            <li>• <strong className="text-slate-200">Dynamic Multiplier:</strong> Modulates baseline static susceptibility into action triggers (Watch, Warning, Alert).</li>
            <li>• <strong className="text-slate-200">High-Recall Calibration:</strong> Optimized for zero false-negatives in life-safety evacuation zones.</li>
          </ul>
        </div>

      </div>

    </div>
  );
};
