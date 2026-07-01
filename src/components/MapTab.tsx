import type { ReactNode } from 'react';
import { useState } from 'react';
import DayMap from './DayMap';
import type { DayItinerary } from '../types';
import { Train, Footprints, CircleDollarSign } from 'lucide-react';

export default function MapTab({ days }: { days: DayItinerary[]; completed?: Set<string> }) {
  const [idx, setIdx] = useState(1);
  const day = days[idx];
  return (
    <div className="fade-in-up">
      <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight mb-2">
        The <span className="text-primary">Map</span>
      </h1>
      <p className="text-xs font-bold tracking-widest text-gray-500 mb-6">NUMBERED STOPS · TAP A PIN · WALKING ROUTE</p>

      <div className="flex gap-2 overflow-x-auto pb-4">
        {days.map((d, i) => (
          <button key={d.dayName} onClick={() => setIdx(i)}
            className={`shrink-0 px-5 py-2 rounded-full font-display font-bold text-sm transition-all ${
              i === idx ? 'bg-primary text-white shadow-soft' : 'bg-white text-gray-400 hover:text-gray-600'
            }`}>{d.dayName}</button>
        ))}
      </div>

      <DayMap key={idx} stops={day.stops} height={420} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
        <InfoCard icon={<Train className="w-5 h-5" />} title="METRO-NORTH" text="~$20 off-peak / ~$26–29 peak. Buy in the TrainTime app; weekends all off-peak." tint="bg-primary-container/10 text-primary" />
        <InfoCard icon={<CircleDollarSign className="w-5 h-5" />} title="SUBWAY / OMNY" text="Tap OMNY, $2.90/ride, free after 12 rides Mon–Sun. Each person taps their own." tint="bg-tertiary-container/15 text-tertiary" />
        <InfoCard icon={<Footprints className="w-5 h-5" />} title="PICKUP" text="Station ⇄ Vernon Terrace ~25 min walk; arrange a pickup for after-midnight returns." tint="bg-secondary-container/25 text-secondary" />
      </div>
    </div>
  );
}

function InfoCard({ icon, title, text, tint }: { icon: ReactNode; title: string; text: string; tint: string }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${tint}`}>{icon}</div>
      <h4 className="font-display font-bold mb-1">{title}</h4>
      <p className="text-sm text-gray-500 leading-relaxed">{text}</p>
    </div>
  );
}
