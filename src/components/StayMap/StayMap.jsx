import { useState } from 'react';
import styles from './StayMap.module.css';

export default function StayMap({ stays }) {
  const [zoom, setZoom] = useState(1);
  const [selected, setSelected] = useState(null);

  return (
    <div className={styles.map}>
      <div className={styles.mapHeader}>
        <span>⌖</span><strong>Alfama & Graça, Lisbon</strong>
        <button onClick={() => setZoom(1)} aria-label="Reset map zoom">⤢</button>
      </div>
      <div className={styles.mapCanvas}>
        <div className={styles.mapContent} style={{ transform: `scale(${zoom})` }}>
          <div className={`${styles.park} ${styles.parkOne}`} />
          <div className={`${styles.park} ${styles.parkTwo}`} />
          <div className={`${styles.street} ${styles.streetOne}`} />
          <div className={`${styles.street} ${styles.streetTwo}`} />
          <div className={`${styles.street} ${styles.streetThree}`} />
          <div className={`${styles.street} ${styles.streetFour}`} />
          <div className={`${styles.street} ${styles.streetFive}`} />
          <div className={`${styles.street} ${styles.streetSix}`} />
          <div className={styles.water} />
          {stays.map((stay) => (
            <button
              key={stay.id}
              className={`${styles.marker} ${selected === stay.id ? styles.selected : ''}`}
              style={{ top: `${stay.lat}%`, left: `${stay.left}%` }}
              onClick={() => setSelected(selected === stay.id ? null : stay.id)}
              title={stay.name}
            >
              €{stay.price}
            </button>
          ))}
        </div>
      </div>
      {selected && (
        <div className={styles.selectedInfo}>
          <span>{stays.find((stay) => stay.id === selected)?.name}</span>
          <button onClick={() => setSelected(null)} aria-label="Close selected stay">×</button>
        </div>
      )}
      <div className={styles.zoom}>
        <button onClick={() => setZoom((value) => Math.min(value + 0.15, 1.6))} aria-label="Zoom in">+</button>
        <button onClick={() => setZoom((value) => Math.max(value - 0.15, 0.7))} aria-label="Zoom out">−</button>
      </div>
      <span className={styles.mapFooter}>{stays.length} stays shown · illustrative map</span>
    </div>
  );
}
