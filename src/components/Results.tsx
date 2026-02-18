import React from 'react';
import type { SearchResponse } from '../types';
import { ResultCard } from './ResultCard';
import styles from './Results.module.css';

interface Props {
  result: SearchResponse;
}

export function Results({ result }: Props) {
  const { matches, query, totalMs } = result;

  const materials = matches.filter(m => m.item.type === 'material');
  const systems   = matches.filter(m => m.item.type === 'system');
  const surfaces  = matches.filter(m => m.item.type === 'surface');

  return (
    <div className={styles.container}>
      {/* Query header */}
      <div className={`${styles.queryBar} fade-up`}>
        <span className={styles.queryText}>"{query}"</span>
        <span className={styles.meta}>{matches.length} match{matches.length !== 1 ? 'es' : ''} · {totalMs}ms</span>
      </div>

      {matches.length === 0 && (
        <div className={`${styles.empty} fade-up`}>
          <span className={styles.emptyIcon}>◌</span>
          <p>No matches found.</p>
          <p className={styles.emptySub}>Try different keywords — materials, applications, or aesthetic qualities.</p>
        </div>
      )}

      {/* Systems first — usually the most specific recommendation */}
      {systems.length > 0 && (
        <section className={styles.section}>
          <div className={`${styles.sectionHeader} fade-up`}>
            <span className={styles.sectionLine} />
            <span className={styles.sectionLabel} style={{ color: '#7ab8d4' }}>Systems</span>
            <span className={styles.sectionLine} />
          </div>
          {systems.map((m, i) => <ResultCard key={m.item.id} match={m} index={i} />)}
        </section>
      )}

      {/* Materials */}
      {materials.length > 0 && (
        <section className={styles.section}>
          <div className={`${styles.sectionHeader} fade-up`}>
            <span className={styles.sectionLine} />
            <span className={styles.sectionLabel} style={{ color: '#8fc9a0' }}>Materials</span>
            <span className={styles.sectionLine} />
          </div>
          {materials.map((m, i) => <ResultCard key={m.item.id} match={m} index={systems.length + i} />)}
        </section>
      )}

      {/* Surfaces */}
      {surfaces.length > 0 && (
        <section className={styles.section}>
          <div className={`${styles.sectionHeader} fade-up`}>
            <span className={styles.sectionLine} />
            <span className={styles.sectionLabel} style={{ color: '#c8a060' }}>Surfaces & Finishes</span>
            <span className={styles.sectionLine} />
          </div>
          {surfaces.map((m, i) => <ResultCard key={m.item.id} match={m} index={systems.length + materials.length + i} />)}
        </section>
      )}
    </div>
  );
}
