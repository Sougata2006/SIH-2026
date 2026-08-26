import React from 'react';
import { Layers, ShieldAlert, AlertTriangle, AlertOctagon, CheckCircle2, Home, AlertCircle } from 'lucide-react';

export const MapLegend: React.FC = () => {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/80 shadow-2xl text-xs space-y-3">
      <div className="flex items-center gap-2 pb-2 border-b border-slate-800 text-slate-200 font-bold">
        <Layers className="w-4 h-4 text-emerald-400" />
        <span>GIS Hazard Layer Legend</span>
      </div>

      {/* Hazard Heatmap Colors */}
      <div className="space-y-1.5">
        <p className="text-[10px] uppercase font-bold text-slate-400">Landslide Hazard Severity</p>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-600 ring-2 ring-red-400 animate-pulse"></span>
            <span className="text-red-300 font-medium">Very High (Alert)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
            <span className="text-amber-300 font-medium">High (Warning)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
            <span className="text-yellow-200">Moderate (Watch)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
            <span className="text-emerald-300">Low (Normal)</span>
          </div>
        </div>
      </div>

      {/* Road Connectivity */}
      <div className="space-y-1.5 pt-2 border-t border-slate-800">
        <p className="text-[10px] uppercase font-bold text-slate-400">Mountain Road Status</p>
        <div className="space-y-1 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-4 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="text-slate-300">Passable</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-1.5 rounded-full bg-amber-500"></span>
            <span className="text-slate-300">Caution (Slope Seepage)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-1.5 rounded-full bg-red-600"></span>
            <span className="text-red-400 font-bold">Blocked / Critical</span>
          </div>
        </div>
      </div>

      {/* Markers */}
      <div className="space-y-1.5 pt-2 border-t border-slate-800 text-[11px]">
        <div className="flex items-center gap-2">
          <Home className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-slate-300">Shelter / Evacuation Center</span>
        </div>
        <div className="flex items-center gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-orange-400" />
          <span className="text-slate-300">Reported Incident Pin</span>
        </div>
      </div>
    </div>
  );
};
