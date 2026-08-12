export const MAG_SCALE = [
  { min: 0,  max: 2,   color: '#6b7280', label: 'Micro'    },
  { min: 2,  max: 3,   color: '#22c55e', label: 'Menor'    },
  { min: 3,  max: 4,   color: '#eab308', label: 'Leve'     },
  { min: 4,  max: 5,   color: '#f97316', label: 'Moderado' },
  { min: 5,  max: 6,   color: '#ef4444', label: 'Fuerte'   },
  { min: 6,  max: 7,   color: '#dc2626', label: 'Mayor'    },
  { min: 7,  max: 99,  color: '#7c3aed', label: 'Gran'     },
];

function getEntry(magnitude) {
  return MAG_SCALE.find(e => magnitude >= e.min && magnitude < e.max) ?? MAG_SCALE.at(-1);
}

export function getMagnitudeColor(magnitude) {
  return getEntry(magnitude).color;
}

export function getMagnitudeLabel(magnitude) {
  return getEntry(magnitude).label;
}

export function getMarkerRadius(magnitude) {
  return Math.max(4, magnitude * 3.5);
}

export function formatRelativeTime(timestamp) {
  const diff = Date.now() - timestamp;
  if (diff < 0) return 'Ahora';
  const mins = Math.floor(diff / 60_000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  if (mins < 1) return 'Ahora';
  if (mins < 60) return `hace ${mins} min`;
  if (hours < 24) return `hace ${hours} h`;
  return `hace ${days} d`;
}

export function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatCoords(lat, lon) {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'O';
  return `${Math.abs(lat).toFixed(2)}°${latDir}, ${Math.abs(lon).toFixed(2)}°${lonDir}`;
}
