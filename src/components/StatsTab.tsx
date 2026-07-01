import type { ReactNode } from 'react';
import { useMemo, useState, useEffect } from 'react';
import type { DayItinerary } from '../types';
import { MEAL_TYPES, transitTotal } from '../data';
import { Utensils, MapPin, CalendarDays, Footprints } from 'lucide-react';

function haversine(a: [number, number], b: [number, number]) {
  const R = 3958.8, toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]), dLon = toRad(b[1] - a[1]);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

// Real walking-route distance via the free OSM foot router (no key). Throws on any failure.
async function footMiles(days: DayItinerary[]): Promise<number> {
  let meters = 0;
  for (const d of days) {
    const pts = d.stops.filter(s => s.ll).map(s => s.ll!.split(',').map(Number) as [number, number]);
    if (pts.length < 2) continue;
    const coordStr = pts.map(([lat, lon]) => `${lon},${lat}`).join(';');
    const url = `https://routing.openstreetmap.de/routed-foot/route/v1/foot/${coordStr}?overview=false`;
    const r = await fetch(url);
    if (!r.ok) throw new Error('route http ' + r.status);
    const j = await r.json();
    if (j.code !== 'Ok' || !j.routes?.[0]) throw new Error('route not ok');
    meters += j.routes[0].distance;
  }
  return meters / 1609.34;
}

export default function StatsTab({ days, completedCount }: { days: DayItinerary[]; completedCount: number }) {
  const { meals, crowMiles } = useMemo(() => {
    let meals = 0, m = 0;
    days.forEach(d => {
      const pts = d.stops.filter(s => s.ll).map(s => s.ll!.split(',').map(Number) as [number, number]);
      d.stops.forEach(s => { if (MEAL_TYPES.includes(s.type)) meals++; });
      for (let i = 1; i < pts.length; i++) m += haversine(pts[i - 1], pts[i]);
    });
    return { meals, crowMiles: Math.round(m * 10) / 10 };
  }, [days]);

  const [routeMiles, setRouteMiles] = useState<number | null>(null);
  const [routing, setRouting] = useState(true);
  useEffect(() => {
    let alive = true;
    setRouting(true);
    footMiles(days)
      .then(mi => { if (alive) setRouteMiles(Math.round(mi * 10) / 10); })
      .catch(() => { if (alive) setRouteMiles(null); })
      .finally(() => { if (alive) setRouting(false); });
    return () => { alive = false; };
  }, [days]);

  const routed = routeMiles != null;
  const walkValue = routing ? '…' : `${routed ? routeMiles : crowMiles} mi`;
  const walkLabel = routed ? '~WALK ROUTE' : '~WALK (CROW-FLY)';

  const perDay = days.map(d => ({ name: d.dayName, n: d.stops.filter(s => MEAL_TYPES.includes(s.type)).length }));
  const maxN = Math.max(...perDay.map(d => d.n), 1);

  return (
    <div className="fade-in-up">
      <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight mb-6">Trip <span className="text-primary">Stats</span></h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Stat icon={<Utensils />} label="MEALS DONE" value={`${completedCount}/${meals}`} tint="border-b-primary" />
        <Stat icon={<MapPin />} label="FOOD STOPS" value={String(meals)} tint="border-b-tertiary" />
        <Stat icon={<CalendarDays />} label="DAYS" value={String(days.length)} tint="border-b-secondary-container" />
        <Stat icon={<Footprints />} label={walkLabel} value={walkValue} tint="border-b-primary" />
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-soft mb-8">
        <h3 className="font-display font-bold mb-6">Meals per day</h3>
        <div className="space-y-4">
          {perDay.map(d => (
            <div key={d.name} className="flex items-center gap-4">
              <span className="w-24 text-xs font-bold text-gray-500 shrink-0">{d.name}</span>
              <div className="flex-1 bg-gray-100 h-5 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${(d.n / maxN) * 100}%` }} />
              </div>
              <span className="font-display font-bold text-sm w-6 text-right">{d.n}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-secondary-container rounded-3xl p-8 flex justify-between items-center shadow-soft-yellow">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-on-secondary-container">TRANSIT TOTAL</h2>
          <p className="text-xs font-bold opacity-70 tracking-widest">PER PERSON · FOOD NOT INCLUDED</p>
        </div>
        <span className="font-display font-extrabold text-4xl text-on-secondary-container">{transitTotal}</span>
      </div>
      <p className="text-[11px] text-gray-400 mt-4 text-center">
        {routing
          ? 'Calculating walking-route distance…'
          : routed
            ? 'Walking-route distance between mapped stops (real streets, via OSM). Note: a few legs you\u2019ll actually take the subway.'
            : 'Routing unavailable — showing a straight-line estimate between stops instead.'}
      </p>
    </div>
  );
}

function Stat({ icon, label, value, tint }: { icon: ReactNode; label: string; value: string; tint: string }) {
  return (
    <div className={`bg-white rounded-2xl p-5 shadow-soft border-b-4 ${tint}`}>
      <div className="text-primary mb-2">{icon}</div>
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="font-display font-bold text-xl text-gray-900">{value}</p>
    </div>
  );
}
