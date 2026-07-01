import { useState, useMemo } from 'react';
import { itineraries, profiles, proTips, initialPackForTrip, initialDayBagRoaming, MEAL_TYPES } from './data';
import type { ChecklistItem } from './types';
import { useShared } from './lib/useShared';
import { useWeather } from './lib/useWeather';
import CrawlTab from './components/CrawlTab';
import PackTab from './components/PackTab';
import MapTab from './components/MapTab';
import StatsTab from './components/StatsTab';
import ChatPlanner from './components/ChatPlanner';
import { Map as MapIcon, Utensils, Briefcase, BarChart3, CloudSun } from 'lucide-react';

type Tab = 'MAP' | 'CRAWL' | 'PACK' | 'STATS';

// packing stays local per-device (matches the original app)
function useLocalChecklist(key: string, initial: ChecklistItem[]) {
  const [items, setItems] = useState<ChecklistItem[]>(() => {
    try { const s = localStorage.getItem(key); if (s) return JSON.parse(s); } catch { /* ignore */ }
    return initial;
  });
  const toggle = (id: string) => setItems(prev => {
    const next = prev.map(i => (i.id === id ? { ...i, checked: !i.checked } : i));
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* ignore */ }
    return next;
  });
  return [items, toggle] as const;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('CRAWL');
  const [selectedDayIndex, setSelectedDayIndex] = useState(1);

  const { completed, hidden, status, toggleStop, setStopDone, toggleHidden, resetPlan } = useShared();
  const { weather, loading, refresh } = useWeather();
  const [packForTrip, togglePack] = useLocalChecklist('trio_pack', initialPackForTrip);
  const [dayBag, toggleBag] = useLocalChecklist('trio_bag', initialDayBagRoaming);

  const totalCount = useMemo(
    () => itineraries.reduce((n, d) => n + d.stops.filter(s => MEAL_TYPES.includes(s.type)).length, 0), []);
  const completedMeals = useMemo(() => {
    const mealIds = new Set(itineraries.flatMap(d => d.stops.filter(s => MEAL_TYPES.includes(s.type)).map(s => s.id)));
    return [...completed].filter(id => mealIds.has(id)).length;
  }, [completed]);

  const dot = status === 'ok' ? 'bg-green-500' : status === 'off' ? 'bg-gray-300' : 'bg-secondary-container animate-pulse';

  return (
    <div className="min-h-screen bg-neutral-bg flex flex-col font-sans relative">
      {/* Header */}
      <header className="glass-panel border-b border-gray-100 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-40">
        <div onClick={() => setActiveTab('CRAWL')} className="flex items-center gap-1.5 cursor-pointer select-none">
          <span className="text-primary font-black text-2xl tracking-widest italic">TRIO FOOD CRAWL</span>
          <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {(['MAP', 'CRAWL', 'PACK', 'STATS'] as Tab[]).map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`text-xs font-black tracking-widest uppercase relative py-1.5 ${activeTab === t ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`}>
              {t}{activeTab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            <span className={`w-2 h-2 rounded-full ${dot}`} />{status === 'ok' ? 'Synced' : status === 'off' ? 'Offline' : 'Sync'}
          </span>
          <button onClick={() => { setActiveTab('PACK'); refresh(); }}
            className="w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-primary border border-slate-100 shadow-soft transition-transform hover:scale-105 active:scale-95" title="Live weather">
            <CloudSun className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 md:px-8 py-8">
        {activeTab === 'CRAWL' && (
          <CrawlTab days={itineraries} selectedDayIndex={selectedDayIndex} setSelectedDayIndex={setSelectedDayIndex}
            completed={completed} hidden={hidden} toggleStop={toggleStop} />
        )}
        {activeTab === 'PACK' && (
          <PackTab completedCount={completedMeals} totalCount={totalCount} profiles={profiles} proTips={proTips}
            packForTrip={packForTrip} togglePackForTrip={togglePack} dayBagRoaming={dayBag} toggleDayBagRoaming={toggleBag}
            weather={weather} refreshWeather={refresh} loadingWeather={loading} />
        )}
        {activeTab === 'MAP' && <MapTab days={itineraries} completed={completed} />}
        {activeTab === 'STATS' && <StatsTab days={itineraries} completedCount={completedMeals} />}
      </main>

      {/* Floating bottom pill nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-md">
        <div className="glass-panel rounded-full shadow-2xl px-4 py-2 flex justify-between items-center">
          {([['MAP', MapIcon], ['CRAWL', Utensils], ['PACK', Briefcase], ['STATS', BarChart3]] as const).map(([t, Icon]) => {
            const active = activeTab === t;
            return (
              <button key={t} onClick={() => setActiveTab(t)} className="flex flex-col items-center py-1.5 px-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform ${active ? 'bg-primary text-white scale-110 shadow-md' : 'text-gray-400 hover:text-gray-600'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-[9px] font-black tracking-widest mt-0.5 ${active ? 'text-primary' : 'text-gray-400'}`}>{t}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ChatPlanner days={itineraries} toggleStop={toggleStop} setStopDone={setStopDone} toggleHidden={toggleHidden} resetPlan={resetPlan} />

      <footer className="bg-white border-t border-gray-100 py-12 px-6 text-center space-y-4 pb-40">
        <div className="flex justify-center items-center gap-1.5 text-primary font-black tracking-widest italic text-xl select-none">
          <span>TRIO FOOD CRAWL</span><span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
        </div>
        <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">BUILT FOR SUDARSHAN • KEERTHANA • SRAVANI • JULY 2–5, 2026</p>
        <div className="flex justify-center items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
          <span className="w-2.5 h-2.5 rounded-full bg-secondary-container" />
        </div>
      </footer>
    </div>
  );
}
