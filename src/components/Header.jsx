import { formatRelativeTime } from '../utils/earthquakeUtils';

export default function Header({ earthquakes, isLoading, lastUpdated }) {
  const maxMag = earthquakes.length
    ? earthquakes.reduce((max, e) => Math.max(max, e.properties.mag ?? 0), 0).toFixed(1)
    : '—';

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-[#1a2444] bg-[#0a0f1e] shrink-0 z-10">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <svg className="w-5 h-5 text-[#00d4ff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          <span className="text-base font-bold tracking-widest text-white uppercase">Sismic Monitor</span>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#1e2d50] bg-[#0d1224]">
          <span className={`w-1.5 h-1.5 rounded-full ${isLoading ? 'bg-amber-400' : 'bg-emerald-400 animate-[pulse_2s_ease-in-out_infinite]'}`} />
          <span className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase">
            {isLoading ? 'Actualizando' : 'En vivo'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <StatBlock label="Sismos detectados" value={earthquakes.length} />
        <StatBlock label="Magnitud máxima" value={maxMag} accent />
        {lastUpdated && (
          <div className="text-right hidden sm:block">
            <div className="text-xs text-slate-500">Última actualización</div>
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
      <div className={`text-2xl font-bold tabular-nums leading-none ${accent ? 'text-[#00d4ff]' : 'text-white'}`}>
        {value}
      </div>
      <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">{label}</div>
    </div>
  );
}
