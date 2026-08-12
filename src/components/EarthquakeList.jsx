import EarthquakeCard from './EarthquakeCard';

export default function EarthquakeList({ earthquakes, selectedEq, onSelect, sort, setSort }) {
  const sorted = [...earthquakes].sort((a, b) =>
    sort === 'magnitude'
      ? (b.properties.mag ?? 0) - (a.properties.mag ?? 0)
      : b.properties.time - a.properties.time
  );

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#1a2444] shrink-0">
        <span className="text-[11px] text-slate-500">
          <span className="text-slate-300 font-semibold">{earthquakes.length}</span> sismos
        </span>
        <div className="flex gap-0.5">
          {[{ id: 'time', label: 'Recientes' }, { id: 'magnitude', label: 'Magnitud' }].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setSort(id)}
              className={`text-[11px] px-2 py-1 rounded transition-colors ${
                sort === id ? 'text-[#00d4ff] bg-[#00d4ff]/10' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-slate-600">
            <svg className="w-10 h-10 mb-3 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <p className="text-sm">Sin sismos en este período</p>
            <p className="text-xs mt-1 text-slate-700">Prueba ajustar los filtros</p>
          </div>
        ) : (
          sorted.map(eq => (
            <EarthquakeCard
              key={eq.id}
              earthquake={eq}
              isSelected={selectedEq?.id === eq.id}
              onSelect={onSelect}
            />
          ))
        )}
      </div>
    </div>
  );
}
