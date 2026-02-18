import React from 'react';
import styles from './States.module.css';

// ─── Loading ──────────────────────────────────────────────────────────────────
interface LoadingProps {
  query: string;
}

export function LoadingState({ query }: LoadingProps) {
  return (
    <div className={styles.container}>
      <div className={styles.loaderRing}>
        <div className={styles.ring} />
        <div className={styles.ringInner} />
      </div>
      <p className={styles.loadingTitle}>Analyzing query</p>
      <p className={styles.loadingQuery}>"{query}"</p>
      <p className={styles.loadingSub}>Searching Zahner catalog…</p>
    </div>
  );
}

// ─── Error ─────────────────────────────────────────────────────────────────────
interface ErrorProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorProps) {
  return (
    <div className={`${styles.container} fade-up`}>
      <span className={styles.errorIcon}>⚠</span>
      <p className={styles.errorTitle}>Search failed</p>
      <p className={styles.errorMsg}>{message}</p>
      <button className={styles.retryBtn} onClick={onRetry}>
        ↺ Retry
      </button>
    </div>
  );
}

// ─── Idle / Welcome ────────────────────────────────────────────────────────────
export function IdleState() {
  return (
    <div className={`${styles.container} ${styles.idle}`}>
      <div className={styles.hexGrid}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className={styles.hex} style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
      <p className={styles.idleTitle}>Ready to search</p>
      <p className={styles.idleSub}>
        Select a sticky note on your board, or type a query to find matching materials and systems from azahner.com
      </p>
    </div>
  );
}
