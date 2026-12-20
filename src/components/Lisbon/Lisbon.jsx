import { useState } from 'react';
import styles from './Lisbon.module.css';
import img from './imgs/Lisbon.png';

export default function Lisbon() {
  const [saved, setSaved] = useState(false);

  const info = [
    {
      title: 'BEST SEASON',
      value: 'March – June',
      description: 'Mild, uncrowded, 22°C',
    },
    {
      title: 'CURRENCY',
      value: 'Euro (€)',
      description: 'Cards accepted everywhere',
    },
    {
      title: 'IDEAL STAY',
      value: '4 – 5 days',
      description: 'Add two for Sintra',
    },
    {
      title: 'LANGUAGE',
      value: 'Portuguese',
      description: 'English widely spoken',
    },
    {
      title: 'GETTING AROUND',
      value: 'Tram 28 & on foot',
      description: 'Hills reward walkers',
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.hero} style={{ backgroundImage: `url(${img})` }}>
        <button
          className={`${styles.save} ${saved ? styles.saved : ''}`}
          onClick={() => setSaved(!saved)}
          type="button"
        >
          <span>{saved ? '♥' : '♡'}</span>
          {saved ? 'Saved' : 'Save'}
        </button>

        <div className={styles.content}>
          <p className={styles.location}>PORTUGAL · 38.72° N, 9.14° W</p>

          <h1>Lisbon</h1>

          <p className={styles.description}>
            Seven hills, one river, and a city that answers every question with
            a viewpoint. Come for the tiled facades; stay because dinner turned
            into midnight.
          </p>
        </div>

        <div className={styles.info}>
          {info.map((item, index) => (
            <div className={styles.infoItem} key={index}>
              <span className={styles.infoTitle}>{item.title}</span>
              <h3>{item.value}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
