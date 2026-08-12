import { getMagnitudeColor, getMagnitudeLabel, formatDate, formatCoords } from '../utils/earthquakeUtils';

const ALERT_COLORS = {
  green:  '#22c55e',
  yellow: '#eab308',
  orange: '#f97316',
  red:    '#ef4444',
};

export default function EarthquakeDetail({ earthquake, onClose }) {
  const [lon, lat, depth] = earthquake.geometry.coordinates;
  const { properties: p } = earthquake;
  const mag = p.mag ?? 0;
  const color = getMagnitudeColor(mag);

  return (
    <div className="border-t border-[#1a2444] bg-[#07090f] shrink-0 p-4">
      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          Detalle del sismo
        </span>
        <button
          onClick={onClose}
          className="text-slate-600 hover:text-slate-300 transition-colors w-5 h-5 flex items-center justify-center rounded hover:bg-white/5"
          aria-label="Cerrar detalle"
        >
          <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M1 1l10 10M11 1L1 11" />
          </svg>
        </button>
      </div>

      {/* Main info */}
      <div className="flex items-start gap-3 mb-4">
        <div
          className="shrink-0 w-14 h-14 rounded-xl flex flex-col items-center justify-center gap-0.5"
          style={{ background: `${color}18`, border: `1px solid ${color}40` }}
        >
          <span className="text-xl font-bold tabular-nums leading-none" style={{ color }}>{mag.toFixed(1)}</span>
          <span className="text-[9px] font-semibold uppercase leading-none" style={{ color }}>{getMagnitudeLabel(mag)}</span>
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-white leading-tight break-words">
            {p.place ?? 'Ubicación desconocida'}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">{formatDate(p.time)}</div>
          <div className="text-[10px] text-slate-600 mt-0.5">{formatCoords(lat, lon)}</div>
        </div>
      </div>

      {/* Detail grid */}
      <div className="grid grid-cols-2 gap-1.5 mb-3">
        <DetailCell label="Profundidad" value={`${(depth ?? 0).toFixed(1)} km`} />
        <DetailCell label="Tipo de mag." value={p.magType?.toUpperCase() ?? '—'} />
        {p.nst != null && <DetailCell label="Estaciones" value={p.nst} />}
        {p.felt != null && <DetailCell label="Reportes sentidos" value={p.felt.toLocaleString()} />}
        {p.cdi != null && <DetailCell label="Intensidad (CDI)" value={p.cdi.toFixed(1)} />}
        {p.mmi != null && <DetailCell label="Intensidad (MMI)" value={p.mmi.toFixed(1)} />}
        {p.alert && (
          <DetailCell label="Alerta PAGER" value={p.alert.toUpperCase()} color={ALERT_COLORS[p.alert]} />
        )}
        {p.tsunami === 1 && (
          <DetailCell label="Alerta Tsunami" value="SÍ" color="#3b82f6" />
        )}
      </div>

      {/* USGS link */}
      {p.url && (
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[11px] text-[#00d4ff] hover:text-[#33ddff] transition-colors group"
        >
          <svg className="w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 2H2a1 1 0 00-1 1v7a1 1 0 001 1h7a1 1 0 001-1V7M7 1h4m0 0v4M11 1L5 7" />
          </svg>
          Ver en USGS Earthquake Hazards
        </a>
      )}
    </div>
  );
}

function DetailCell({ label, value, color }) {
  return (
    <div className="bg-[#0d1224] rounded-lg p-2 border border-[#1a2444]/50">
      <div className="text-[9px] uppercase tracking-wider text-slate-600 mb-0.5">{label}</div>
      <div className="text-xs font-semibold" style={{ color: color ?? '#cbd5e1' }}>{value}</div>
    </div>
  );
}
