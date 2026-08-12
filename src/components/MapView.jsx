import { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { getMagnitudeColor, getMarkerRadius, formatRelativeTime, formatCoords, MAG_SCALE } from '../utils/earthquakeUtils';

function MapController({ selectedEq }) {
  const map = useMap();
  useEffect(() => {
    if (!selectedEq) return;
    const [lon, lat] = selectedEq.geometry.coordinates;
    map.flyTo([lat, lon], Math.max(map.getZoom(), 6), { duration: 1.2 });
  }, [selectedEq, map]);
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
  return (
    <div className="flex-1 relative">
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

        <MapController selectedEq={selectedEq} />
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-6 left-4 z-[400] rounded-xl border border-[#1a2444] bg-[#0a0f1e]/90 backdrop-blur-sm p-3">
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
      </div>

      {/* Attribution */}
      <div className="absolute bottom-2 right-2 z-[400] text-[10px] text-slate-700">
        © OpenStreetMap © CARTO | USGS
      </div>
    </div>
  );
}
