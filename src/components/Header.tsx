import React from 'react';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <polygon
            points="11,1 20.5,6.5 20.5,15.5 11,21 1.5,15.5 1.5,6.5"
            stroke="var(--accent)"
            strokeWidth="1.2"
            fill="none"
          />
          <polygon
            points="11,5 17,8.5 17,13.5 11,17 5,13.5 5,8.5"
            stroke="var(--accent)"
            strokeWidth="0.7"
            fill="none"
            opacity="0.4"
          />
        </svg>
        <div className={styles.titles}>
          <span className={styles.name}>ZAHNER</span>
          <span className={styles.sub}>Materials Intelligence</span>
        </div>
      </div>
      <a
        href="https://www.azahner.com"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.siteLink}
        title="Visit azahner.com"
      >
        ↗
      </a>
    </header>
  );
}
