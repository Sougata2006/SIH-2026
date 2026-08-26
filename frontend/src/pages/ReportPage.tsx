import React, { useEffect, useState } from 'react';
import { CitizenReportForm } from '../components/report/CitizenReportForm';
import { api } from '../services/api';
import { District, LandslideReport } from '../types';
import { AlertCircle, Clock, MapPin, ShieldAlert, CheckCircle2, FileText, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ReportPage: React.FC = () => {
  const { user, hasRole } = useAuth();
  const [districts, setDistricts] = useState<District[]>([]);
  const [recentReports, setRecentReports] = useState<LandslideReport[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadData = async () => {
    try {
      const [dList, rList] = await Promise.all([
        api.weather.getDistricts(),
        api.reports.getAll(),
      ]);
      setDistricts(dList);
      setRecentReports(rList);
    } catch (e) {
      console.warn('Error loading reports:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleVerify = async (id: number, status: 'VERIFIED' | 'REJECTED') => {
    try {
      await api.reports.verify(id, status);
      await loadData();
    } catch (e: any) {
      alert('Verification error: ' + e.message);
    }
  };

  const isOfficerOrAdmin = hasRole(['ROLE_FIELD_OFFICER', 'ROLE_DISTRICT_ADMIN', 'ROLE_SUPER_ADMIN']);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Title */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="font-heading text-3xl font-extrabold text-white">
          Crowd-Sourced Incident Reporting
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Upload geo-tagged photos, tension crack alerts, and road blockage reports. Works completely offline with automatic IndexedDB queue sync.
        </p>
      </div>

      {/* Citizen Report Form */}
      <CitizenReportForm districts={districts} onSuccess={loadData} />

      {/* Recent Incident Feed & Verification Queue */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <h3 className="font-heading text-lg font-bold text-white">
              Recent Crowd-Sourced Field Reports
            </h3>
          </div>
          <span className="text-xs text-slate-400">{recentReports.length} total reports</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentReports.map((report) => {
            const isVerified = report.status === 'VERIFIED';
            const isSevere = report.severity === 'SEVERE' || report.severity === 'CATASTROPHIC';

            return (
              <div
                key={report.id}
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isSevere ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {report.landslideType.replace('_', ' ')} • {report.severity}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isVerified ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {report.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-white text-xs leading-snug">{report.locationDescription}</h4>
                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">{report.description || 'No additional notes provided.'}</p>

                  {report.mediaUrl && (
                    <img
                      src={report.mediaUrl}
                      alt="Incident Media"
                      className="w-full h-32 object-cover rounded-xl border border-slate-800"
                    />
                  )}
                </div>

                <div className="pt-2 border-t border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                    <span>By: {report.reporterName} ({report.reporterRole})</span>
                    <span>{new Date(report.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>

                  {/* Officer Verification Actions */}
                  {isOfficerOrAdmin && report.status === 'PENDING_VERIFICATION' && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleVerify(report.id, 'VERIFIED')}
                        className="flex-1 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-[11px] font-bold border border-emerald-500/30"
                      >
                        Verify Incident
                      </button>
                      <button
                        onClick={() => handleVerify(report.id, 'REJECTED')}
                        className="py-1.5 px-3 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 text-[11px] font-bold border border-red-500/30"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
