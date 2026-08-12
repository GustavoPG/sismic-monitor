import { useState } from 'react';
import { useEarthquakes } from './hooks/useEarthquakes';
import Header from './components/Header';
import MapView from './components/MapView';
import Sidebar from './components/Sidebar';

export default function App() {
  const [filters, setFilters] = useState({ minMagnitude: 2.5, period: 'day' });
  const [selectedEq, setSelectedEq] = useState(null);

  const { earthquakes, isLoading, error, lastUpdated } = useEarthquakes({
    minMagnitude: filters.minMagnitude,
    period: filters.period,
  });

  const handleSelect = (eq) => {
    setSelectedEq(prev => (prev?.id === eq.id ? null : eq));
  };

  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <Header earthquakes={earthquakes} isLoading={isLoading} lastUpdated={lastUpdated} />

      {error && (
        <div className="flex items-center gap-2 px-4 py-2 bg-red-950/60 border-b border-red-900/50 text-red-400 text-sm shrink-0">
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error} — reintentando en 60 s
        </div>
      )}

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <MapView
          earthquakes={earthquakes}
          selectedEq={selectedEq}
          onSelect={handleSelect}
          isLoading={isLoading}
        />
        <Sidebar
          earthquakes={earthquakes}
          filters={filters}
          setFilters={setFilters}
          selectedEq={selectedEq}
          onSelect={handleSelect}
        />
      </div>
    </div>
  );
}
