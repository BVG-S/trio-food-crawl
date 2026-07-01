import type { DayItinerary, Profile, ProTip, ChecklistItem } from './types';

export const profiles: Profile[] = [
  { id: 'sudarshan', name: 'SUDARSHAN', diet: 'VEG · NO EGG / MUSHROOM / MEAT / FISH', color: '#006782' },
  { id: 'keerthana', name: 'KEERTHANA', diet: 'CHICKEN & SHRIMP ONLY · NO MUSHROOMS', color: '#a13470' },
  { id: 'sravani',   name: 'SRAVANI',   diet: 'CHICKEN & SHRIMP ONLY', color: '#705d00' },
];

export const proTips: ProTip[] = [
  { id: 'tip-1', num: '01', title: 'HOURS',    text: "NY Dosas closes 3 PM Friday — eat before it shuts (don't linger in the park)." },
  { id: 'tip-2', num: '02', title: 'LOCATION', text: "L'Industrie is the Little Italy spot (197 Grand St) — ~6 min from Chinatown, opens 11 AM Sat." },
  { id: 'tip-3', num: '03', title: 'TIMING',   text: '10 PM Sat Din Tai Fung overlaps the July 4 fireworks (~9:25 PM). Your call.' },
  { id: 'tip-4', num: '04', title: 'TRAINS',   text: 'Late ones home: Thu 11:52 PM, Sat 12:48 AM (the last). Confirm in TrainTime + pickup.' },
];

export const initialPackForTrip: ChecklistItem[] = [
  { id: 'pack-1', text: 'Peter Pan ticket + photo ID', checked: false },
  { id: 'pack-2', text: 'Phone + charger + cable', checked: false },
  { id: 'pack-3', text: 'Power bank (+ its cable)', checked: false },
  { id: 'pack-4', text: 'Broken-in walking shoes', checked: false },
  { id: 'pack-5', text: 'Light, breathable clothes (3–4 days)', checked: false },
  { id: 'pack-6', text: 'Sleepwear + one light layer (AC / trains)', checked: false },
  { id: 'pack-7', text: 'Toiletries, deodorant, meds', checked: false },
  { id: 'pack-8', text: 'Sunscreen SPF 30+ · sunglasses · cap', checked: false },
  { id: 'pack-9', text: 'Packable rain jacket / umbrella', checked: false },
  { id: 'pack-10', text: 'Cash + cards (some spots cash-only)', checked: false },
  { id: 'pack-11', text: 'Blister plasters · wet wipes', checked: false },
  { id: 'pack-12', text: 'Thank-you gift for Poughkeepsie host', checked: false },
];

export const initialDayBagRoaming: ChecklistItem[] = [
  { id: 'roam-1', text: 'Phone (itinerary + maps offline + TrainTime)', checked: false },
  { id: 'roam-2', text: 'Power bank + cable', checked: false },
  { id: 'roam-3', text: 'Refillable water bottle — refill often', checked: false },
  { id: 'roam-4', text: 'Sunscreen · sunglasses · cap', checked: false },
  { id: 'roam-5', text: 'Compact umbrella / poncho', checked: false },
  { id: 'roam-6', text: 'Cash + OMNY (each taps own)', checked: false },
  { id: 'roam-7', text: 'Wipes / hand sanitizer', checked: false },
  { id: 'roam-8', text: 'Foldable tote (snacks / leftovers)', checked: false },
];

export const transitCost = [
  { label: 'PETER PAN BUS', sub: 'Baltimore ⇄ PABT', value: 'BOOKED', booked: true },
  { label: 'METRO-NORTH', sub: '6 one-ways (Zone 9)', value: '$120–150' },
  { label: 'SUBWAY / OMNY', sub: 'Weekly cap (12 rides)', value: '$30–34' },
];
export const transitTotal = '$150–185';

export const itineraries: DayItinerary[] = [
  {
    dayName: 'THURSDAY', dateLabel: 'JULY 02', subtitle: 'BUS IN / TWO BRIDGES / LATE TRAIN',
    stops: [
      { id: 'thu-1', time: '02:30 PM', title: 'UBER → BUS (BALTIMORE)', type: 'train', priceTag: 'DEPARTS ~3 PM', description: 'Book the Uber ~2:30; Peter Pan departs around 3 PM.' },
      { id: 'thu-2', time: '07:30 PM', location: '42ND ST & 8TH AVE', title: 'ARRIVE PORT AUTHORITY', type: 'train', description: 'Into Manhattan. Head for the subway down to the Lower East Side.' },
      { id: 'thu-3', time: '07:45 PM', title: 'SUBWAY → EAST BROADWAY', type: 'walk', description: 'A/C/E to W 4 St, transfer to the F to East Broadway (~30 min).' },
      { id: 'thu-4', time: '09:00 PM — 123 MADISON ST', location: 'TWO BRIDGES', title: 'GOLDEN DINER', type: 'dinner', tags: ['9 PM RESERVATION', 'TILL 10 PM'], priceTag: '$$', ll: '40.7138,-73.9906', description: 'Modern Asian-American diner. 6 min walk from East Broadway. Menu leans egg-heavy, so Sudarshan sticks to the veg/vegan picks.' },
      { id: 'thu-5', time: '10:00 PM', title: 'WALK TO GRAND CENTRAL', type: 'walk', description: 'Stretch the legs ~1 hr up to GCT, or hop the subway if tired.' },
      { id: 'thu-6', time: '11:52 PM', title: 'TRAIN → POUGHKEEPSIE', type: 'train', priceTag: 'HUDSON LINE', description: 'In ~2 AM, then walk home / friend pickup.' },
    ],
  },
  {
    dayName: 'FRIDAY', dateLabel: 'JULY 03', subtitle: 'DOWNTOWN / GREENWICH VILLAGE / KOREATOWN',
    stops: [
      { id: 'fri-1', time: '07:58 AM', title: 'TRAIN FROM POUGHKEEPSIE', type: 'train', priceTag: 'GC BY ~10', description: '7:58 AM → Grand Central by ~10 AM.' },
      { id: 'fri-2', time: '10:15 AM — 35 COOPER SQ', location: 'COOPER SQUARE', title: 'LIBRAE BAKERY', type: 'bakery', tags: ['MIDDLE-EASTERN', 'PISTACHIO-ROSE BUN'], ll: '40.7281,-73.9908', description: 'Breakfast, done by 11:30. Ask which pastries are egg-free for Sudarshan.' },
      { id: 'fri-3', time: 'NY DOSAS CLOSES @ 3 PM SHARP — DON\u2019T LINGER!', title: 'NY DOSAS CLOSES @ 3 PM', type: 'warning', description: 'Expect a line; on a holiday weekend you should be served in time — just leave a buffer.' },
      { id: 'fri-4', time: '02:00 PM — WASHINGTON SQ PARK', location: 'WASHINGTON SQ PARK', title: 'NY DOSAS (Dosa Man)', type: 'food', tags: ['100% VEGAN', 'CASH ONLY'], ll: '40.7305,-73.9989', description: 'Chill in the park first. Grab a Pondicherry / masala dosa before 3 PM.' },
      { id: 'fri-5', time: '03:30 PM — 401 BLEECKER ST', location: 'WEST VILLAGE', title: 'MAGNOLIA BAKERY', type: 'dessert', ll: '40.7359,-74.0049', description: 'Banana pudding is egg-free — Sudarshan\u2019s win. ~13 min walk from the park.' },
      { id: 'fri-6', time: '05:45 PM', title: 'WALK / 6 TRAIN → CURRY HILL', type: 'walk', description: '~36 min walk from Magnolia, or take the 6 train up.' },
      { id: 'fri-7', time: '06:30 PM — 81 LEXINGTON AVE', location: 'CURRY HILL', title: 'SARAVANAA BHAVAN', type: 'dinner', tags: ['PURE VEG', 'SOUTH INDIAN'], ll: '40.7414,-73.9831', description: 'Sit-down dinner, done by 8. Ghee-roast dosa, mini-tiffin, filter coffee.' },
      { id: 'fri-8', time: '08:15 PM — 17 W 32ND ST', location: 'KOREATOWN', title: 'GRACE STREET', type: 'dessert', tags: ['KOREAN DESSERTS', 'TILL 12 AM'], ll: '40.7478,-73.9865', description: 'Shareable bingsu. Sudarshan: stick to shaved-ice (cheesecake/toast have egg).' },
      { id: 'fri-9', time: '09:56 PM', title: 'TRAIN HOME', type: 'train', priceTag: 'OFF-PEAK', description: 'Walk ~15 min to GCT; home by ~12.' },
    ],
  },
  {
    dayName: 'SATURDAY', dateLabel: 'JULY 04', subtitle: 'CHINATOWN / LITTLE ITALY / TIMES SQUARE',
    stops: [
      { id: 'sat-1', time: '07:58 AM', title: 'TRAIN FROM POUGHKEEPSIE', type: 'train', priceTag: 'GC BY ~10', description: '7:58 AM → GC by ~10 AM.' },
      { id: 'sat-2', time: '10:15 AM', title: 'SUBWAY → CHINATOWN', type: 'walk', description: '6 (or 4/5) down to Canal St (~20 min).' },
      { id: 'sat-3', time: '10:45 AM — CANAL ST', location: 'CHINATOWN', title: 'EXPLORE CHINATOWN — EAT FREELY', type: 'food', tags: ['GRAZE TILL 7 PM'], ll: '40.7158,-73.9970', description: 'No fixed stops: shrimp/chicken dim sum for Keer & Srav; veg dim sum + scallion pancakes for Suda.' },
      { id: 'sat-4', time: '12:00 PM — 197 GRAND ST', location: 'LITTLE ITALY', title: "L'INDUSTRIE PIZZERIA", type: 'food', tags: ['BURRATA SLICE', 'OPENS 11 SAT'], ll: '40.7191,-73.9970', description: '~6 min walk from Chinatown. Burrata slice is the one; Keer skip mushroom + pork toppings.' },
      { id: 'sat-5', time: '09:25 PM — SEAPORT', title: 'FIREWORKS (OPTIONAL)', type: 'warning', description: 'The July 4 show overlaps your 10 PM Din Tai Fung — only if you skip DTF.' },
      { id: 'sat-6', time: '10:00 PM — 1633 BROADWAY', location: 'TIMES SQUARE', title: 'DIN TAI FUNG', type: 'dinner', tags: ['10 PM RESV', 'CHICKEN & VEG DUMPLINGS'], ll: '40.7620,-73.9840', description: 'Pork xiao long bao won\u2019t work for anyone — chicken & veg dumplings.' },
      { id: 'sat-7', time: '11:45 PM', title: 'WALK TO GRAND CENTRAL', type: 'walk', description: '~22 min to GCT.' },
      { id: 'sat-8', time: '12:48 AM', title: 'LAST TRAIN HOME', type: 'train', priceTag: 'THE LAST ONE', description: 'Confirm in TrainTime + Poughkeepsie pickup.' },
    ],
  },
  {
    dayName: 'SUNDAY', dateLabel: 'JULY 05', subtitle: 'ONE LAST MEAL / BUS HOME',
    stops: [
      { id: 'sun-1', time: '07:58 AM', title: 'TRAIN FROM POUGHKEEPSIE', type: 'train', priceTag: 'GC BY ~10', description: '7:58 AM → GC by ~10 AM.' },
      { id: 'sun-2', time: '11:30 AM — 62 W 56TH ST', location: 'MIDTOWN', title: 'K-BAP & WINGS', type: 'food', tags: ['HALAL', 'KOREAN FRIED CHICKEN'], ll: '40.7634,-73.9772', description: 'Opens 11:30 (your reservation). Wings for Keer/Srav; veg bibimbap (no egg) for Suda.' },
      { id: 'sun-3', time: '02:00 PM', title: 'WALK / SUBWAY → PABT', type: 'walk', description: '~15–20 min to Port Authority (42nd & 8th).' },
      { id: 'sun-4', time: '02:30 PM', location: '42ND ST & 8TH AVE', title: 'BE AT PORT AUTHORITY', type: 'train', description: 'Bags ready for the bus.' },
      { id: 'sun-5', time: '03:00 PM', title: 'BUS → BALTIMORE', type: 'train', priceTag: 'HOME', description: 'Peter Pan back to Baltimore.' },
    ],
  },
];

// Stops that count toward "crawl progress" (the actual meals)
export const MEAL_TYPES = ['bakery', 'food', 'dinner', 'dessert'];
