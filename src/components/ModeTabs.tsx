import React from 'react';
import styles from './ModeTabs.module.css';

interface Props {
  mode: 'sticky' | 'manual';
  onChange: (mode: 'sticky' | 'manual') => void;
}

export function ModeTabs({ mode, onChange }: Props) {
  return (
    <div className={styles.tabs}>
      <button className={`${styles.tab} ${mode === 'sticky' ? styles.active : ''}`}
        onClick={() => onChange('sticky')}>
        ◈ From Sticky
      </button>
      <button className={`${styles.tab} ${mode === 'manual' ? styles.active : ''}`}
        onClick={() => onChange('manual')}>
        ⌨ Type Query
      </button>
    </div>
  );
}
