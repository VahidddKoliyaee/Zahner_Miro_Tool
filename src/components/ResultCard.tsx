import React, { useState } from 'react';
import type { SearchMatch } from '../types';
import styles from './ResultCard.module.css';

interface Props {
  match: SearchMatch;
  index: number;
}

const TYPE_CFG = {
  material: { label: 'Material', color: '#4a7c59', light: '#8fc9a0', bg: 'rgba(74,124,89,0.08)' },
  system: { label: 'System', color: '#3a6b8a', light: '#7ab8d4', bg: 'rgba(58,107,138,0.08)' },
  surface: { label: 'Surface', color: '#8a6030', light: '#c8a060', bg: 'rgba(138,96,48,0.08)' },
};

const CONF_LABEL: Record<number, string> = {
  10: '●●●●● Perfect', 9: '●●●●● Perfect',
  8: '●●●●○ Strong', 7: '●●●●○ Strong',
  6: '●●●○○ Good', 5: '●●●○○ Good',
  4: '●●○○○ Fair',
};

export function ResultCard({ match, index }: Props) {
  const [expanded, setExpanded] = useState(false);
  const cfg = TYPE_CFG[match.item.type];
  const conf = CONF_LABEL[Math.round(match.confidence)] ?? '●○○○○ Weak';
  const delay = `fade-up-${Math.min(index + 1, 4)}`;

  const openUrl = () => window.open(match.item.url, '_blank', 'noopener,noreferrer');

  return (
    <article
      className={`${styles.card} ${delay}`}
      style={{
        '--type-color': cfg.color,
        '--type-light': cfg.light,
        '--type-bg': cfg.bg,
      } as React.CSSProperties}
    >
      <div className={styles.top}>
        <span className={styles.badge}>{cfg.label}</span>
        <span className={styles.conf}>{conf}</span>
      </div>

      <h3 className={styles.name}>{match.item.name}</h3>
      <p className={styles.tagline}>{match.item.tagline}</p>

      <div className={styles.reason}>
        <span className={styles.arrow}>⤷</span>
        <span>{match.reason}</span>
      </div>

      {expanded && (
        <p className={`${styles.desc} fade-up`}>{match.item.description}</p>
      )}

      <div className={styles.tags}>
        {match.item.tags.slice(0, 3).map(tag => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>

      <div className={styles.actions}>
        <button className={styles.expandBtn} onClick={() => setExpanded(e => !e)}>
          {expanded ? '− Less' : '+ Details'}
        </button>
        <button className={styles.viewBtn} onClick={openUrl}>
          View on azahner.com ↗
        </button>
      </div>
    </article>
  );
}
