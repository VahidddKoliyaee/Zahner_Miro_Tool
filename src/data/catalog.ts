import type { ZahnerItem } from '../types';

// ─── Hand-curated base catalog ────────────────────────────────────────────────
// These are always present regardless of scraping. Rich, accurate, manually verified.
const CURATED: ZahnerItem[] = [

  // ── Materials ───────────────────────────────────────────────────────────────
  {
    id: 'mat-aluminum',
    type: 'material',
    name: 'Aluminum',
    tagline: 'Lightweight workhorse of architectural metal',
    description: 'Zahner\'s most versatile material. Available in mill finish, anodized (clear, color, black), painted (PVDF/powder), and specialty finishes. Highly formable — ideal for complex geometry, curved facades, and large-area cladding. Excellent strength-to-weight ratio makes it the go-to for high-rise and long-span applications.',
    url: 'https://www.azahner.com/materials/aluminum',
    keywords: ['aluminum', 'aluminium', 'lightweight', 'anodized', 'painted', 'pvdf', 'powder coat', 'corrosion', 'facade', 'cladding', 'curved', 'formable', 'high rise', 'large area', 'mill finish'],
    tags: ['lightweight', 'formable', 'corrosion-resistant', 'anodizable', 'cost-effective'],
  },
  {
    id: 'mat-copper',
    type: 'material',
    name: 'Copper',
    tagline: 'A living material that evolves with time',
    description: 'Fresh copper glows salmon-orange, then deepens to brown, then weathers to iconic verdigris green. Zahner can supply pre-patinated copper to skip the wait. Used in roofing, facades, gutters, and decorative elements. Naturally antimicrobial.',
    url: 'https://www.azahner.com/materials/copper',
    keywords: ['copper', 'patina', 'verdigris', 'green', 'orange', 'natural', 'roofing', 'weathering', 'living finish', 'pre-patinated', 'antimicrobial', 'warm', 'brown', 'salmon'],
    tags: ['natural patina', 'antimicrobial', 'traditional', 'self-finishing', 'roofing'],
  },
  {
    id: 'mat-stainless',
    type: 'material',
    name: 'Stainless Steel',
    tagline: 'Timeless durability, infinite finish options',
    description: 'Available in 304 and 316 alloys (316 for coastal/marine). Finish options span mirror-polished, #4 brushed, 2B mill, and bead blast. Mirror-polished stainless is iconic in large sculptural and reflective facade applications. 316 alloy resists salt-air corrosion for coastal buildings.',
    url: 'https://www.azahner.com/materials/stainless-steel',
    keywords: ['stainless steel', 'mirror', 'polished', 'brushed', 'reflective', 'coastal', 'marine', 'salt', 'durable', 'high traffic', '304', '316', 'bead blast', 'sculpture', 'hygienic', 'transit', 'underground'],
    tags: ['corrosion-resistant', 'mirror finish', 'coastal-grade', 'hygienic', 'premium'],
  },
  {
    id: 'mat-zinc',
    type: 'material',
    name: 'Zinc',
    tagline: 'Self-healing, self-protecting, uniquely European',
    description: 'A naturally weathering metal that forms a zinc-carbonate patina, sealing itself against corrosion — small scratches literally heal. Starts as bright zinc-silver and ages to soft blue-grey. Very popular in European residential and institutional architecture. Compatible with pre-weathered anthracite and blue-grey factory finishes.',
    url: 'https://www.azahner.com/materials/zinc',
    keywords: ['zinc', 'self-healing', 'patina', 'weathering', 'european', 'roofing', 'grey', 'blue-grey', 'anthracite', 'low maintenance', 'residential', 'standing seam', 'flat-lock'],
    tags: ['self-healing', 'low maintenance', 'natural weathering', 'European style', 'roofing'],
  },
  {
    id: 'mat-brass',
    type: 'material',
    name: 'Brass',
    tagline: 'Warmth, prestige, and a golden glow',
    description: 'Copper-zinc alloy with a distinctive warm gold appearance. Ages from bright gold to rich brown to near-black over time. Preferred for high-prestige facades, hotel lobbies, retail, and interior wall cladding where warmth and luxury are required. Can be lacquered to retain original gold color.',
    url: 'https://www.azahner.com/materials/brass',
    keywords: ['brass', 'gold', 'golden', 'warm', 'alloy', 'patina', 'interior', 'decorative', 'prestige', 'luxury', 'hotel', 'lobby', 'retail', 'lacquered', 'yellow'],
    tags: ['warm appearance', 'luxury', 'prestige', 'patina', 'interior-grade'],
  },
  {
    id: 'mat-bronze',
    type: 'material',
    name: 'Bronze',
    tagline: 'Monumental depth, millennia of precedent',
    description: 'Copper-tin alloy with deep, complex tones that weather to a rich multi-layered patina. The material of monuments, museums, cultural institutions, and prestige architecture. Heavier and more expensive than brass but carries unmatched gravitas. Available in architectural sheet, plate, and cast forms.',
    url: 'https://www.azahner.com/materials/bronze',
    keywords: ['bronze', 'patina', 'monumental', 'institutional', 'museum', 'cultural', 'rich', 'dark', 'prestige', 'aged', 'traditional', 'cast', 'heavy'],
    tags: ['monumental', 'rich patina', 'institutional', 'high-prestige', 'traditional'],
  },
  {
    id: 'mat-titanium',
    type: 'material',
    name: 'Titanium',
    tagline: "Nature's rarest palette — colors without pigment",
    description: 'Extremely lightweight, immensely strong, and uniquely capable of producing iridescent interference colors through anodization — blues, golds, purples, greens — without any dye or coating. Famous from Gehry\'s Guggenheim Bilbao. Exceptional corrosion resistance in even the harshest environments.',
    url: 'https://www.azahner.com/materials/titanium',
    keywords: ['titanium', 'color', 'iridescent', 'interference', 'anodized', 'lightweight', 'strong', 'gehry', 'guggenheim', 'bilbao', 'rainbow', 'blue', 'gold', 'purple', 'shimmer', 'iconic'],
    tags: ['interference color', 'iconic', 'ultra-lightweight', 'extreme corrosion resistance'],
  },
  {
    id: 'mat-corten',
    type: 'material',
    name: 'Weathering Steel (COR-TEN®)',
    tagline: 'Controlled rust as a finishing material',
    description: 'A steel alloy that intentionally oxidizes on the surface, forming a stable adherent rust patina that protects the underlying metal — no paint or coating needed. Creates a dramatic warm earthy-orange aesthetic that connects architecture to landscape. Used in sculpture, facades, signage, and landscape architecture.',
    url: 'https://www.azahner.com/materials/weathering-steel',
    keywords: ['corten', 'cor-ten', 'weathering steel', 'rust', 'oxidized', 'earthy', 'brown', 'orange', 'landscape', 'dramatic', 'raw', 'rusted', 'industrial', 'sculpture', 'no paint'],
    tags: ['self-protecting rust', 'no coating needed', 'dramatic', 'landscape-compatible', 'industrial'],
  },

  // ── Systems ──────────────────────────────────────────────────────────────────
  {
    id: 'sys-zepps',
    type: 'system',
    name: 'ZEPPS™ — Zahner Engineered Profiled Panel System',
    tagline: 'The solution for double curvature and complex geometry',
    description: "Zahner's proprietary system for fabricating complex, double-curved, compound-curved, and freeform metal panel facades without expensive custom dies or molds. The system uses engineering to rationalize non-developable surfaces into manufacturable panels using stretching, brake-forming, and spin-forming. The standard solution for parametric or blob architectures.",
    url: 'https://www.azahner.com/systems/zepps',
    keywords: ['zepps', 'double curvature', 'double curved', 'compound curve', 'gaussian curvature', 'curved', 'complex geometry', 'freeform', 'blob', 'parametric', 'non-developable', 'rationalization', 'stretch forming', 'sculptural', 'organic form', 'warped', 'synclastic', 'anticlastic'],
    tags: ['double curvature', 'complex geometry', 'parametric', 'sculptural', 'Zahner-exclusive'],
  },
  {
    id: 'sys-imagewall',
    type: 'system',
    name: 'ImageWall®',
    tagline: 'Photographic-quality imagery printed on architectural metal',
    description: "A Zahner system for reproducing high-resolution photographs, custom graphics, gradients, or artwork directly onto architectural-scale metal panels. Used for branded facades, public art installations, large-scale murals, and identity-driven architecture. The image is embedded into the metal surface — not a film or laminate — making it UV-stable and fully weatherable.",
    url: 'https://www.azahner.com/systems/imagewall',
    keywords: ['imagewall', 'image', 'graphic', 'photo', 'print', 'mural', 'branding', 'art', 'custom pattern', 'facade', 'photography', 'uv', 'outdoor', 'identity', 'logo', 'color print'],
    tags: ['photographic quality', 'branded architecture', 'public art', 'UV-stable'],
  },
  {
    id: 'sys-perforated',
    type: 'system',
    name: 'Perforated Metal Systems',
    tagline: 'Pattern, light, and shadow as architectural tools',
    description: 'Engineered perforated metal panels for sunshading, privacy screens, acoustic control, ventilation, and decorative patterning. Perforation patterns can be standard (round, square, slot) or fully custom — including photographic gradient halftones, logos, and parametric density maps. Compatible with all Zahner metals.',
    url: 'https://www.azahner.com/systems/perforated',
    keywords: ['perforated', 'perforation', 'screen', 'sunshade', 'shading', 'solar', 'pattern', 'privacy', 'ventilation', 'gradient', 'parametric', 'acoustic', 'density', 'shadow', 'light', 'transparency'],
    tags: ['solar shading', 'privacy', 'ventilation', 'custom pattern', 'parametric-capable'],
  },
  {
    id: 'sys-louvers',
    type: 'system',
    name: 'Zahner Louvered Systems',
    tagline: 'Precision sun control with architectural character',
    description: 'Engineered metal louver systems for passive solar control, natural ventilation, and privacy screening. Available in horizontal, vertical, and angled blade configurations with custom extruded profiles. Can be fixed or operable. Commonly used as brise-soleil on south/west facades, parking structures, and institutional buildings.',
    url: 'https://www.azahner.com/systems/louvers',
    keywords: ['louver', 'louvre', 'shading', 'solar control', 'ventilation', 'privacy', 'horizontal', 'vertical', 'brise-soleil', 'blade', 'sun', 'operable', 'parking', 'passive'],
    tags: ['passive solar', 'privacy', 'natural ventilation', 'brise-soleil', 'operable-capable'],
  },
  {
    id: 'sys-mesh',
    type: 'system',
    name: 'Architectural Wire Mesh & Expanded Metal',
    tagline: 'Transparency, texture, and movement in metal',
    description: 'Woven stainless, carbon steel, or specialty wire mesh panels for facades, ceilings, railings, and infill. Also expanded metal in aluminum, steel, and stainless. Provides semi-transparency, movement in wind, texture at close range, and solidity from a distance. Used in parking garages, airports, retail, and cultural facades.',
    url: 'https://www.azahner.com/systems/mesh',
    keywords: ['mesh', 'wire mesh', 'expanded metal', 'transparent', 'woven', 'railing', 'ceiling', 'infill', 'texture', 'parking', 'airport', 'semi-transparent', 'movement', 'dynamic'],
    tags: ['semi-transparent', 'dynamic', 'textured', 'railings', 'large-span capable'],
  },

  // ── Surfaces / Finishes ──────────────────────────────────────────────────────
  {
    id: 'srf-angel-hair',
    type: 'surface',
    name: 'Angel Hair Finish',
    tagline: 'Light refracts differently from every angle',
    description: "A proprietary Zahner surface treatment that produces thousands of fine, directional, hair-like lines on the metal surface. The result catches and scatters light in a way that changes dramatically with viewing angle and light conditions — appearing bright silver in direct sun and near-matte in shade.",
    url: 'https://www.azahner.com/surfaces/angel-hair',
    keywords: ['angel hair', 'texture', 'finish', 'surface', 'directional', 'light play', 'decorative', 'unique', 'fine lines', 'linear', 'shimmer', 'diffuse'],
    tags: ['proprietary finish', 'light-play', 'directional texture', 'distinctive'],
  },
  {
    id: 'srf-repousse',
    type: 'surface',
    name: 'Repoussé & Chasing',
    tagline: 'Sculptural relief at architectural scale',
    description: "A traditional metalworking technique modernized by Zahner's CNC-aided process. Metal sheets are pressed, hammered, and tooled from both sides to produce three-dimensional raised or recessed relief patterns. Used for decorative panels, artistic facades, custom ornament, and sculptural cladding.",
    url: 'https://www.azahner.com/surfaces/repousse',
    keywords: ['repousse', 'chasing', 'relief', 'sculptural', '3d', 'embossed', 'raised', 'ornament', 'decorative', 'traditional', 'craft', 'artistic', 'texture depth'],
    tags: ['sculptural relief', 'decorative', 'three-dimensional', 'artistic'],
  },
  {
    id: 'srf-patina',
    type: 'surface',
    name: 'Specialty Patinas & Chemical Finishes',
    tagline: 'Control the passage of time on your timeline',
    description: 'Zahner offers chemically accelerated and hand-applied patina finishes for copper, brass, bronze, and steel. Instead of waiting decades for natural weathering, achieve the appearance of aged verdigris, brown-black, or custom aged tones on day one. Finishes are sealed for stability.',
    url: 'https://www.azahner.com/surfaces/patinas',
    keywords: ['patina', 'chemical', 'aged', 'artificial', 'accelerated', 'verdigris', 'brown', 'black', 'green', 'pre-weathered', 'controlled', 'sealed', 'copper', 'brass', 'bronze'],
    tags: ['pre-patinated', 'custom aging', 'chemical finish', 'sealed'],
  },
];

// ─── Scraped catalog (auto-generated by scraper.py + convert.py) ──────────────
// If you've run the scraper, import and merge here.
// Otherwise this stays empty and the curated items are used alone.
let SCRAPED: ZahnerItem[] = [];
try {
  // This import will only exist after you run: python scraper.py && python convert.py
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const scraped = require('./catalog_scraped.json');
  SCRAPED = scraped as ZahnerItem[];
} catch {
  // No scraped data yet — using curated only. Run scraper.py to expand.
}

// ─── Merge: curated first, then scraped items that aren't already covered ──────
const curatedUrls = new Set(CURATED.map(i => i.url));
const curatedNames = new Set(CURATED.map(i => i.name.toLowerCase()));

const newScraped = SCRAPED.filter(
  s => !curatedUrls.has(s.url) && !curatedNames.has(s.name.toLowerCase())
);

export const CATALOG: ZahnerItem[] = [...CURATED, ...newScraped];

export function getItemById(id: string): ZahnerItem | undefined {
  return CATALOG.find(item => item.id === id);
}
