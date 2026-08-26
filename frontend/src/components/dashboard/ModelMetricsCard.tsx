import React, { useEffect, useState } from 'react';
import { ModelMetrics } from '../../types';
import { api } from '../../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChart3, CheckCircle2, ShieldCheck, Activity, Info, RefreshCw } from 'lucide-react';

export const ModelMetricsCard: React.FC = () => {
  const [metrics, setMetrics] = useState<ModelMetrics | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMetrics = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.risk.getModelMetrics();
      setMetrics(data);
    } catch (e: any) {
      setError('Could not fetch real ML metrics from backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  if (loading) {
    return (
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 animate-pulse space-y-4">
        <div className="h-6 w-48 bg-slate-800 rounded"></div>
        <div className="h-24 bg-slate-800/60 rounded-xl"></div>
      </div>
    );
  }

  if (error || !metrics || !metrics.tier1_static_metrics) {
    return (
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 text-center space-y-3">
        <p className="text-xs text-amber-400 font-semibold">{error || 'Metrics data pending ML model initialization.'}</p>
        <button
          onClick={fetchMetrics}
          className="px-3 py-1.5 rounded-lg bg-slate-800 text-white text-xs hover:bg-slate-700 inline-flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Retry Metrics Fetch
        </button>
      </div>
    );
  }

  const { model_metadata, tier1_static_metrics, tier2_dynamic_metrics } = metrics;

  // Format Feature Importances for Bar Chart
  const featureData = Object.entries(tier1_static_metrics.feature_importances || {}).map(([key, val]) => ({
    name: key.replace(/_/g, ' ').replace('deg', '°').replace('m', '(m)'),
    importance: Math.round(val * 1000) / 10,
  })).sort((a, b) => b.importance - a.importance);

  const classData = Object.entries(tier1_static_metrics.per_class_metrics || {}).map(([cls, m]) => ({
    className: cls,
    precision: (m.precision * 100).toFixed(1),
    recall: (m.recall * 100).toFixed(1),
    f1: (m.f1 * 100).toFixed(1),
  }));

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-400" />
            <h3 className="font-heading text-lg font-bold text-white">
              Scientific Model Evaluation & Metrics
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Model: <span className="font-semibold text-slate-200">{model_metadata.tier_1_model}</span> • Version: <span className="font-mono text-emerald-400">{model_metadata.version}</span>
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Spatial Holdout Validated
          </span>
        </div>
      </div>

      {/* Validation Methodology Note */}
      <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80 text-xs text-slate-300 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
        <div className="space-y-0.5 text-[11px]">
          <p className="font-semibold text-white">Honest Holdout Split Methodology:</p>
          <p className="text-slate-400">
            Trained on <span className="text-slate-200">{model_metadata.training_region}</span> ({model_metadata.training_samples.toLocaleString()} samples).
            Evaluated on held-out districts <span className="text-slate-200">{model_metadata.spatial_holdout_region}</span> ({model_metadata.test_samples.toLocaleString()} test samples) to strictly prevent spatial autocorrelation inflation.
          </p>
        </div>
      </div>

      {/* Tier 1 & Tier 2 Key Metric Highlights */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
          <p className="text-[11px] text-slate-400 font-medium">Tier 1 Holdout Accuracy</p>
          <p className="text-xl font-bold font-heading text-emerald-400">
            {(tier1_static_metrics.accuracy * 100).toFixed(1)}%
          </p>
          <p className="text-[10px] text-slate-400">Macro F1: {(tier1_static_metrics.macro_f1 * 100).toFixed(1)}%</p>
        </div>

        <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
          <p className="text-[11px] text-slate-400 font-medium">Multi-Class ROC-AUC</p>
          <p className="text-xl font-bold font-heading text-blue-400">
            {(tier1_static_metrics.roc_auc_weighted * 100).toFixed(1)}%
          </p>
          <p className="text-[10px] text-slate-400">Weighted area under curve</p>
        </div>

        <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
          <p className="text-[11px] text-slate-400 font-medium">Tier 2 Trigger Recall</p>
          <p className="text-xl font-bold font-heading text-amber-400">
            {(tier2_dynamic_metrics.recall * 100).toFixed(1)}%
          </p>
          <p className="text-[10px] text-slate-400">Critical early warning safety recall</p>
        </div>

        <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
          <p className="text-[11px] text-slate-400 font-medium">Dynamic Trigger ROC-AUC</p>
          <p className="text-xl font-bold font-heading text-emerald-400">
            {(tier2_dynamic_metrics.roc_auc * 100).toFixed(1)}%
          </p>
          <p className="text-[10px] text-slate-400">I-D Logistic Threshold Model</p>
        </div>
      </div>

      {/* Feature Importances Chart & Per-Class Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
        
        {/* Feature Importance Bar Chart */}
        <div className="space-y-2">
          <h4 className="font-heading text-xs uppercase tracking-wider text-slate-300 font-bold">
            Static Susceptibility Feature Weights (%)
          </h4>
          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureData} layout="vertical" margin={{ left: 20, right: 20 }}>
                <XAxis type="number" domain={[0, 35]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <YAxis dataKey="name" type="category" tick={{ fill: '#cbd5e1', fontSize: 10 }} width={120} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                  formatter={(val: any) => [`${val}%`, 'Importance']}
                />
                <Bar dataKey="importance" fill="#10b981" radius={[0, 4, 4, 0]}>
                  {featureData.map((_, i) => (
                    <Cell key={`cell-${i}`} fill={i === 0 ? '#10b981' : i === 1 ? '#059669' : '#047857'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Per-Class Metrics Table */}
        <div className="space-y-2">
          <h4 className="font-heading text-xs uppercase tracking-wider text-slate-300 font-bold">
            Per-Class Performance on Spatial Holdout
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="pb-2">Susceptibility Class</th>
                  <th className="pb-2">Precision</th>
                  <th className="pb-2">Recall</th>
                  <th className="pb-2">F1-Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {classData.map((row) => (
                  <tr key={row.className} className="hover:bg-slate-800/30">
                    <td className="py-2.5 font-bold text-white">{row.className}</td>
                    <td className="py-2.5 text-slate-300">{row.precision}%</td>
                    <td className="py-2.5 text-slate-300 font-semibold">{row.recall}%</td>
                    <td className="py-2.5 text-emerald-400 font-mono">{row.f1}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[10px] text-slate-400 pt-1">
            *High & Very High recall is prioritized over precision to eliminate costly false negatives in life-safety operations.
          </p>
        </div>

      </div>
    </div>
  );
};
