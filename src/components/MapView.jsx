import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, GeoJSON, useMap } from 'react-leaflet';
import { getMagnitudeColor, getMarkerRadius, formatRelativeTime, formatCoords, MAG_SCALE } from '../utils/earthquakeUtils';

function MapController({ selectedEq, resetTrigger }) {
  const map = useMap();

  useEffect(() => {
    if (selectedEq) {
      const [lon, lat] = selectedEq.geometry.coordinates;
      map.flyTo([lat, lon], Math.max(map.getZoom(), 6), { duration: 1.2 });
    }
  }, [selectedEq, map]);

  useEffect(() => {
    if (resetTrigger) {
      map.flyTo([20, 0], 2, { duration: 1 });
    }
  }, [resetTrigger, map]);

  return null;
}

function LoadingOverlay({ isLoading }) {
  if (!isLoading) return null;
  return (
    <div className="absolute top-0 left-0 right-0 z-[500] h-0.5 overflow-hidden">
      <div
        className="absolute h-full bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent"
        style={{ animation: 'loading-slide 1.4s ease-in-out infinite', width: '55%' }}
      />
    </div>
  );
}

export default function MapView({ earthquakes, selectedEq, onSelect, isLoading }) {
  const [platesData, setPlatesData] = useState(null);
  const [showPlates, setShowPlates] = useState(true);
  const [resetTrigger, setResetTrigger] = useState(0);

  useEffect(() => {
    let isMounted = true;
    fetch('https://raw.githubusercontent.com/fraxen/tectonicplates/master/GeoJSON/PB2002_boundaries.json')
      .then(res => res.json())
      .then(data => {
        if (isMounted) setPlatesData(data);
      })
      .catch(() => {
        // Fallback silently if offline or blocked
      });
    return () => { isMounted = false; };
  }, []);

  const handleResetMap = () => {
    setResetTrigger(prev => prev + 1);
    if (selectedEq) onSelect(selectedEq); // Clear selection if active
  };

  return (
    <div className="flex-1 relative h-full w-full">
      <LoadingOverlay isLoading={isLoading} />

      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; OpenStreetMap &copy; CARTO'
        />

        {showPlates && platesData && (
          <GeoJSON
            data={platesData}
            style={{
              color: '#ff4d4d',
              weight: 1.5,
              opacity: 0.55,
              dashArray: '4, 4',
            }}
          />
        )}

        {earthquakes.map(eq => {
          const [lon, lat] = eq.geometry.coordinates;
          const mag = eq.properties.mag ?? 0;
          const color = getMagnitudeColor(mag);
          const isSelected = selectedEq?.id === eq.id;

          return (
            <CircleMarker
              key={eq.id}
              center={[lat, lon]}
              radius={getMarkerRadius(mag)}
              pathOptions={{
                color: isSelected ? '#ffffff' : color,
                fillColor: color,
                fillOpacity: isSelected ? 1 : 0.65,
                weight: isSelected ? 2.5 : 1,
              }}
              eventHandlers={{ click: () => onSelect(eq) }}
            >
              <Popup className="eq-popup">
                <div style={{ minWidth: '180px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 700, color, marginBottom: '4px' }}>
                    M {mag.toFixed(1)}
                  </div>
                  <div style={{ fontSize: '13px', color: '#e2e8f0', marginBottom: '6px', lineHeight: 1.4 }}>
                    {eq.properties.place ?? 'Ubicación desconocida'}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>
                    {formatRelativeTime(eq.properties.time)} &bull; Prof. {(eq.geometry.coordinates[2] ?? 0).toFixed(0)} km
                  </div>
                  <div style={{ fontSize: '11px', color: '#475569', marginTop: '2px' }}>
                    {formatCoords(lat, lon)}
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}

        <MapController selectedEq={selectedEq} resetTrigger={resetTrigger} />
      </MapContainer>

      {/* Map Action Overlay Controls (Top Right) */}
      <div className="absolute top-4 right-4 z-[400] flex flex-col gap-2">
        <button
          onClick={handleResetMap}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1a2444] bg-[#0a0f1e]/90 text-xs text-slate-300 hover:text-white hover:border-[#00d4ff]/40 backdrop-blur-sm transition-all shadow-lg"
          title="Centrar mapa global"
        >
          <svg className="w-3.5 h-3.5 text-[#00d4ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 002.5-2.5V7a2 2 0 00-2-2h-1a2 2 0 01-2-2V1.055M12 2a10 10 0 100 20 10 10 0 000-20z" />
          </svg>
          Restablecer Vista
        </button>

        {/* Tectonic Plates Toggle */}
        <button
          onClick={() => setShowPlates(prev => !prev)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs backdrop-blur-sm transition-all shadow-lg ${
            showPlates
              ? 'border-red-500/40 bg-red-950/40 text-red-300'
              : 'border-[#1a2444] bg-[#0a0f1e]/90 text-slate-400 hover:text-slate-200'
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${showPlates ? 'bg-red-500 animate-pulse' : 'bg-slate-600'}`} />
          Placas Tectónicas
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-6 left-4 z-[400] rounded-xl border border-[#1a2444] bg-[#0a0f1e]/90 backdrop-blur-sm p-3 shadow-xl">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-2">
          Magnitud
        </div>
        {MAG_SCALE.map(({ min, max, color, label }) => (
          <div key={label} className="flex items-center gap-2 mb-1 last:mb-0">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
            <span className="text-[11px] text-slate-400">
              {max < 99 ? `${min}–${max}` : `${min}+`} <span className="text-slate-600">{label}</span>
            </span>
          </div>
        ))}

        {showPlates && (
          <div className="mt-2 pt-2 border-t border-[#1a2444] flex items-center gap-2">
            <span className="w-3 border-b-2 border-dashed border-red-500 shrink-0" />
            <span className="text-[10px] text-red-400">Placas tectónicas</span>
          </div>
        )}
      </div>

      {/* Attribution */}
      <div className="absolute bottom-2 right-2 z-[400] text-[10px] text-slate-600 pointer-events-none">
        © OpenStreetMap © CARTO | USGS
      </div>
    </div>
  );
}
