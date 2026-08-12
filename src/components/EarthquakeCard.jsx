import { useRef, useEffect } from 'react';
import { getMagnitudeColor, getMagnitudeLabel, formatRelativeTime, formatCoords } from '../utils/earthquakeUtils';

export default function EarthquakeCard({ earthquake, isSelected, onSelect }) {
  const ref = useRef(null);
  const [lon, lat, depth] = earthquake.geometry.coordinates;
  const mag = earthquake.properties.mag ?? 0;
  const color = getMagnitudeColor(mag);

  useEffect(() => {
    if (isSelected) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [isSelected]);

  return (
    <button
      ref={ref}
      onClick={() => onSelect(earthquake)}
      className={`w-full text-left p-3 rounded-xl transition-all mb-1.5 border group ${
        isSelected
          ? 'border-[#00d4ff]/40 bg-[#00d4ff]/5 shadow-[0_0_16px_rgba(0,212,255,0.08)]'
          : 'border-transparent bg-[#0d1224] hover:bg-[#111827] hover:border-[#1a2444]'
      }`}
    >
      <div className="flex items-center gap-3">
        {/* Magnitude badge */}
        <div
          className="shrink-0 w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-0.5"
          style={{ background: `${color}18`, border: `1px solid ${color}35` }}
        >
          <span className="text-sm font-bold tabular-nums leading-none" style={{ color }}>
            {mag.toFixed(1)}
          </span>
          <span className="text-[8px] font-semibold uppercase tracking-wide leading-none" style={{ color: `${color}aa` }}>
            {getMagnitudeLabel(mag)}
          </span>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="text-[13px] text-slate-200 font-medium truncate leading-tight">
            {earthquake.properties.place ?? 'Ubicación desconocida'}
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-[11px] text-slate-500">{formatRelativeTime(earthquake.properties.time)}</span>
            <span className="text-slate-700">·</span>
            <span className="text-[11px] text-slate-500">Prof. {(depth ?? 0).toFixed(0)} km</span>
          </div>
          <div className="text-[10px] text-slate-600 mt-0.5 truncate">{formatCoords(lat, lon)}</div>
        </div>

        {/* Tsunami indicator */}
        {earthquake.properties.tsunami === 1 && (
          <span className="text-[9px] font-bold text-blue-400 border border-blue-400/30 bg-blue-400/10 px-1.5 py-0.5 rounded shrink-0">
            TSUNAMI
          </span>
        )}
      </div>
    </button>
  );
}
