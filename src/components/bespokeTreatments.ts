// Per-project art direction for bespoke case studies. Palettes are sampled from each
// project's own imagery; statements and stats only restate facts already in its copy.
export type Layout = 'split' | 'full' | 'poster' | 'frame';

export interface Treatment {
  kicker: string;
  title?: string;
  statement?: string;
  stats?: [string, string][];
  layout: Layout;
  fonts?: string;
  type: { display: string; body: string; displayWeight: string; displayCase: string; displayTrack: string; displayStyle?: string };
  palette: { bg: string; ink: string; muted: string; accent: string; panel: string; panelInk: string; rule: string };
}

const G = (q: string) => `https://fonts.googleapis.com/css2?${q}&display=swap`;

export const treatments: Record<string, Treatment> = {
  'coffee-by-altitude': {
    kicker: 'Brand identity · Niagara Falls',
    statement: 'Coffee grouped by the altitude it was grown at.',
    layout: 'split',
    fonts: G('family=Cormorant+SC:wght@500;700&family=Karla:wght@400;500;600'),
    type: { display: "'Cormorant SC', Georgia, serif", body: "'Karla', system-ui, sans-serif", displayWeight: '500', displayCase: 'none', displayTrack: '0.02em' },
    palette: { bg: '#f3ede3', ink: '#2e221d', muted: '#6b5647', accent: '#a68e6c', panel: '#3c2c26', panelInk: '#f3ede3', rule: 'rgba(46,34,29,.16)' },
  },
  'garden-city-essentials': {
    kicker: 'Rebrand · Natural care',
    statement: 'A monogram drawn as one continuous line.',
    layout: 'full',
    fonts: G('family=Jost:wght@300;400;500'),
    type: { display: "'Jost', system-ui, sans-serif", body: "'Jost', system-ui, sans-serif", displayWeight: '300', displayCase: 'none', displayTrack: '-0.02em' },
    palette: { bg: '#eef0ea', ink: '#2c322a', muted: '#5e645b', accent: '#7c8a6e', panel: '#393f37', panelInk: '#eef0ea', rule: 'rgba(44,50,42,.15)' },
  },
  'liebling-wines': {
    kicker: 'Brand & packaging · Niagara-on-the-Lake',
    statement: 'A cornflower mark for a winery with German roots.',
    layout: 'poster',
    fonts: G('family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=Inter:wght@400;500'),
    type: { display: "'Playfair Display', Georgia, serif", body: "'Inter', system-ui, sans-serif", displayWeight: '500', displayCase: 'none', displayTrack: '-0.01em', displayStyle: 'italic' },
    palette: { bg: '#f4f6fa', ink: '#1f2433', muted: '#4e5460', accent: '#4f78b0', panel: '#24283a', panelInk: '#eef2f9', rule: 'rgba(31,36,51,.14)' },
  },
  'merchant-ale-house': {
    kicker: 'Brand refresh · St. Catharines',
    title: 'The Merchant Ale House',
    statement: 'A downtown brewpub, more than 20 years old.',
    stats: [['20+', 'years in downtown St. Catharines']],
    layout: 'poster',
    fonts: G('family=Oswald:wght@500;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600'),
    type: { display: "'Oswald', Impact, sans-serif", body: "'Source Serif 4', Georgia, serif", displayWeight: '600', displayCase: 'uppercase', displayTrack: '0.01em' },
    palette: { bg: '#e8e3d6', ink: '#25231f', muted: '#5c584f', accent: '#8a5a2b', panel: '#25231f', panelInk: '#e8e3d6', rule: 'rgba(37,35,31,.2)' },
  },
  'super-burgers': {
    kicker: 'Brand identity · St. Catharines',
    title: 'Super Burgers & Fries',
    statement: 'Custom type with a burger built into the letters.',
    layout: 'poster',
    fonts: G('family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Inter:wght@400;500'),
    type: { display: "'Bricolage Grotesque', system-ui, sans-serif", body: "'Inter', system-ui, sans-serif", displayWeight: '800', displayCase: 'none', displayTrack: '-0.035em' },
    palette: { bg: '#fbf3d9', ink: '#241f18', muted: '#5b5244', accent: '#d8382a', panel: '#e8b420', panelInk: '#241f18', rule: 'rgba(36,31,24,.18)' },
  },
  'couple-ish': {
    kicker: 'Unit stills & marketing · Web series',
    statement: 'Stills from all 44 episodes, plus the posters.',
    stats: [['44', 'episodes photographed'], ['~800', 'crowdfunding backers'], ['$45K+', 'raised for season two']],
    layout: 'split',
    fonts: G('family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500'),
    type: { display: "'DM Serif Display', Georgia, serif", body: "'DM Sans', system-ui, sans-serif", displayWeight: '400', displayCase: 'none', displayTrack: '-0.01em' },
    palette: { bg: '#fbf4f6', ink: '#2c1f23', muted: '#6b4c55', accent: '#e8365d', panel: '#3d2d30', panelInk: '#fbf4f6', rule: 'rgba(44,31,35,.14)' },
  },
  'binmetrics': {
    kicker: 'Brand, UX/UI & 3D',
    statement: 'Fill levels, alerts and routes for waste haulers.',
    stats: [['30–50%', 'lower collection costs, as claimed by Binmetrics']],
    layout: 'split',
    fonts: G('family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500'),
    type: { display: "'Space Grotesk', system-ui, sans-serif", body: "'Inter', system-ui, sans-serif", displayWeight: '700', displayCase: 'none', displayTrack: '-0.035em' },
    palette: { bg: '#f2f4f6', ink: '#0f1a2a', muted: '#4b5767', accent: '#16a37a', panel: '#0f1a2a', panelInk: '#eef3f7', rule: 'rgba(15,26,42,.13)' },
  },
  'lift-superstore-calculator': {
    kicker: 'UX, motion & front end',
    title: 'Will a lift fit in my garage?',
    statement: 'An animation that shows what to measure.',
    layout: 'split',
    fonts: G('family=Archivo:wght@500;700;800&family=Inter:wght@400;500'),
    type: { display: "'Archivo', system-ui, sans-serif", body: "'Inter', system-ui, sans-serif", displayWeight: '800', displayCase: 'none', displayTrack: '-0.03em' },
    palette: { bg: '#f4f3f1', ink: '#141313', muted: '#5b5555', accent: '#c02929', panel: '#141313', panelInk: '#f4f3f1', rule: 'rgba(20,19,19,.14)' },
  },
  '3m-vhb-tapes': {
    kicker: 'Motion & 3D · Cinema 4D, Redshift',
    title: '3M VHB Tapes',
    statement: 'Renders of a bond you normally can’t see.',
    layout: 'full',
    fonts: G('family=Inter+Tight:wght@500;700;800&family=Inter:wght@400;500'),
    type: { display: "'Inter Tight', system-ui, sans-serif", body: "'Inter', system-ui, sans-serif", displayWeight: '800', displayCase: 'none', displayTrack: '-0.04em' },
    palette: { bg: '#f1f1ee', ink: '#151515', muted: '#5a5a58', accent: '#e8140f', panel: '#151515', panelInk: '#f1f1ee', rule: 'rgba(21,21,21,.13)' },
  },
  'branton': {
    kicker: 'Procedural brand visuals · Houdini',
    statement: 'Procedural visuals built in Houdini.',
    layout: 'full',
    fonts: G('family=Unbounded:wght@500;700&family=Inter:wght@400;500'),
    type: { display: "'Unbounded', system-ui, sans-serif", body: "'Inter', system-ui, sans-serif", displayWeight: '700', displayCase: 'none', displayTrack: '-0.03em' },
    palette: { bg: '#0f1114', ink: '#eceef1', muted: '#9aa1ab', accent: '#5fd0ff', panel: '#1a1d22', panelInk: '#eceef1', rule: 'rgba(236,238,241,.14)' },
  },
  'aquatic-resonance': {
    kicker: 'Animation · with Arnie Guha',
    statement: 'A painting that moves like plants under water.',
    layout: 'full',
    fonts: G('family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300&family=Inter:wght@400;500'),
    type: { display: "'Fraunces', Georgia, serif", body: "'Inter', system-ui, sans-serif", displayWeight: '300', displayCase: 'none', displayTrack: '-0.02em', displayStyle: 'italic' },
    palette: { bg: '#0b1a22', ink: '#e6f1f2', muted: '#93adb3', accent: '#62c5c0', panel: '#10242f', panelInk: '#e6f1f2', rule: 'rgba(230,241,242,.14)' },
  },
  'voices-unheard': {
    kicker: 'AI-assisted film · Inter/Access',
    statement: 'A new church for Indigenous, Queer and POC folks.',
    layout: 'full',
    fonts: G('family=Cinzel:wght@500;700&family=Inter:wght@400;500'),
    type: { display: "'Cinzel', Georgia, serif", body: "'Inter', system-ui, sans-serif", displayWeight: '600', displayCase: 'none', displayTrack: '0.02em' },
    palette: { bg: '#170f13', ink: '#f1e6e3', muted: '#b5a4a0', accent: '#e0636e', panel: '#2a1820', panelInk: '#f1e6e3', rule: 'rgba(241,230,227,.14)' },
  },
};
