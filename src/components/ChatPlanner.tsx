import { useState } from 'react';
import type { DayItinerary } from '../types';
import { MessageCircle, X, Send } from 'lucide-react';

interface Msg { who: 'u' | 'b'; text: string; }
interface Props {
  days: DayItinerary[];
  toggleStop: (id: string) => void;
  setStopDone: (id: string, done: boolean) => void;
  toggleHidden: (id: string) => void;
  resetPlan: () => void;
}

export default function ChatPlanner({ days, setStopDone, toggleHidden, resetPlan }: Props) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([
    { who: 'b', text: 'I edit the plan from simple commands. Try "mark Golden Diner done", "skip L\u2019Industrie", or "reset plan".' },
  ]);

  const allStops = days.flatMap(d => d.stops);
  const find = (q: string) => allStops.find(s => s.title.toLowerCase().includes(q));

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const m = text.toLowerCase();
    setMsgs(prev => [...prev, { who: 'u', text }]);
    setInput('');
    let reply = 'Try "mark <place> done", "skip <place>", "unskip <place>", or "reset plan".';

    if (/reset( the)? plan|start over/.test(m)) { resetPlan(); reply = 'Reset the plan — all stops back.'; }
    else if (/^(mark|check|done)\b/.test(m) || /\bdone\b/.test(m)) {
      const q = m.replace(/(mark|check|done|as|the)/g, '').trim();
      const hit = find(q); if (hit) { setStopDone(hit.id, true); reply = `Marked ${hit.title} done ✓`; } else reply = 'Which place? e.g. "mark Golden Diner done".';
    } else if (/^(unskip|restore|add back)\b/.test(m)) {
      const q = m.replace(/(unskip|restore|add back|the)/g, '').trim();
      const hit = find(q); if (hit) { toggleHidden(hit.id); reply = `Restored ${hit.title}.`; } else reply = 'Which place should I add back?';
    } else if (/^(skip|remove|drop)\b/.test(m)) {
      const q = m.replace(/(skip|remove|drop|the)/g, '').trim();
      const hit = find(q); if (hit) { toggleHidden(hit.id); reply = `Skipped ${hit.title}. Say "unskip ${q}" to undo.`; } else reply = 'Which place should I skip?';
    }
    setMsgs(prev => [...prev, { who: 'b', text: reply }]);
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-28 right-4 md:right-8 z-50 w-[min(360px,calc(100vw-2rem))] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[70vh] fade-in-up">
          <div className="bg-primary text-white px-4 py-3 flex items-center gap-2">
            <span className="flex gap-1">
              <i className="w-2.5 h-2.5 rounded-full bg-primary-container inline-block" />
              <i className="w-2.5 h-2.5 rounded-full bg-tertiary-container inline-block" />
              <i className="w-2.5 h-2.5 rounded-full bg-secondary-container inline-block" />
            </span>
            <b className="font-display flex-1 uppercase text-sm tracking-wide">Trip Planner</b>
            <button onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {msgs.map((m, i) => (
              <div key={i} className={`text-sm px-3 py-2 rounded-2xl max-w-[85%] ${m.who === 'u' ? 'bg-primary text-white ml-auto rounded-br-sm' : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>{m.text}</div>
            ))}
          </div>
          <div className="flex gap-2 p-3 border-t border-gray-100">
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Tell the planner…" className="flex-1 bg-gray-50 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30" />
            <button onClick={send} className="bg-primary text-white rounded-xl px-3"><Send className="w-4 h-4" /></button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(o => !o)}
        className="fixed bottom-28 right-4 md:right-8 z-40 w-14 h-14 rounded-full bg-tertiary text-white shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform">
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </>
  );
}
