import type { Profile, ProTip, ChecklistItem, WeatherData } from '../types';
import { transitCost, transitTotal } from '../data';
import { Lightbulb, Sun, RefreshCw, Backpack, ShoppingBag, User } from 'lucide-react';

interface Props {
  completedCount: number;
  totalCount: number;
  profiles: Profile[];
  proTips: ProTip[];
  packForTrip: ChecklistItem[];
  togglePackForTrip: (id: string) => void;
  dayBagRoaming: ChecklistItem[];
  toggleDayBagRoaming: (id: string) => void;
  weather: WeatherData;
  refreshWeather: () => void;
  loadingWeather: boolean;
}

function Check({ item, toggle, color }: { item: ChecklistItem; toggle: (id: string) => void; color: string }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <input type="checkbox" checked={item.checked} onChange={() => toggle(item.id)}
        className="w-6 h-6 rounded-full border-2 appearance-none cursor-pointer transition-all checked:bg-current"
        style={{ borderColor: color, color, backgroundImage: item.checked ? 'none' : 'none' }} />
      <span className={`text-sm ${item.checked ? 'line-through text-gray-400' : 'text-gray-800'}`}>{item.text}</span>
    </label>
  );
}

export default function PackTab(p: Props) {
  const pct = p.totalCount ? Math.round((p.completedCount / p.totalCount) * 100) : 0;
  return (
    <div className="fade-in-up space-y-10">
      {/* Progress + Weather row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 bg-primary text-white rounded-3xl p-8 flex flex-col justify-between shadow-soft relative overflow-hidden">
          <Utensils />
          <h3 className="font-display font-bold text-lg z-10">STOPS DONE</h3>
          <div className="flex items-baseline gap-2 z-10 my-2">
            <span className="font-display text-6xl font-extrabold leading-none">{String(p.completedCount).padStart(2, '0')}</span>
            <span className="opacity-70 font-bold">/ {p.totalCount}</span>
          </div>
          <div className="w-full bg-white/25 h-3 rounded-full overflow-hidden z-10">
            <div className="h-full bg-secondary-container rounded-full transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="md:col-span-8 bg-white rounded-3xl p-8 shadow-soft">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display font-bold text-lg text-primary flex items-center gap-2"><Sun className="w-5 h-5" /> NYC WEATHER</h3>
            <button onClick={p.refreshWeather} className="text-primary flex items-center gap-1.5 text-xs font-bold hover:opacity-70">
              <RefreshCw className={`w-4 h-4 ${p.loadingWeather ? 'animate-spin' : ''}`} /> UPDATE
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Tile label="NOW" value={p.weather.now} unit="°F" bg="bg-primary-container/15" fg="text-primary" />
            <Tile label="HIGH" value={p.weather.high} unit="°F" bg="bg-tertiary-container/20" fg="text-tertiary" />
            <Tile label="LOW" value={p.weather.low} unit="°F" bg="bg-gray-100" fg="text-gray-700" />
            <Tile label="RAIN" value={p.weather.rain} unit="%" bg="bg-gray-100" fg="text-gray-700" />
          </div>
          <p className="text-xs text-gray-400 mt-4">Live from Open-Meteo — the trip-day forecast fills in automatically within ~10 days.</p>
        </div>
      </div>

      {/* Pro tips + profiles */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7 bg-tertiary-container/40 rounded-3xl p-8 shadow-soft-pink">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center text-tertiary shadow-soft"><Lightbulb className="w-6 h-6" /></div>
            <h2 className="font-display font-bold text-xl text-tertiary">PRO TIPS</h2>
          </div>
          <div className="space-y-3">
            {p.proTips.map(t => (
              <div key={t.id} className="flex gap-3 items-start p-4 bg-white/60 rounded-2xl">
                <span className="font-display font-bold text-tertiary">{t.num}</span>
                <p className="text-sm text-gray-700"><span className="font-bold">{t.title}:</span> {t.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="md:col-span-5 flex flex-col gap-4">
          {p.profiles.map(pr => (
            <div key={pr.id} className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-soft border-l-8" style={{ borderColor: pr.color }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: pr.color + '1a', color: pr.color }}><User className="w-6 h-6" /></div>
              <div>
                <p className="font-display font-bold text-gray-900 leading-none">{pr.name}</p>
                <p className="text-[11px] font-bold uppercase mt-1" style={{ color: pr.color }}>{pr.diet}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Packing lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 shadow-soft">
          <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
            <h2 className="font-display font-bold text-lg flex items-center gap-2 text-primary"><Backpack className="w-5 h-5" /> Pack for the Trip</h2>
            <span className="font-mono text-xs text-gray-400">{p.packForTrip.filter(i => i.checked).length} / {p.packForTrip.length}</span>
          </div>
          <div className="space-y-4">{p.packForTrip.map(i => <Check key={i.id} item={i} toggle={p.togglePackForTrip} color="#006782" />)}</div>
        </div>
        <div className="bg-tertiary-container/20 rounded-3xl p-8 shadow-soft-pink">
          <div className="flex items-center justify-between mb-6 border-b border-tertiary/10 pb-4">
            <h2 className="font-display font-bold text-lg flex items-center gap-2 text-tertiary"><ShoppingBag className="w-5 h-5" /> Day Bag</h2>
            <span className="font-mono text-xs text-tertiary/70">{p.dayBagRoaming.filter(i => i.checked).length} / {p.dayBagRoaming.length}</span>
          </div>
          <div className="space-y-4">{p.dayBagRoaming.map(i => <Check key={i.id} item={i} toggle={p.toggleDayBagRoaming} color="#a13470" />)}</div>
        </div>
      </div>

      {/* Transit cost */}
      <div className="bg-white rounded-3xl p-8 shadow-soft">
        <h2 className="font-display font-bold text-lg mb-1">Transit Cost</h2>
        <p className="font-mono text-[11px] text-gray-400 uppercase tracking-wider mb-6">Per person · excluding food</p>
        <div className="space-y-3">
          {transitCost.map(row => (
            <div key={row.label} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
              <div><span className="font-bold text-sm text-gray-800 block">{row.label}</span><span className="text-[11px] text-gray-400">{row.sub}</span></div>
              {row.booked
                ? <span className="text-xs font-bold text-primary bg-primary-container/20 px-3 py-1 rounded-full">{row.value}</span>
                : <span className="font-display font-bold text-gray-900">{row.value}</span>}
            </div>
          ))}
          <div className="flex justify-between items-center pt-5 mt-2 border-t border-gray-100">
            <span className="font-display font-bold text-lg">Total</span>
            <span className="bg-secondary-container text-on-secondary-container px-5 py-2 rounded-xl font-display font-bold text-xl">{transitTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tile({ label, value, unit, bg, fg }: { label: string; value: number | null; unit: string; bg: string; fg: string }) {
  return (
    <div className={`${bg} rounded-2xl p-5 text-center`}>
      <p className="text-[11px] font-bold text-gray-500">{label}</p>
      <p className={`font-display font-bold text-2xl ${fg}`}>{value == null ? '—' : `${value}${unit}`}</p>
    </div>
  );
}

function Utensils() {
  return <div className="absolute top-4 right-4 opacity-10 text-white"><svg width="70" height="70" viewBox="0 0 24 24" fill="currentColor"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg></div>;
}
