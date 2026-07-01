import { useState, useCallback, useEffect } from 'react';
import type { WeatherData } from '../types';

const NYC = { lat: 40.7128, lon: -74.006 };

export function useWeather() {
  const [weather, setWeather] = useState<WeatherData>({ now: null, high: null, low: null, rain: null });
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${NYC.lat}&longitude=${NYC.lon}` +
        `&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
        `&temperature_unit=fahrenheit&timezone=America%2FNew_York`;
      const r = await fetch(url);
      const d = await r.json();
      setWeather({
        now: Math.round(d?.current?.temperature_2m ?? 0) || null,
        high: Math.round(d?.daily?.temperature_2m_max?.[0] ?? 0) || null,
        low: Math.round(d?.daily?.temperature_2m_min?.[0] ?? 0) || null,
        rain: d?.daily?.precipitation_probability_max?.[0] ?? null,
      });
    } catch {
      /* offline — leave as-is */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);
  return { weather, loading, refresh };
}
