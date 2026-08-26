import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { GISMap } from '../components/map/GISMap';
import { api } from '../services/api';
import { 
  District, 
  HeatmapResponse, 
  LandslideReport, 
  RoadSegment, 
  Village 
} from '../types';
import { Layers, RefreshCw, AlertTriangle, ShieldCheck, MapPin, Activity } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const RiskMapPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDist = searchParams.get('district') || 'IN-ML-EKH';

  const { t } = useLanguage();
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>(initialDist);
  const [districts, setDistricts] = useState<District[]>([]);
  const [heatmapData, setHeatmapData] = useState<HeatmapResponse | null>(null);
  const [roadSegments, setRoadSegments] = useState<RoadSegment[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);
  const [reports, setReports] = useState<LandslideReport[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [recomputing, setRecomputing] = useState<boolean>(false);

  const loadAllData = async (distId: string) => {
    setLoading(true);
    try {
      const [dList, hMap, rList, vList, repList] = await Promise.all([
        api.weather.getDistricts(),
        api.risk.getHeatmap(distId),
        api.dashboard.getRoadConnectivity(distId),
        api.dashboard.getPriorityVillages(distId),
        api.reports.getAll(distId),
      ]);
      setDistricts(dList);
      setHeatmapData(hMap);
      setRoadSegments(rList);
      setVillages(vList);
      setReports(repList);
    } catch (e) {
      console.warn('Error loading GIS map layers:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData(selectedDistrictId);
    setSearchParams({ district: selectedDistrictId });
  }, [selectedDistrictId]);

  const handleRecompute = async () => {
    setRecomputing(true);
    try {
      await api.risk.recomputeRisk(selectedDistrictId);
      await loadAllData(selectedDistrictId);
    } catch (e: any) {
      alert('Risk recomputation notice: ' + e.message);
    } finally {
      setRecomputing(false);
    }
  };

  const selectedDistObj = districts.find((d) => d.id === selectedDistrictId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Bar: District Selector & Recompute Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-white flex items-center gap-2">
              GIS Landslide Susceptibility & Trigger Map
            </h2>
            <p className="text-xs text-slate-400">
              Active District: <span className="text-emerald-400 font-semibold">{selectedDistObj?.name || selectedDistrictId}</span> • 24h Rain: <span className="text-white font-bold">{selectedDistObj?.currentRainfall24h}mm</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleRecompute}
            disabled={recomputing}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${recomputing ? 'animate-spin' : ''}`} />
            <span>{recomputing ? 'Recalculating...' : 'Recompute Live Risk'}</span>
          </button>
        </div>
      </div>

      {/* Main Fullscreen GIS Map Component */}
      <div className="w-full h-[650px]">
        <GISMap
          heatmapPoints={heatmapData?.points || []}
          roadSegments={roadSegments}
          villages={villages}
          reports={reports}
          selectedDistrictId={selectedDistrictId}
          districts={districts}
          onSelectDistrict={(id) => setSelectedDistrictId(id)}
        />
      </div>

      {/* District Spatial Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Active Grid Cells Monitored</p>
            <p className="text-xl font-bold font-heading text-white">{heatmapData?.totalPoints || 0}</p>
          </div>
          <Activity className="w-6 h-6 text-emerald-400" />
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">High / Very High Hazard Cells</p>
            <p className="text-xl font-bold font-heading text-red-400">
              {(heatmapData?.highRiskPoints || 0) + (heatmapData?.veryHighRiskPoints || 0)}
            </p>
          </div>
          <AlertTriangle className="w-6 h-6 text-red-400" />
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Verified Incident Reports</p>
            <p className="text-xl font-bold font-heading text-amber-400">{reports.length}</p>
          </div>
          <MapPin className="w-6 h-6 text-amber-400" />
        </div>
      </div>

    </div>
  );
};
