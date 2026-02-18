// ─── Zahner Catalog Types ─────────────────────────────────────────────────────

export type ItemType = 'material' | 'system' | 'surface';

export interface ZahnerItem {
  id: string;
  type: ItemType;
  name: string;
  tagline: string;
  description: string;
  url: string;
  keywords: string[];
  tags: string[];
  imageHint?: string; // descriptive color / texture hint for UI
}

// ─── Search Types ─────────────────────────────────────────────────────────────

export interface SearchMatch {
  item: ZahnerItem;
  reason: string;        // AI-generated explanation
  confidence: number;    // 1–10
}

export interface SearchResponse {
  query: string;
  matches: SearchMatch[];
  totalMs: number;
}

// ─── App State Types ──────────────────────────────────────────────────────────

export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AppState {
  mode: 'sticky' | 'manual';
  stickyText: string;
  manualQuery: string;
  status: SearchStatus;
  result: SearchResponse | null;
  errorMsg: string;
}

// ─── Miro Types (extends SDK) ─────────────────────────────────────────────────

export interface MiroStickyNote {
  type: 'sticky_note';
  id: string;
  content: string;
}
