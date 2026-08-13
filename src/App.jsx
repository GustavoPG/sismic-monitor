import { useState, useMemo, useEffect } from 'react';
import { useEarthquakes } from './hooks/useEarthquakes';
import Header from './components/Header';
import MapView from './components/MapView';
import Sidebar from './components/Sidebar';

export default function App() {
  const [filters, setFilters] = useState({
    minMagnitude: 2.5,
    period: 'day',
    searchQuery: '',
  });
  const [selectedEq, setSelectedEq] = useState(null);
  const [mobileTab, setMobileTab] = useState('map'); // 'map' | 'list'

  const { earthquakes, isLoading, error, lastUpdated, refetch } = useEarthquakes({
    minMagnitude: filters.minMagnitude,
    period: filters.period,
  });

  // Filter earthquakes by location search query
  const filteredEarthquakes = useMemo(() => {
    if (!filters.searchQuery?.trim()) return earthquakes;
    const query = filters.searchQuery.toLowerCase().trim();
    return earthquakes.filter(eq =>
      (eq.properties.place ?? '').toLowerCase().includes(query)
    );
  }, [earthquakes, filters.searchQuery]);

  // Clean up selection if the selected earthquake gets filtered out
  useEffect(() => {
    if (selectedEq && !filteredEarthquakes.some(e => e.id === selectedEq.id)) {
      setSelectedEq(null);
    }
  }, [filteredEarthquakes, selectedEq]);

  const handleSelect = (eq) => {
    setSelectedEq(prev => (prev?.id === eq.id ? null : eq));
    // If selected from list on mobile, switch view to map to show location
    if (mobileTab === 'list' && eq) {
      setMobileTab('map');
    }
  };

  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column' }} className="bg-[#07090f] text-slate-200">
      <Header
        earthquakes={filteredEarthquakes}
        isLoading={isLoading}
        lastUpdated={lastUpdated}
        onRefresh={refetch}
      />

      {error && (
        <div className="flex items-center justify-between gap-2 px-4 py-2 bg-red-950/70 border-b border-red-900/50 text-red-400 text-xs shrink-0">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>Error de conexión ({error}) — reintentando automáticamente</span>
          </div>
          <button
            onClick={refetch}
            className="underline hover:text-red-200 text-xs font-semibold px-2 py-0.5 rounded bg-red-900/40 hover:bg-red-900/70"
          >
            Reintentar ahora
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }} className="relative flex-col md:flex-row">
        {/* Map View */}
        <div className={`flex-1 relative h-full ${mobileTab === 'map' ? 'block' : 'hidden md:block'}`}>
          <MapView
            earthquakes={filteredEarthquakes}
            selectedEq={selectedEq}
            onSelect={handleSelect}
            isLoading={isLoading}
          />
        </div>

        {/* Sidebar View */}
        <div className={`h-full ${mobileTab === 'list' ? 'block flex-1' : 'hidden md:flex'}`}>
          <Sidebar
            earthquakes={filteredEarthquakes}
            filters={filters}
            setFilters={setFilters}
            selectedEq={selectedEq}
            onSelect={handleSelect}
          />
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (< md) */}
      <div className="md:hidden flex border-t border-[#1a2444] bg-[#0a0f1e] shrink-0 z-50">
        <button
          onClick={() => setMobileTab('map')}
          className={`flex-1 py-2.5 flex items-center justify-center gap-2 text-xs font-medium transition-colors ${
            mobileTab === 'map'
              ? 'text-[#00d4ff] bg-[#00d4ff]/10 border-t-2 border-[#00d4ff]'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          Mapa
        </button>
        <button
          onClick={() => setMobileTab('list')}
          className={`flex-1 py-2.5 flex items-center justify-center gap-2 text-xs font-medium transition-colors ${
            mobileTab === 'list'
              ? 'text-[#00d4ff] bg-[#00d4ff]/10 border-t-2 border-[#00d4ff]'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          Lista y Filtros ({filteredEarthquakes.length})
        </button>
      </div>
    </div>
  );
}
