import { useState, useEffect, useCallback, useRef } from 'react';
import { useDebounce } from './useDebounce';

const API = 'https://earthquake.usgs.gov/fdsnws/event/1/query';
const PERIOD_HOURS = { hour: 1, day: 24, week: 168, month: 720 };
const PERIOD_LIMITS = { hour: 300, day: 500, week: 1000, month: 1000 };

export function useEarthquakes({ minMagnitude = 2.5, period = 'day' } = {}) {
  const debouncedMinMag = useDebounce(minMagnitude, 350);

  const [earthquakes, setEarthquakes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const abortRef = useRef(null);

  const fetchData = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    try {
      const now = new Date();
      const hours = PERIOD_HOURS[period] ?? 24;
      const limit = PERIOD_LIMITS[period] ?? 500;
      const starttime = new Date(now - hours * 3_600_000).toISOString();
      const url = `${API}?format=geojson&orderby=time&limit=${limit}&minmagnitude=${debouncedMinMag}&starttime=${starttime}`;

      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
      const data = await res.json();
      setEarthquakes(data.features ?? []);
      setLastUpdated(new Date());
      setError(null);
    } catch (e) {
      if (e.name !== 'AbortError') setError(e.message || 'Error de conexión');
    } finally {
      if (!controller.signal.aborted) setIsLoading(false);
    }
  }, [debouncedMinMag, period]);

  useEffect(() => {
    fetchData();
    const id = setInterval(fetchData, 60_000);
    return () => {
      clearInterval(id);
      abortRef.current?.abort();
    };
  }, [fetchData]);

  return { earthquakes, isLoading, error, lastUpdated, refetch: fetchData };
}
