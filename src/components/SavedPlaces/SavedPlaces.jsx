import { useMemo, useState } from 'react';
import styles from './SavedPlaces.module.css';
import { imageUrl, savedPlaces, suggestions } from '../../data/tripPlannerData';

export default function SavedPlaces() {
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState([]);

  const filtered = useMemo(
    () => savedPlaces.filter((place) => `${place.name} ${place.type}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const toggleSaved = (name) => {
    setSaved((old) => old.includes(name) ? old.filter((item) => item !== name) : [...old, name]);
  };

  return (
    <div className={styles.rightColumn}>
      <section className={styles.panel}>
        <div className={styles.panelTitle}><h3>Saved places</h3><span>♧ 12</span></div>
        <div className={styles.search}>
          <span>⌕</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your saves" />
        </div>
        <div className={styles.savedList}>
          {filtered.map((place) => (
            <div className={styles.savedItem} key={place.name}>
              <img src={imageUrl(place.image)} alt="" />
              <div><b>{place.name}</b><small>{place.type}</small></div>
              <button className={saved.includes(place.name) ? styles.savedAdded : ''} onClick={() => toggleSaved(place.name)}>
                {saved.includes(place.name) ? '✓' : '+'}
              </button>
            </div>
          ))}
          {!filtered.length && <p className={styles.empty}>No saved places found.</p>}
        </div>
        <a href="#reservations" className={styles.textLink}>See all 12 saved places →</a>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelTitle}><h3>Suggested for Day 3</h3><span>Nearby</span></div>
        {suggestions.map((place) => (
          <div className={styles.savedItem} key={place.name}>
            <img src={imageUrl(place.image)} alt="" />
            <div><b>{place.name}</b><small>{place.type}</small></div>
            <button onClick={() => toggleSaved(place.name)}>{saved.includes(place.name) ? '✓' : '+'}</button>
          </div>
        ))}
      </section>

      <section className={styles.tip}>
        <b>Local tip</b>
        <p>Tram 28 is a tourist queue by 10:00. Take the 12 from Praça da Figueira instead — same view, half the crush.</p>
        <small>Marta Oliveira · local guide, Alfama</small>
      </section>
    </div>
  );
}
