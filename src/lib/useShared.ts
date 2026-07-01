import { useState, useEffect, useRef, useCallback } from 'react';

// Shared itinerary state across all phones via Netlify Blobs (/.netlify/functions/state).
// Falls back to localStorage cache when offline / not deployed.
export type SyncStatus = 'busy' | 'ok' | 'off';
interface Shared { completed: string[]; hidden: string[]; ts: number; }
const LS_KEY = 'trio_shared';

function readCache(): Shared {
  try { const s = localStorage.getItem(LS_KEY); if (s) return JSON.parse(s); } catch { /* ignore */ }
  return { completed: [], hidden: [], ts: 0 };
}

export function useShared() {
  const cached = readCache();
  const [completed, setCompleted] = useState<Set<string>>(new Set(cached.completed));
  const [hidden, setHidden] = useState<Set<string>>(new Set(cached.hidden));
  const [status, setStatus] = useState<SyncStatus>('busy');
  const tsRef = useRef<number>(cached.ts);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const push = useCallback((c: Set<string>, h: Set<string>) => {
    tsRef.current = Date.now();
    const payload: Shared = { completed: [...c], hidden: [...h], ts: tsRef.current };
    try { localStorage.setItem(LS_KEY, JSON.stringify(payload)); } catch { /* ignore */ }
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      setStatus('busy');
      fetch('/.netlify/functions/state', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      }).then(r => setStatus(r.ok ? 'ok' : 'off')).catch(() => setStatus('off'));
    }, 400);
  }, []);

  const pull = useCallback(async () => {
    try {
      const r = await fetch('/.netlify/functions/state', { cache: 'no-store' });
      if (!r.ok) { setStatus('off'); return; }
      const s = await r.json();
      if (s && typeof s.ts === 'number' && s.ts > tsRef.current) {
        tsRef.current = s.ts;
        if (Array.isArray(s.completed)) setCompleted(new Set(s.completed));
        if (Array.isArray(s.hidden)) setHidden(new Set(s.hidden));
        try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch { /* ignore */ }
      }
      setStatus('ok');
    } catch { setStatus('off'); }
  }, []);

  useEffect(() => {
    pull();
    const id = setInterval(pull, 15000);
    const onFocus = () => pull();
    window.addEventListener('focus', onFocus);
    return () => { clearInterval(id); window.removeEventListener('focus', onFocus); };
  }, [pull]);

  const toggleStop = useCallback((id: string) => {
    setCompleted(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      push(next, hidden);
      return next;
    });
  }, [hidden, push]);

  const setStopDone = useCallback((id: string, done: boolean) => {
    setCompleted(prev => {
      const next = new Set(prev);
      done ? next.add(id) : next.delete(id);
      push(next, hidden);
      return next;
    });
  }, [hidden, push]);

  const toggleHidden = useCallback((id: string) => {
    setHidden(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      push(completed, next);
      return next;
    });
  }, [completed, push]);

  const resetPlan = useCallback(() => {
    setHidden(() => { const next = new Set<string>(); push(completed, next); return next; });
  }, [completed, push]);

  return { completed, hidden, status, toggleStop, setStopDone, toggleHidden, resetPlan };
}
