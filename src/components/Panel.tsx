import React, { useState, useCallback } from 'react';
import { Header } from './Header';
import { ModeTabs } from './ModeTabs';
import { StickyInput } from './StickyInput';
import { ManualInput } from './ManualInput';
import { Results } from './Results';
import { LoadingState, ErrorState, IdleState } from './States';
import { useStickySelection } from '../hooks/useMiro';
import { useSearch } from '../hooks/useSearch';
import styles from './Panel.module.css';

export function Panel() {
  const [mode, setMode] = useState<'sticky' | 'manual'>('sticky');
  const { stickyText } = useStickySelection();
  const { status, result, errorMsg, lastQuery, search, reset } = useSearch();

  const handleStickySearch = useCallback(() => {
    if (stickyText) search(stickyText);
  }, [stickyText, search]);

  const handleModeChange = (newMode: 'sticky' | 'manual') => {
    setMode(newMode);
    reset();
  };

  const isLoading = status === 'loading';

  return (
    <div className={styles.panel}>
      {/* Fixed top section */}
      <div className={styles.fixed}>
        <Header />
        <ModeTabs mode={mode} onChange={handleModeChange} />

        {mode === 'sticky' ? (
          <StickyInput
            text={stickyText}
            onSearch={handleStickySearch}
            isLoading={isLoading}
          />
        ) : (
          <ManualInput
            onSearch={search}
            isLoading={isLoading}
          />
        )}
      </div>

      {/* Scrollable results area */}
      <div className={styles.scroll}>
        {status === 'idle'    && <IdleState />}
        {status === 'loading' && <LoadingState query={lastQuery} />}
        {status === 'error'   && <ErrorState message={errorMsg} onRetry={() => search(lastQuery)} />}
        {status === 'success' && result && <Results result={result} />}
      </div>
    </div>
  );
}
