import { CATALOG } from '../data/catalog';
import type { SearchMatch, SearchResponse } from '../types';

// ─── Synonyms & concept expansion ────────────────────────────────────────────
// Maps query words → related catalog terms so natural language works well
const SYNONYMS: Record<string, string[]> = {
  // Geometry
  'curved': ['curved', 'curvature', 'double curvature', 'zepps', 'complex geometry'],
  'curve': ['curved', 'curvature', 'double curvature', 'zepps'],
  'double curved': ['double curvature', 'zepps', 'compound curve', 'gaussian curvature'],
  'blob': ['double curvature', 'complex geometry', 'zepps', 'parametric', 'freeform'],
  'organic': ['curved', 'complex geometry', 'sculptural', 'freeform'],
  'parametric': ['parametric', 'zepps', 'complex geometry', 'algorithmic'],
  'complex': ['complex geometry', 'zepps', 'parametric'],
  'freeform': ['freeform', 'zepps', 'double curvature', 'complex geometry'],
  'sculptural': ['sculptural', 'zepps', 'repousse', 'complex geometry'],
  'synclastic': ['double curvature', 'zepps', 'gaussian curvature'],
  'anticlastic': ['double curvature', 'zepps', 'gaussian curvature'],
  'undulating': ['curved', 'double curvature', 'zepps', 'organic'],
  'warped': ['double curvature', 'zepps', 'complex geometry'],
  'twisted': ['curved', 'zepps', 'complex geometry'],

  // Materials
  'aluminum': ['aluminum', 'aluminium', 'anodized', 'lightweight'],
  'aluminium': ['aluminum', 'aluminium', 'anodized', 'lightweight'],
  'copper': ['copper', 'patina', 'verdigris', 'antimicrobial'],
  'brass': ['brass', 'golden', 'gold', 'warm', 'alloy'],
  'bronze': ['bronze', 'patina', 'monumental', 'institutional'],
  'zinc': ['zinc', 'self-healing', 'blue-grey', 'anthracite'],
  'stainless': ['stainless steel', 'mirror', 'polished', 'corrosion'],
  'steel': ['stainless steel', 'corten', 'cor-ten', 'weathering steel'],
  'titanium': ['titanium', 'iridescent', 'interference', 'color', 'guggenheim'],
  'corten': ['corten', 'cor-ten', 'weathering steel', 'rust', 'oxidized'],
  'iron': ['corten', 'weathering steel', 'rust', 'industrial'],

  // Looks / aesthetics
  'rust': ['corten', 'cor-ten', 'weathering steel', 'rust', 'oxidized'],
  'rusted': ['corten', 'cor-ten', 'weathering steel', 'oxidized'],
  'rusty': ['corten', 'cor-ten', 'weathering steel', 'oxidized'],
  'oxidized': ['corten', 'weathering steel', 'rust', 'patina'],
  'industrial': ['corten', 'weathering steel', 'industrial', 'raw'],
  'earthy': ['corten', 'copper', 'bronze', 'earthy', 'natural'],
  'gold': ['brass', 'golden', 'titanium', 'warm'],
  'golden': ['brass', 'golden', 'warm'],
  'warm': ['brass', 'copper', 'warm', 'bronze', 'corten'],
  'cool': ['stainless steel', 'zinc', 'aluminum', 'blue-grey'],
  'dark': ['bronze', 'corten', 'dark', 'black', 'aged'],
  'black': ['bronze', 'patina', 'anodized', 'black'],
  'grey': ['zinc', 'aluminum', 'stainless steel', 'grey', 'anthracite'],
  'gray': ['zinc', 'aluminum', 'stainless steel', 'grey', 'anthracite'],
  'silver': ['stainless steel', 'aluminum', 'zinc', 'polished'],
  'green': ['copper', 'verdigris', 'patina', 'green'],
  'blue': ['titanium', 'zinc', 'blue-grey', 'interference'],
  'iridescent': ['titanium', 'iridescent', 'interference', 'color'],
  'rainbow': ['titanium', 'iridescent', 'rainbow', 'interference'],
  'colorful': ['titanium', 'imagewall', 'color', 'anodized'],
  'colour': ['titanium', 'imagewall', 'anodized', 'color'],
  'color': ['titanium', 'imagewall', 'anodized', 'interference'],
  'shiny': ['stainless steel', 'polished', 'mirror', 'reflective'],
  'matte': ['zinc', 'corten', 'anodized', 'bead blast'],
  'reflective': ['stainless steel', 'mirror', 'polished', 'reflective'],
  'mirror': ['stainless steel', 'mirror', 'polished'],

  // Patina / weathering
  'patina': ['copper', 'brass', 'bronze', 'patina', 'verdigris', 'chemical'],
  'verdigris': ['copper', 'patina', 'verdigris', 'green'],
  'weathered': ['corten', 'copper', 'zinc', 'weathering', 'patina'],
  'aged': ['corten', 'patina', 'aged', 'chemical', 'bronze'],
  'living finish': ['copper', 'patina', 'weathering', 'living finish'],
  'pre-patinated': ['copper', 'brass', 'bronze', 'pre-patinated', 'chemical'],
  'natural': ['copper', 'zinc', 'corten', 'natural', 'weathering'],

  // Applications
  'facade': ['facade', 'cladding', 'panel', 'exterior'],
  'cladding': ['cladding', 'facade', 'panel'],
  'roofing': ['copper', 'zinc', 'roofing', 'roof'],
  'roof': ['copper', 'zinc', 'roofing', 'aluminum'],
  'interior': ['brass', 'bronze', 'interior', 'decorative'],
  'lobby': ['brass', 'bronze', 'lobby', 'hotel', 'interior'],
  'hotel': ['brass', 'bronze', 'hotel', 'luxury', 'prestige'],
  'luxury': ['brass', 'bronze', 'luxury', 'prestige', 'gold'],
  'prestige': ['brass', 'bronze', 'prestige', 'monumental'],
  'museum': ['bronze', 'museum', 'institutional', 'monumental'],
  'cultural': ['bronze', 'copper', 'cultural', 'institutional'],
  'institutional': ['bronze', 'stainless steel', 'institutional', 'durable'],
  'commercial': ['aluminum', 'stainless steel', 'commercial', 'facade'],
  'residential': ['zinc', 'copper', 'aluminum', 'residential'],
  'landscape': ['corten', 'weathering steel', 'landscape', 'outdoor'],
  'outdoor': ['corten', 'stainless steel', 'aluminum', 'outdoor', 'exterior'],
  'underground': ['stainless steel', 'underground', 'transit', 'hygienic'],
  'transit': ['stainless steel', 'underground', 'transit'],
  'airport': ['stainless steel', 'mesh', 'aluminum', 'airport'],
  'parking': ['mesh', 'louver', 'perforated', 'parking'],

  // Performance
  'coastal': ['stainless steel', 'coastal', 'marine', '316', 'salt'],
  'marine': ['stainless steel', 'marine', 'coastal', '316'],
  'salt': ['stainless steel', 'coastal', 'salt', '316'],
  'lightweight': ['aluminum', 'titanium', 'lightweight', 'composite'],
  'strong': ['stainless steel', 'titanium', 'high strength'],
  'durable': ['stainless steel', 'aluminum', 'durable', 'low maintenance'],
  'low maintenance': ['stainless steel', 'zinc', 'aluminum', 'low maintenance'],
  'antimicrobial': ['copper', 'antimicrobial'],
  'hygienic': ['stainless steel', 'copper', 'hygienic', 'antimicrobial'],
  'fire': ['stainless steel', 'aluminum', 'fire resistant'],
  'sustainable': ['aluminum', 'zinc', 'copper', 'recyclable', 'sustainable'],
  'recyclable': ['aluminum', 'copper', 'zinc', 'recyclable'],

  // Systems
  'zepps': ['zepps', 'double curvature', 'complex geometry', 'zahner-exclusive'],
  'imagewall': ['imagewall', 'image wall', 'photo', 'graphic', 'print', 'mural'],
  'shade': ['louver', 'shading', 'perforated', 'brise-soleil', 'solar'],
  'shading': ['louver', 'shading', 'perforated', 'brise-soleil', 'solar control'],
  'solar': ['louver', 'shading', 'solar', 'perforated', 'brise-soleil'],
  'sun': ['louver', 'shading', 'solar', 'brise-soleil'],
  'brise-soleil': ['louver', 'brise-soleil', 'shading', 'solar control'],
  'screen': ['perforated', 'mesh', 'screen', 'louver', 'privacy'],
  'privacy': ['perforated', 'louver', 'mesh', 'privacy'],
  'pattern': ['perforated', 'imagewall', 'pattern', 'custom'],
  'perforated': ['perforated', 'perforation', 'solar shading'],
  'perforation': ['perforated', 'perforation', 'pattern'],
  'graphic': ['imagewall', 'graphic', 'print', 'photo'],
  'print': ['imagewall', 'print', 'graphic', 'photo'],
  'image': ['imagewall', 'image', 'photo', 'graphic'],
  'photo': ['imagewall', 'photo', 'print', 'mural'],
  'mural': ['imagewall', 'mural', 'art', 'graphic'],
  'art': ['imagewall', 'repousse', 'art', 'sculptural'],
  'branding': ['imagewall', 'branding', 'graphic', 'identity'],
  'louver': ['louver', 'louvre', 'brise-soleil', 'solar control', 'shading'],
  'louvre': ['louver', 'louvre', 'brise-soleil', 'shading'],
  'mesh': ['mesh', 'wire mesh', 'expanded metal', 'semi-transparent'],
  'wire': ['mesh', 'wire mesh', 'expanded metal'],
  'transparent': ['mesh', 'perforated', 'transparent', 'semi-transparent'],
  'dynamic': ['mesh', 'dynamic', 'movement'],
  'movement': ['mesh', 'movement', 'dynamic'],

  // Surfaces / finishes
  'texture': ['angel hair', 'repousse', 'texture', 'embossed', 'textured'],
  'textured': ['angel hair', 'repousse', 'texture', 'embossed'],
  'embossed': ['repousse', 'embossed', 'relief'],
  'relief': ['repousse', 'relief', 'sculptural', '3d'],
  '3d': ['repousse', 'relief', '3d', 'sculptural'],
  'decorative': ['repousse', 'angel hair', 'decorative', 'ornament'],
  'ornamental': ['repousse', 'decorative', 'ornament', 'craft'],
  'craft': ['repousse', 'chasing', 'craft', 'handmade'],
  'handmade': ['repousse', 'craft', 'handmade', 'artistic'],
  'angel hair': ['angel hair', 'directional', 'light play', 'texture'],
  'light': ['angel hair', 'perforated', 'mesh', 'light play'],
  'shimmer': ['angel hair', 'titanium', 'shimmer', 'iridescent'],
  'cheap': ['aluminum', 'composite', 'cost-effective'],
  'affordable': ['aluminum', 'composite', 'cost-effective'],
  'budget': ['aluminum', 'composite', 'cost-effective'],
  'expensive': ['titanium', 'bronze', 'premium'],
  'premium': ['titanium', 'bronze', 'brass', 'premium'],
};

// ─── Tokenise query into searchable terms (words + bigrams + trigrams) ────────
function tokenise(query: string): string[] {
  const lower = query.toLowerCase().trim();
  const words = lower.split(/[\s,;]+/).filter(w => w.length > 1);
  const terms = new Set<string>(words);

  // Bigrams
  for (let i = 0; i < words.length - 1; i++) {
    terms.add(`${words[i]} ${words[i + 1]}`);
  }
  // Trigrams
  for (let i = 0; i < words.length - 2; i++) {
    terms.add(`${words[i]} ${words[i + 1]} ${words[i + 2]}`);
  }

  // Expand every term through synonym map
  const expanded = new Set(terms);
  terms.forEach(term => {
    const syns = SYNONYMS[term];
    if (syns) syns.forEach(s => expanded.add(s));
  });

  return Array.from(expanded);
}

// ─── Score one item against query terms ──────────────────────────────────────
function scoreItem(
  item: { keywords: string[]; tags: string[]; name: string; description: string; tagline: string },
  terms: string[]
): number {
  let score = 0;
  const nameLower = item.name.toLowerCase();
  const descLower = item.description.toLowerCase();
  const taglineLower = item.tagline.toLowerCase();

  for (const term of terms) {
    // Exact keyword hit — highest weight
    if (item.keywords.includes(term)) {
      score += 4;
    }
    // Tag hit
    else if (item.tags.some(t => t.toLowerCase() === term)) {
      score += 3;
    }
    // Name contains term
    else if (nameLower.includes(term)) {
      score += 3;
    }
    // Tagline contains term
    else if (taglineLower.includes(term)) {
      score += 2;
    }
    // Description contains term
    else if (descLower.includes(term)) {
      score += 1;
    }
  }

  // Bonus: if the item name IS the query (e.g. "copper" → Copper)
  if (nameLower === terms[0]) score += 5;

  return score;
}

// ─── Build a readable reason string ──────────────────────────────────────────
function buildReason(
  item: { name: string; keywords: string[]; tags: string[]; type: string },
  queryTerms: string[],
  originalQuery: string
): string {
  // Find which original query words matched catalog keywords
  const originalWords = originalQuery.toLowerCase().split(/\s+/);
  const matchedKeywords = item.keywords.filter(kw =>
    originalWords.some(w => kw.includes(w) || w.includes(kw))
  );
  const matchedTags = item.tags.filter(tag =>
    originalWords.some(w => tag.toLowerCase().includes(w))
  );

  const matchedTerms = [...new Set([...matchedKeywords, ...matchedTags])].slice(0, 3);

  if (matchedTerms.length > 0) {
    return `Matches "${originalQuery}" — directly relevant for ${matchedTerms.join(', ')}.`;
  }

  // Fall back to synonym-expanded match explanation
  const expandedMatches = queryTerms.filter(t => item.keywords.includes(t)).slice(0, 2);
  if (expandedMatches.length > 0) {
    return `Strong match for "${originalQuery}" — catalog relevance: ${expandedMatches.join(', ')}.`;
  }

  return `Recommended for "${originalQuery}" based on application and material profile.`;
}

// ─── Map raw score to 1–10 confidence ────────────────────────────────────────
function toConfidence(score: number, maxScore: number): number {
  if (maxScore === 0) return 1;
  return Math.max(1, Math.min(10, Math.round((score / maxScore) * 10)));
}

// ─── Main search — fully local, zero API calls, instant ──────────────────────
export async function searchCatalog(query: string): Promise<SearchResponse> {
  const startMs = Date.now();
  const terms = tokenise(query);

  const scored = CATALOG
    .map(item => ({ item, score: scoreItem(item, terms) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  const top = scored.slice(0, 4);
  const maxScore = top[0]?.score ?? 1;

  const matches: SearchMatch[] = top.map(({ item, score }) => ({
    item,
    reason: buildReason(item, terms, query),
    confidence: toConfidence(score, maxScore),
  }));

  return { query, matches, totalMs: Date.now() - startMs };
}
