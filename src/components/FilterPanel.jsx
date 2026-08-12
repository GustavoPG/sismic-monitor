const PERIODS = [
  { id: 'hour', label: 'Última hora' },
  { id: 'day',  label: 'Últimas 24h' },
  { id: 'week', label: 'Esta semana' },
  { id: 'month', label: 'Este mes'   },
];

export default function FilterPanel({ filters, setFilters }) {
  return (
    <div className="p-4 border-b border-[#1a2444] shrink-0">
      <div className="mb-4">
        <label className="block text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-2">
          Período
        </label>
        <div className="grid grid-cols-2 gap-1">
          {PERIODS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setFilters(f => ({ ...f, period: id }))}
              className={`py-1.5 px-2 rounded-md text-xs font-medium transition-all ${
                filters.period === id
                  ? 'bg-[#00d4ff] text-[#07090f] shadow-[0_0_12px_rgba(0,212,255,0.3)]'
                  : 'bg-[#0d1224] text-slate-400 border border-[#1a2444] hover:border-[#2a3a5e] hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Magnitud mínima
          </label>
          <span className="text-sm font-bold text-[#00d4ff] tabular-nums">
            {filters.minMagnitude.toFixed(1)}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="7"
          step="0.5"
          value={filters.minMagnitude}
          onChange={e => setFilters(f => ({ ...f, minMagnitude: parseFloat(e.target.value) }))}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#00d4ff]"
          style={{ background: `linear-gradient(to right, #00d4ff ${(filters.minMagnitude / 7) * 100}%, #1a2444 0%)` }}
        />
        <div className="flex justify-between text-[10px] text-slate-600 mt-1">
          <span>0</span><span>3.5</span><span>7.0</span>
        </div>
      </div>
    </div>
  );
}
