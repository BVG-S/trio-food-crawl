import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Stop } from '../types';

const ACCENT = ['#006782', '#a13470', '#705d00'];

export default function DayMap({ stops, height = 220 }: { stops: Stop[]; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const pts = stops.filter(s => s.ll);
    if (!ref.current || pts.length === 0) return;
    const map = L.map(ref.current, { scrollWheelZoom: false });
    mapRef.current = map;
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; OpenStreetMap',
    }).addTo(map);

    const coords = pts.map(s => s.ll!.split(',').map(Number) as [number, number]);
    if (coords.length > 1) L.polyline(coords, { color: '#006782', weight: 3, opacity: 0.6, dashArray: '4,7' }).addTo(map);
    coords.forEach((c, i) => {
      const color = ACCENT[i % ACCENT.length];
      L.marker(c, {
        icon: L.divIcon({
          className: 'trio-pin',
          html: `<span style="background:${color}"><b>${i + 1}</b></span>`,
          iconSize: [24, 24], iconAnchor: [12, 22],
        }),
      }).addTo(map).bindPopup(`${i + 1}. ${pts[i].title}`);
    });
    if (coords.length > 1) map.fitBounds(coords, { padding: [28, 28] });
    else map.setView(coords[0], 15);
    setTimeout(() => map.invalidateSize(), 120);

    return () => { map.remove(); mapRef.current = null; };
  }, [stops]);

  const pts = stops.filter(s => s.ll);
  if (pts.length === 0) return null;

  const routeUrl = (() => {
    const p = pts.map(s => s.ll!);
    const o = p[0], d = p[p.length - 1];
    const way = p.slice(1, -1).join('|');
    let u = `https://www.google.com/maps/dir/?api=1&origin=${o}&destination=${d}&travelmode=walking`;
    if (way) u += `&waypoints=${way}`;
    return u;
  })();

  return (
    <div className="rounded-2xl overflow-hidden shadow-soft bg-white mb-6">
      <div ref={ref} style={{ height, width: '100%' }} />
      <a href={routeUrl} target="_blank" rel="noopener noreferrer"
         className="block text-center py-3 bg-primary text-white font-display font-bold text-sm hover:bg-primary-hover transition-colors">
        🗺️ Open walking route in Google Maps ({pts.length} stops) →
      </a>
    </div>
  );
}
