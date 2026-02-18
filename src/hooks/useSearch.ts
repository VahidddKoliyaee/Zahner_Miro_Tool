import { useState, useCallback } from 'react';
import { searchCatalog } from '../lib/search';
import type { SearchResponse, SearchStatus } from '../types';

export function useSearch() {
  const [status, setStatus] = useState<SearchStatus>('idle');
  const [result, setResult] = useState<SearchResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [lastQuery, setLastQuery] = useState('');

  const search = useCallback(async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;

    setStatus('loading');
    setResult(null);
    setErrorMsg('');
    setLastQuery(trimmed);

    try {
      const response = await searchCatalog(trimmed);
      setResult(response);
      setStatus('success');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown error occurred';
      setErrorMsg(msg);
      setStatus('error');
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setResult(null);
    setErrorMsg('');
    setLastQuery('');
  }, []);

  return { status, result, errorMsg, lastQuery, search, reset };
}
