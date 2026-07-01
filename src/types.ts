export type StopType = 'train' | 'bakery' | 'food' | 'walk' | 'warning' | 'dinner' | 'dessert';

export interface Stop {
  id: string;
  time: string;
  location?: string;
  title: string;
  type: StopType;
  tags?: string[];
  description?: string;
  priceTag?: string;
  ll?: string; // "lat,lng" for map stops
}

export interface DayItinerary {
  dayName: string;
  dateLabel: string;
  subtitle: string;
  stops: Stop[];
}

export interface Profile {
  id: string;
  name: string;
  diet: string;
  color: string;
}

export interface ProTip { id: string; num: string; title: string; text: string; }
export interface ChecklistItem { id: string; text: string; checked: boolean; }
export interface WeatherData { now: number | null; high: number | null; low: number | null; rain: number | null; }
