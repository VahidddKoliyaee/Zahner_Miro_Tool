import React from 'react';
import styles from './StickyInput.module.css';

interface Props {
  text: string;
  onSearch: () => void;
  isLoading: boolean;
}

export function StickyInput({ text, onSearch, isLoading }: Props) {
  const hasText = text.length > 0;

  return (
    <div className={styles.container}>
      <div className={styles.label}>
        <span className={styles.dot} data-active={hasText} />
        <span>{hasText ? 'Sticky note connected' : 'Waiting for sticky note selection…'}</span>
      </div>

      <div className={`${styles.note} ${hasText ? styles.populated : styles.empty}`}>
        {hasText ? (
          <p className={styles.noteText}>{text}</p>
        ) : (
          <p className={styles.placeholder}>
            Select a sticky note on your board to use its content as the search query.
          </p>
        )}
      </div>

      <button
        className={styles.btn}
        onClick={onSearch}
        disabled={!hasText || isLoading}
      >
        {isLoading ? (
          <>
            <span className={styles.spinner} />
            Searching…
          </>
        ) : (
          <>
            <span>→</span>
            Find matches
          </>
        )}
      </button>
    </div>
  );
}
