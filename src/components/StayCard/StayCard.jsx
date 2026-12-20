import { useState } from 'react';
import styles from './StayCard.module.css';

export default function StayCard({ stay }) {
  const [favorite, setFavorite] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img className={styles.image} src={stay.image} alt={stay.name} loading="lazy" />
        <button
          className={`${styles.favorite} ${favorite ? styles.liked : ''}`}
          onClick={() => setFavorite((value) => !value)}
          aria-label={favorite ? 'Remove from saved stays' : 'Save stay'}
          aria-pressed={favorite}
        >
          {favorite ? '♥' : '♡'}
        </button>
        <span className={styles.type}>{stay.type}</span>
      </div>
      <div className={styles.details}>
        <div className={styles.nameRow}>
          <h2>{stay.name}</h2>
          <span className={styles.rating}>☆ {stay.rating.toFixed(1)}</span>
        </div>
        <p className={styles.description}>{stay.neighborhood} · {stay.guests} · {stay.room}</p>
        <p className={styles.features}><span>⌁</span> <span>♨</span> <span>♧</span> {stay.features}</p>
        <div className={styles.bottom}>
          <p className={styles.price}>€{stay.price} <span>/ night</span></p>
          <a className={styles.viewButton} href={`mailto:hello@nomad.example?subject=${encodeURIComponent(`Stay enquiry: ${stay.name}`)}`}>
            View stay <span>→</span>
          </a>
        </div>
      </div>
    </article>
  );
}
