import React, { useState } from 'react';
import styles from './ManualInput.module.css';

const SUGGESTIONS = [
  'double curvature facade',
  'coastal cladding',
  'warm patina lobby',
  'parametric screen',
  'rusted industrial',
  'iridescent color',
  'sun shading louvers',
  'photographic facade',
];

interface Props {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export function ManualInput({ onSearch, isLoading }: Props) {
  const [value, setValue] = useState('');

  const submit = () => {
    if (value.trim() && !isLoading) onSearch(value.trim());
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') submit();
  };

  return (
    <div className={styles.container}>
      <div className={styles.inputRow}>
        <div className={styles.inputWrap}>
          <span className={styles.prompt}>›</span>
          <input
            className={styles.input}
            type="text"
            placeholder="describe what you need…"
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={handleKey}
            autoFocus
          />
        </div>
        <button
          className={styles.goBtn}
          onClick={submit}
          disabled={!value.trim() || isLoading}
          title="Search"
        >
          {isLoading ? <span className={styles.spinner} /> : '→'}
        </button>
      </div>

      <div className={styles.suggestions}>
        {SUGGESTIONS.map(s => (
          <button
            key={s}
            className={styles.chip}
            onClick={() => {
              setValue(s);
              onSearch(s);
            }}
            disabled={isLoading}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
