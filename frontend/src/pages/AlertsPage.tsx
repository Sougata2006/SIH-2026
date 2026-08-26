import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Alert, District } from '../types';
import { Radio, Code, Download, Clock, MapPin, CheckCircle2, ShieldAlert, Filter } from 'lucide-react';
import { CAPViewerModal } from '../components/alerts/CAPViewerModal';
import { useAuth } from '../context/AuthContext';
import { DispatchAlertModal } from '../components/alerts/DispatchAlertModal';

export const AlertsPage: React.FC = () => {
  const { hasRole } = useAuth();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ALL');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('ALL');
  const [selectedCapAlert, setSelectedCapAlert] = useState<Alert | null>(null);
  const [isDispatchModalOpen, setIsDispatchModalOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const loadAlerts = async () => {
    setLoading(true);
    try {
      const [aList, dList] = await Promise.all([
        api.alerts.getActive(selectedDistrict !== 'ALL' ? selectedDistrict : undefined),
        api.weather.getDistricts(),
      ]);
      setAlerts(aList);
      setDistricts(dList);
    } catch (e) {
      console.warn('Error loading alerts:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAlerts();
  }, [selectedDistrict]);

  const filteredAlerts = alerts.filter((a) => {
    if (selectedSeverity !== 'ALL' && a.severity !== selectedSeverity) return false;
    return true;
  });

  const isDistrictAdmin = hasRole(['ROLE_DISTRICT_ADMIN', 'ROLE_SUPER_ADMIN']);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-white flex items-center gap-3">
            <Radio className="w-8 h-8 text-red-500 animate-pulse" />
            NDMA CAP Alert Archive & Broadcasts
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Official early warnings conforming to OASIS Common Alerting Protocol (CAP v1.2) standard for India.
          </p>
        </div>

        {isDistrictAdmin && (
          <button
            onClick={() => setIsDispatchModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-red-600/30 transition-all border border-red-400/30"
          >
            <Radio className="w-4 h-4" />
            <span>Broadcast New Alert</span>
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-emerald-400" />
          <span className="font-bold text-white">Filter Alerts:</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* District Filter */}
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
          >
            <option value="ALL">All NER Districts</option>
            {districts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>

          {/* Severity Filter */}
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
          >
            <option value="ALL">All Severities</option>
            <option value="Extreme">Extreme (Red)</option>
            <option value="Severe">Severe (Orange)</option>
            <option value="Moderate">Moderate (Yellow)</option>
            <option value="Minor">Minor (Advisory)</option>
          </select>
        </div>
      </div>

      {/* Alerts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAlerts.map((alert) => {
          const isExtreme = alert.severity === 'Extreme' || alert.severity === 'Severe';
          return (
            <div
              key={alert.id}
              className={`p-5 rounded-2xl border transition-all space-y-3 ${
                isExtreme
                  ? 'bg-slate-900 border-red-500/40 shadow-lg shadow-red-950/20'
                  : 'bg-slate-900 border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  isExtreme ? 'bg-red-500 text-white' : 'bg-amber-500 text-slate-950'
                }`}>
                  {alert.severity} • {alert.urgency}
                </span>
                <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-500" />
                  {new Date(alert.sentAt).toLocaleString('en-IN')}
                </span>
              </div>

              <h3 className="font-bold text-white text-base leading-snug">{alert.headline}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{alert.description}</p>

              {alert.instruction && (
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-emerald-300">
                  <span className="font-bold text-white">Action Required:</span> {alert.instruction}
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
                <span className="text-slate-400 font-mono text-[11px]">ID: {alert.identifier}</span>
                <button
                  onClick={() => setSelectedCapAlert(alert)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-xs border border-slate-700 flex items-center gap-1.5 transition-colors"
                >
                  <Code className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Inspect CAP 1.2 XML</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* CAP Viewer Modal */}
      {selectedCapAlert && (
        <CAPViewerModal
          alert={selectedCapAlert}
          isOpen={!!selectedCapAlert}
          onClose={() => setSelectedCapAlert(null)}
        />
      )}

      {/* Broadcast Alert Modal */}
      {isDispatchModalOpen && (
        <DispatchAlertModal
          isOpen={isDispatchModalOpen}
          onClose={() => setIsDispatchModalOpen(false)}
          onAlertDispatched={loadAlerts}
          districts={districts}
        />
      )}

    </div>
  );
};
