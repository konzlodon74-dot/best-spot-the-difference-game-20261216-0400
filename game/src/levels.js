// Level definitions: palette, clock budget and the nine designed differences.
// Each difference names a scene slot; scene.js draws that slot one way for the
// original panel and the other way for the twin, so every difference is real.
export const SLOTS = [
  { id: 'lamp', x: 118, y: 118, r: 46 },
  { id: 'butterfly', x: 404, y: 162, r: 44 },
  { id: 'clock', x: 300, y: 104, r: 48 },
  { id: 'hangplant', x: 492, y: 238, r: 46 },
  { id: 'books', x: 520, y: 352, r: 48 },
  { id: 'fountain', x: 300, y: 352, r: 52 },
  { id: 'potflower', x: 92, y: 404, r: 52 },
  { id: 'cat', x: 428, y: 452, r: 52 },
  { id: 'can', x: 190, y: 466, r: 46 },
];

const labels = {
  1: ['Lamp glows teal, not amber', 'The butterfly has flown away', 'The clock tells a different hour', 'A trailing vine is missing', 'One book changed its spine', 'The fountain jet runs lower', 'The blooms turned violet', 'The cat turned grey', 'The watering can is mint now'],
  2: ['Lamp glows rose, not gold', 'The moth changed its wings', 'The clock hands moved on', 'The hanging pot lost its star', 'A jar on the shelf vanished', 'The fountain lost its droplets', 'Orchids bloomed white instead', 'The cat wears a blue bow', 'The can turned plum'],
  3: ['Lamp glows moon-blue', 'The firefly jar went dark', 'Midnight struck on the twin', 'The vine grew a moon flower', 'One book spine went silver', 'The fountain sparkles less', 'Night blooms opened pink', 'The cat is black as shadow', 'The can turned deep teal'],
};

export const LEVELS = [
  {
    n: 1, name: 'Dawn Glasshouse', time: 180,
    sky: ['#ffe9b0', '#ffb36b', '#7fb069'], wall: '#3f6b4f', floor: '#6b4a2f',
    leaf: '#2e7d4f', leaf2: '#57a773', bloom: '#e63946', bloomTwin: '#7b2cbf',
    lamp: '#ffb703', lampTwin: '#2ec4b6', cat: '#e8873a', catTwin: '#8d99ae',
    can: '#b5651d', canTwin: '#7fd1ae', accent: '#f7c948',
  },
  {
    n: 2, name: 'Orchid Gallery', time: 150,
    sky: ['#ffd6e8', '#f49ac1', '#8e6bbf'], wall: '#5b4370', floor: '#4a3358',
    leaf: '#3a7d5c', leaf2: '#6abf8a', bloom: '#ef476f', bloomTwin: '#ffffff',
    lamp: '#ffd166', lampTwin: '#ef476f', cat: '#f2c14e', catTwin: '#f2c14e',
    can: '#c97b4a', canTwin: '#7b2cbf', accent: '#ff8fab',
  },
  {
    n: 3, name: 'Moonlit Palm Court', time: 120,
    sky: ['#0b1e3a', '#1d3557', '#2a6f77'], wall: '#17352e', floor: '#24382f',
    leaf: '#1f6f50', leaf2: '#2a9d8f', bloom: '#e9c46a', bloomTwin: '#ff8fab',
    lamp: '#ffe9b0', lampTwin: '#6ee7ff', cat: '#e8873a', catTwin: '#22223b',
    can: '#b5651d', canTwin: '#14666b', accent: '#a8dadc',
  },
].map((lv) => ({
  ...lv,
  diffs: SLOTS.map((s, i) => ({ ...s, label: labels[lv.n][i] })),
}));
