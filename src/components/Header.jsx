import { formatRelativeTime } from '../utils/earthquakeUtils';

export default function Header({ earthquakes, isLoading, lastUpdated, onRefresh }) {
  const maxMag = earthquakes.length
    ? earthquakes.reduce((max, e) => Math.max(max, e.properties.mag ?? 0), 0).toFixed(1)
    : '—';

  return (
    <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#1a2444] bg-[#0a0f1e] shrink-0 z-10">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-[#00d4ff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          <span className="text-sm sm:text-base font-bold tracking-widest text-white uppercase">Sismic Monitor</span>
        </div>

        <button
          onClick={onRefresh}
          disabled={isLoading}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#1e2d50] bg-[#0d1224] hover:border-[#00d4ff]/40 transition-colors group cursor-pointer"
          title="Actualizar datos ahora"
        >
          <span className={`w-1.5 h-1.5 rounded-full ${isLoading ? 'bg-amber-400' : 'bg-emerald-400 animate-[pulse_2s_ease-in-out_infinite]'}`} />
          <span className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase group-hover:text-slate-200">
            {isLoading ? 'Actualizando' : 'En vivo'}
          </span>
          <svg
            className={`w-3 h-3 text-slate-500 group-hover:text-[#00d4ff] transition-transform ${isLoading ? 'animate-spin text-[#00d4ff]' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-4 sm:gap-8">
        <StatBlock label="Sismos" value={earthquakes.length} />
        <StatBlock label="Mag. máxima" value={maxMag} accent />
        {lastUpdated && (
          <div className="text-right hidden md:block">
            <div className="text-[10px] text-slate-500 uppercase tracking-wider">Última actualización</div>
            <div className="text-xs text-slate-400">{formatRelativeTime(lastUpdated.getTime())}</div>
          </div>
        )}
      </div>
    </header>
  );
}

function StatBlock({ label, value, accent }) {
  return (
    <div className="text-right">
      <div className={`text-xl sm:text-2xl font-bold tabular-nums leading-none ${accent ? 'text-[#00d4ff]' : 'text-white'}`}>
        {value}
      </div>
      <div className="text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">{label}</div>
    </div>
  );
}
