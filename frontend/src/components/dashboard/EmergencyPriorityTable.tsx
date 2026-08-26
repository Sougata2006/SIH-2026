import React, { useState } from 'react';
import { PriorityVillageItem } from '../../types';
import { ShieldAlert, ArrowUpDown, Navigation, Home, Users, AlertTriangle } from 'lucide-react';

interface EmergencyPriorityTableProps {
  villages: PriorityVillageItem[];
  onDispatchNotice?: (village: PriorityVillageItem) => void;
}

export const EmergencyPriorityTable: React.FC<EmergencyPriorityTableProps> = ({
  villages,
  onDispatchNotice,
}) => {
  const [sortField, setSortField] = useState<'priorityScore' | 'compositeRiskScore' | 'population'>('priorityScore');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  const sorted = [...villages].sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    return sortAsc ? valA - valB : valB - valA;
  });

  const toggleSort = (field: 'priorityScore' | 'compositeRiskScore' | 'population') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <h3 className="font-heading text-lg font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            Emergency Response Prioritization Ranking
          </h3>
          <p className="text-xs text-slate-400">
            Decision Index: <span className="font-mono text-emerald-400">Priority Score = Composite Risk × Population × Vulnerability</span>
          </p>
        </div>
        <span className="text-xs text-slate-400 font-medium">
          Showing {villages.length} vulnerable settlements
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="pb-3 font-semibold">Rank & Settlement</th>
              <th className="pb-3 font-semibold cursor-pointer hover:text-white" onClick={() => toggleSort('compositeRiskScore')}>
                <div className="flex items-center gap-1">
                  <span>Hazard Risk</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="pb-3 font-semibold cursor-pointer hover:text-white" onClick={() => toggleSort('population')}>
                <div className="flex items-center gap-1">
                  <span>Population</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="pb-3 font-semibold cursor-pointer hover:text-white" onClick={() => toggleSort('priorityScore')}>
                <div className="flex items-center gap-1 text-emerald-400">
                  <span>Priority Score</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="pb-3 font-semibold">Nearest Shelter & Evacuation Route</th>
              <th className="pb-3 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {sorted.map((v, idx) => {
              const isVHigh = v.riskLevel === 'VERY_HIGH';
              return (
                <tr key={v.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 pr-2">
                    <div className="flex items-center gap-2.5">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                        idx === 0 ? 'bg-red-500 text-white' : (idx === 1 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300')
                      }`}>
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-bold text-white text-xs">{v.name}</p>
                        <p className="text-[10px] font-mono text-slate-400">{v.latitude.toFixed(4)}°N, {v.longitude.toFixed(4)}°E</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded font-bold text-[11px] ${
                      isVHigh ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {v.riskLevel} ({(v.compositeRiskScore * 100).toFixed(0)}%)
                    </span>
                  </td>
                  <td className="py-3 text-slate-300 font-medium">
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-slate-400" />
                      <span>{v.population.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className="font-heading font-extrabold text-emerald-400 text-sm">
                      {v.priorityScore.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-3 text-slate-300 max-w-xs">
                    <div className="space-y-0.5">
                      <p className="flex items-center gap-1 font-semibold text-slate-200">
                        <Home className="w-3 h-3 text-blue-400 shrink-0" />
                        <span>{v.nearestShelterName} ({v.nearestShelterDistKm} km)</span>
                      </p>
                      {v.evacuationRoute && (
                        <p className="text-[11px] text-slate-400 truncate" title={v.evacuationRoute}>
                          Route: {v.evacuationRoute}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onDispatchNotice && onDispatchNotice(v)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-semibold text-[11px] border border-slate-700 transition-colors"
                    >
                      Target Alert
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
