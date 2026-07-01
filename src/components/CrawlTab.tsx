import DayMap from './DayMap';
import type { DayItinerary, Stop } from '../types';
import { MEAL_TYPES } from '../data';
import {
  Train, Croissant, Utensils, Footprints, AlertTriangle, UtensilsCrossed, IceCream, Check,
} from 'lucide-react';

const ACCENTS = ['border-l-primary', 'border-l-tertiary', 'border-l-secondary-container'];
const DOTS = ['bg-primary', 'bg-tertiary', 'bg-secondary-container'];

function iconFor(type: Stop['type']) {
  switch (type) {
    case 'train': return Train;
    case 'bakery': return Croissant;
    case 'dessert': return IceCream;
    case 'dinner': return UtensilsCrossed;
    case 'food': return Utensils;
    case 'walk': return Footprints;
    default: return Utensils;
  }
}

interface Props {
  days: DayItinerary[];
  selectedDayIndex: number;
  setSelectedDayIndex: (i: number) => void;
  completed: Set<string>;
  hidden: Set<string>;
  toggleStop: (id: string) => void;
}

export default function CrawlTab({ days, selectedDayIndex, setSelectedDayIndex, completed, hidden, toggleStop }: Props) {
  const day = days[selectedDayIndex];
  const visibleStops = day.stops.filter(s => !hidden.has(s.id));
  let mealIdx = -1;

  return (
    <div className="fade-in-up">
      {/* Day selector */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-2">
        {days.map((d, i) => (
          <button key={d.dayName} onClick={() => setSelectedDayIndex(i)}
            className={`shrink-0 px-5 py-2 rounded-full font-display font-bold text-sm transition-all ${
              i === selectedDayIndex ? 'bg-primary text-white shadow-soft' : 'bg-white text-gray-400 hover:text-gray-600'
            }`}>
            {d.dayName}
          </button>
        ))}
      </div>

      {/* Header */}
      <header className="mb-6">
        <span className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full font-display font-extrabold text-xs mb-3 shadow-soft-yellow">
          {day.dateLabel}
        </span>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
          {day.dayName} <span className="text-primary">CRAWL</span>
        </h1>
        <p className="flex items-center gap-2 mt-2 text-xs font-bold tracking-widest text-gray-500">
          <span className="w-2 h-2 rounded-full bg-tertiary-container" /> {day.subtitle}
        </p>
      </header>

      <DayMap stops={visibleStops} />

      {/* Timeline */}
      <div className="relative pl-8 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-1 before:bg-gray-200 before:rounded-full space-y-4">
        {visibleStops.map((stop) => {
          const Icon = iconFor(stop.type);
          const isMeal = MEAL_TYPES.includes(stop.type);
          if (isMeal) mealIdx++;
          const accent = ACCENTS[Math.max(0, mealIdx) % 3];
          const dot = DOTS[Math.max(0, mealIdx) % 3];
          const done = completed.has(stop.id);

          if (stop.type === 'warning') {
            return (
              <div key={stop.id} className="relative">
                <span className="absolute -left-[26px] top-2 w-4 h-4 rounded-full bg-error border-4 border-white" />
                <div className="bg-error-container text-on-error-container rounded-2xl p-4 flex items-center gap-3 shadow-soft-pink">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <p className="font-bold text-sm">{stop.title}</p>
                </div>
              </div>
            );
          }

          if (stop.type === 'train' || stop.type === 'walk') {
            return (
              <div key={stop.id} className="relative">
                <span className="absolute -left-[26px] top-3 w-4 h-4 rounded-full bg-gray-300 border-4 border-white" />
                <div className="bg-white/70 rounded-full px-5 py-3 flex items-center justify-between gap-4 shadow-soft">
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-gray-400">{stop.time}</p>
                      <h3 className="font-display font-bold text-sm leading-tight text-gray-800">{stop.title}</h3>
                    </div>
                  </div>
                  {stop.priceTag && <span className="text-[11px] font-bold text-primary bg-primary-container/20 px-3 py-1 rounded-full whitespace-nowrap">{stop.priceTag}</span>}
                </div>
              </div>
            );
          }

          // Food-type card
          return (
            <div key={stop.id} className="relative">
              <span className={`absolute -left-[27px] top-3 w-5 h-5 rounded-full ${dot} border-4 border-white`} />
              <article className={`bg-white rounded-2xl p-5 shadow-soft border-l-8 ${accent} transition-all hover:-translate-y-1 ${done ? 'opacity-60' : ''}`}>
                <div className="flex justify-between items-start gap-3 mb-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wider text-primary mb-1">{stop.time}</p>
                    <h2 className={`font-display text-xl font-bold text-gray-900 ${done ? 'line-through' : ''}`}>{stop.title}</h2>
                  </div>
                  <button onClick={() => toggleStop(stop.id)}
                    className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90 ${
                      done ? 'bg-primary text-white' : 'bg-gray-100 text-gray-300 hover:bg-gray-200'
                    }`} title={done ? 'Mark not done' : 'Mark done'}>
                    <Check className="w-5 h-5" />
                  </button>
                </div>
                {stop.tags && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {stop.tags.map(t => (
                      <span key={t} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide">{t}</span>
                    ))}
                  </div>
                )}
                {stop.description && <p className="text-sm text-gray-500 leading-relaxed">{stop.description}</p>}
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
