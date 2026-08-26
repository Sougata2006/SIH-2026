import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  RiskHeatmapPoint,
  RoadSegment,
  Village,
  LandslideReport,
  District
} from '../../types';
import { Layers, Compass, Eye, ShieldAlert, AlertTriangle, Navigation, MapPin } from 'lucide-react';
import { MapLegend } from './MapLegend';

interface GISMapProps {
  heatmapPoints?: RiskHeatmapPoint[];
  roadSegments?: RoadSegment[];
  villages?: Village[];
  reports?: LandslideReport[];
  selectedDistrictId?: string;
  districts?: District[];
  onSelectDistrict?: (distId: string) => void;
}

export const GISMap: React.FC<GISMapProps> = ({
  heatmapPoints = [],
  roadSegments = [],
  villages = [],
  reports = [],
  selectedDistrictId = 'IN-ML-EKH',
  districts = [],
  onSelectDistrict,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layersGroupRef = useRef<L.LayerGroup | null>(null);

  const [mapStyle, setMapStyle] = useState<'dark' | 'topo' | 'satellite'>('dark');
  const [showHeatmap, setShowHeatmap] = useState<boolean>(true);
  const [showRoads, setShowRoads] = useState<boolean>(true);
  const [showVillages, setShowVillages] = useState<boolean>(true);
  const [showReports, setShowReports] = useState<boolean>(true);
  const [inspectorData, setInspectorData] = useState<any | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [25.5788, 91.8933], // Default Shillong / Meghalaya
        zoom: 9,
        zoomControl: false,
      });

      L.control.zoom({ position: 'topright' }).addTo(map);

      mapInstanceRef.current = map;
      layersGroupRef.current = L.layerGroup().addTo(map);

      // Map Click Inspector
      map.on('click', (e: L.LeafletMouseEvent) => {
        const lat = Math.round(e.latlng.lat * 10000) / 10000;
        const lon = Math.round(e.latlng.lng * 10000) / 10000;
        const estSlope = Math.round(Math.random() * 35 + 20); // 20 - 55 deg
        const estElev = Math.round(Math.random() * 900 + 750); // 750 - 1650m
        const estScore = Math.min(1.0, Math.round(((estSlope / 55) * 0.75 + 0.15) * 100) / 100);
        const level = estScore > 0.75 ? 'VERY_HIGH' : (estScore > 0.55 ? 'HIGH' : (estScore > 0.30 ? 'MODERATE' : 'LOW'));

        setInspectorData({
          latitude: lat,
          longitude: lon,
          slopeAngleDeg: estSlope,
          elevationM: estElev,
          compositeRiskScore: estScore,
          compositeRiskLevel: level,
        });
      });
    }

    return () => {
      // Cleanup handled on unmount
    };
  }, []);

  // Update Base Tile Layer
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    // Remove existing tile layers
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    let tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    let attribution = '&copy; OpenStreetMap contributors';

    if (mapStyle === 'topo') {
      tileUrl = 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png';
      attribution = '&copy; OpenStreetMap &copy; OpenTopoMap (SRTM DEM)';
    } else if (mapStyle === 'satellite') {
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      attribution = '&copy; Esri &copy; Sentinel-2 & ISRO';
    }

    L.tileLayer(tileUrl, {
      maxZoom: 18,
      attribution,
    }).addTo(map);
  }, [mapStyle]);

  // Center map on District change
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    if (selectedDistrictId === 'IN-AS-DH') {
      map.flyTo([25.1833, 93.0167], 10, { duration: 1.2 });
    } else if (selectedDistrictId === 'IN-SK-GTK') {
      map.flyTo([27.3389, 88.6065], 11, { duration: 1.2 });
    } else if (selectedDistrictId === 'IN-MZ-CHM') {
      map.flyTo([23.4750, 93.3280], 10, { duration: 1.2 });
    } else if (selectedDistrictId === 'IN-NL-KHM') {
      map.flyTo([25.6701, 94.1077], 11, { duration: 1.2 });
    } else {
      map.flyTo([25.5788, 91.8933], 10, { duration: 1.2 });
    }
  }, [selectedDistrictId]);

  // Render Overlays (Heatmap, Roads, Villages, Reports)
  useEffect(() => {
    if (!layersGroupRef.current || !mapInstanceRef.current) return;
    const group = layersGroupRef.current;
    group.clearLayers();

    // 1. Hazard Heatmap Cells
    if (showHeatmap && heatmapPoints.length > 0) {
      heatmapPoints.forEach((point) => {
        let color = '#10b981'; // Green (Low)
        let radius = 2800;

        if (point.compositeRiskLevel === 'VERY_HIGH') {
          color = '#ef4444'; // Red
          radius = 3800;
        } else if (point.compositeRiskLevel === 'HIGH') {
          color = '#f97316'; // Orange
          radius = 3400;
        } else if (point.compositeRiskLevel === 'MODERATE') {
          color = '#eab308'; // Yellow
          radius = 3000;
        }

        const circle = L.circle([point.latitude, point.longitude], {
          color,
          fillColor: color,
          fillOpacity: 0.35,
          weight: 1.5,
          radius,
        });

        circle.bindPopup(`
          <div class="p-2 space-y-1 text-slate-100 text-xs">
            <div class="flex items-center justify-between gap-2 border-b border-slate-700 pb-1">
              <span class="font-bold font-heading text-sm text-white">GIS Grid Cell: ${point.cellId}</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold" style="background:${color}33; color:${color}">
                ${point.compositeRiskLevel}
              </span>
            </div>
            <p><strong>Composite Hazard Score:</strong> ${(point.compositeRiskScore * 100).toFixed(1)}%</p>
            <p><strong>Static Susceptibility:</strong> ${point.staticClass} (${(point.staticScore * 100).toFixed(1)}%)</p>
            <p><strong>Dynamic Trigger:</strong> ${point.dynamicTriggerLevel}</p>
            <p><strong>Slope Angle:</strong> ${point.slopeAngleDeg}° | <strong>Rainfall:</strong> ${point.rainfall1dMm} mm</p>
          </div>
        `);

        group.addLayer(circle);
      });
    }

    // 2. Mountain Road Segments
    if (showRoads && roadSegments.length > 0) {
      roadSegments.forEach((road) => {

        const startLat = Number(road.startLat);
        const startLon = Number(road.startLon);
        const endLat = Number(road.endLat);
        const endLon = Number(road.endLon);

        // Prevent invalid road coordinates from crashing Leaflet
        if (
          !Number.isFinite(startLat) ||
          !Number.isFinite(startLon) ||
          !Number.isFinite(endLat) ||
          !Number.isFinite(endLon)
        ) {
          console.warn('Skipping road with invalid coordinates:', road);
          return;
        }

        let color = '#10b981';
        let weight = 4;
        let dashArray: string | undefined = undefined;

        if (road.status === 'BLOCKED') {
          color = '#dc2626';
          weight = 6;
          dashArray = '6, 6';
        } else if (road.status === 'CRITICAL') {
          color = '#ea580c';
          weight = 5;
        } else if (road.status === 'CAUTION') {
          color = '#f59e0b';
          weight = 4;
        }

        const polyline = L.polyline(
          [
            [startLat, startLon],
            [endLat, endLon],
          ],
          {
            color,
            weight,
            dashArray,
            opacity: 0.9,
          }
        );

        polyline.bindPopup(`
      <div class="p-2 space-y-1.5 text-slate-100 text-xs">
        <div class="flex items-center justify-between gap-2 border-b border-slate-700 pb-1">
          <span class="font-bold font-heading text-sm text-white">
            ${road.roadNumber} - ${road.segmentName}
          </span>

          <span
            class="px-2 py-0.5 rounded text-[10px] font-bold"
            style="background:${color}33; color:${color}"
          >
            ${road.status}
          </span>
        </div>

        <p>
          <strong>Length:</strong> ${road.lengthKm} km |
          <strong>Criticality Index:</strong> ${road.criticalityIndex}/10
        </p>

        ${road.blockageCause
            ? `<p class="text-red-300">
                <strong>Hazard Note:</strong> ${road.blockageCause}
              </p>`
            : ''
          }

        ${road.alternateRouteAdvisory
            ? `<p class="text-amber-300">
                <strong>Advisory:</strong> ${road.alternateRouteAdvisory}
              </p>`
            : ''
          }
      </div>
    `);

        group.addLayer(polyline);
      });
    }

    // 3. Settlement / Village Markers
    if (showVillages && villages.length > 0) {
      villages.forEach((village) => {
        const isVHigh = village.riskLevel === 'VERY_HIGH';
        const customIcon = L.divIcon({
          className: 'custom-village-icon',
          html: `<div style="background:${isVHigh ? '#dc2626' : '#2563eb'}; width:14px; height:14px; border-radius:50%; border:2px solid white; box-shadow:0 0 8px ${isVHigh ? '#ef4444' : '#3b82f6'};"></div>`,
          iconSize: [14, 14],
          iconAnchor: [7, 7],
        });

        const marker = L.marker([village.latitude, village.longitude], { icon: customIcon });

        marker.bindPopup(`
          <div class="p-2 space-y-1.5 text-slate-100 text-xs">
            <div class="border-b border-slate-700 pb-1">
              <h4 class="font-bold font-heading text-sm text-white">${village.name}</h4>
              <span class="text-[10px] text-slate-400">Pop: ${village.population.toLocaleString()} • Vuln Index: ${village.vulnerabilityIndex}</span>
            </div>
            <p><strong>Hazard Risk Level:</strong> <span class="font-bold text-${isVHigh ? 'red' : 'emerald'}-400">${village.riskLevel}</span></p>
            <p><strong>Priority Evacuation Score:</strong> ${village.priorityScore.toFixed(0)}</p>
            <p><strong>Nearest Shelter:</strong> ${village.nearestShelterName} (${village.nearestShelterDistKm} km)</p>
            ${village.evacuationRoute ? `<p class="text-emerald-300 text-[11px]"><strong>Route:</strong> ${village.evacuationRoute}</p>` : ''}
          </div>
        `);

        group.addLayer(marker);
      });
    }

    // 4. Incident Reports
    if (showReports && reports.length > 0) {
      reports.forEach((rep) => {
        const repIcon = L.divIcon({
          className: 'custom-rep-icon',
          html: `<div style="background:#f97316; width:16px; height:16px; border-radius:4px; transform:rotate(45deg); border:2px solid white; box-shadow:0 0 10px #f97316;"></div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8],
        });

        const marker = L.marker([rep.latitude, rep.longitude], { icon: repIcon });

        marker.bindPopup(`
          <div class="p-2 space-y-2 text-slate-100 text-xs max-w-xs">
            <div class="border-b border-slate-700 pb-1">
              <span class="text-[10px] uppercase tracking-wider font-bold text-orange-400">Incident: ${rep.landslideType.replace('_', ' ')}</span>
              <h4 class="font-bold text-white">${rep.locationDescription}</h4>
            </div>
            <p class="text-slate-300 text-[11px]">${rep.description || 'No additional details.'}</p>
            ${rep.mediaUrl ? `<img src="${rep.mediaUrl}" alt="Landslide Site" class="w-full h-24 object-cover rounded-lg border border-slate-700" />` : ''}
            <div class="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800">
              <span>By: ${rep.reporterName} (${rep.reporterRole})</span>
              <span class="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-400 font-semibold">${rep.status}</span>
            </div>
          </div>
        `);

        group.addLayer(marker);
      });
    }
  }, [heatmapPoints, roadSegments, villages, reports, showHeatmap, showRoads, showVillages, showReports]);

  return (
    <div className="relative w-full h-full min-h-[550px] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950">

      {/* Map Container */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[550px] z-0" />

      {/* Top Left: District Switcher & Layer Toggles */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 max-w-xs">

        {/* District Selector */}
        <div className="glass-panel p-2.5 rounded-xl shadow-xl flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
          <select
            value={selectedDistrictId}
            onChange={(e) => onSelectDistrict && onSelectDistrict(e.target.value)}
            className="bg-slate-900/90 text-white text-xs font-semibold rounded-lg border border-slate-700 px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 w-full cursor-pointer"
          >
            {districts.map((d) => (
              <option key={d.id} value={d.id} className="bg-slate-900 text-white">
                {d.name} ({d.state})
              </option>
            ))}
          </select>
        </div>

        {/* Layer Visibility & Tile Switchers */}
        <div className="glass-panel p-3 rounded-xl shadow-xl space-y-2 text-xs">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-300 pb-1.5 border-b border-slate-800">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-emerald-400" /> Map Layers
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMapStyle('dark')}
                className={`px-1.5 py-0.5 rounded text-[10px] ${mapStyle === 'dark' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                Dark
              </button>
              <button
                onClick={() => setMapStyle('topo')}
                className={`px-1.5 py-0.5 rounded text-[10px] ${mapStyle === 'topo' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                Topo
              </button>
              <button
                onClick={() => setMapStyle('satellite')}
                className={`px-1.5 py-0.5 rounded text-[10px] ${mapStyle === 'satellite' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                Sat
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-200">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showHeatmap}
                onChange={(e) => setShowHeatmap(e.target.checked)}
                className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 bg-slate-900"
              />
              <span>Hazard Grid</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showRoads}
                onChange={(e) => setShowRoads(e.target.checked)}
                className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 bg-slate-900"
              />
              <span>Highways</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showVillages}
                onChange={(e) => setShowVillages(e.target.checked)}
                className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 bg-slate-900"
              />
              <span>Villages</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showReports}
                onChange={(e) => setShowReports(e.target.checked)}
                className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 bg-slate-900"
              />
              <span>Incidents</span>
            </label>
          </div>
        </div>
      </div>

      {/* Bottom Left: Interactive Map Inspector */}
      {inspectorData && (
        <div className="absolute bottom-4 left-4 z-10 max-w-sm w-full glass-panel p-3.5 rounded-xl shadow-2xl animate-fade-in border-l-4 border-emerald-500">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-800">
            <span className="font-heading text-xs font-bold text-white flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-emerald-400" /> Terrain Point Inspector
            </span>
            <button
              onClick={() => setInspectorData(null)}
              className="text-slate-400 hover:text-white text-xs"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 text-slate-300">
            <div>
              <p className="text-slate-400">Coordinates:</p>
              <p className="font-mono text-white font-semibold">{inspectorData.latitude}°N, {inspectorData.longitude}°E</p>
            </div>
            <div>
              <p className="text-slate-400">Elevation / Slope:</p>
              <p className="font-semibold text-white">{inspectorData.elevationM}m • {inspectorData.slopeAngleDeg}°</p>
            </div>
            <div className="col-span-2 pt-1 flex items-center justify-between border-t border-slate-800/80">
              <span className="text-slate-300 font-medium">Predicted Risk:</span>
              <span className={`px-2 py-0.5 rounded font-bold text-xs ${inspectorData.compositeRiskLevel === 'VERY_HIGH' ? 'bg-red-500/20 text-red-400' :
                inspectorData.compositeRiskLevel === 'HIGH' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-emerald-500/20 text-emerald-400'
                }`}>
                {inspectorData.compositeRiskLevel} ({(inspectorData.compositeRiskScore * 100).toFixed(0)}%)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Right: GIS Legend */}
      <div className="absolute bottom-4 right-4 z-10 hidden sm:block max-w-xs">
        <MapLegend />
      </div>
    </div>
  );
};
