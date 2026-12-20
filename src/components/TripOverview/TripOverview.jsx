import { useState } from 'react';
import styles from './TripOverview.module.css';
import { imageUrl } from '../../data/tripPlannerData';

export default function TripOverview() {
  const [checked, setChecked] = useState([true, true]);

  return (
    <aside className={styles.overview}>
      <img className={styles.cover} src={imageUrl('photo-1555881400-74d7aca1fbe4')} alt="Lisbon street" />
      <h2>Lisbon &amp; Sintra</h2>
      <p className={styles.muted}>Portugal · 6 days · 14 activities</p>
      <div className={styles.metaList}>
        <span>▢ 12 – 18 June 2025</span>
        <span>♙ 2 adults · Ana &amp; Joël</span>
        <span>⌖ Lisbon, Sintra, Cascais</span>
      </div>
      <div className={styles.sideDivider} />
      <p className={styles.eyebrow}>Budget</p>
      <div className={styles.budgetLine}><strong>€2,400</strong><small>€1,180 planned</small></div>
      <div className={styles.progress}><span /></div>
      <div className={styles.costRow}><span>Stays · 3 nights</span><b>€620</b></div>
      <div className={styles.costRow}><span>Food &amp; drink</span><b>€280</b></div>
      <div className={styles.costRow}><span>Transport</span><b>€140</b></div>
      <div className={styles.costRow}><span>Experiences</span><b>€140</b></div>
      <div className={styles.sideDivider} />
      <p className={styles.eyebrow}>Travelers</p>
      <div className={styles.travelers}><span className={styles.avatar}>AM</span><span className={`${styles.avatar} ${styles.avatarAlt}`}>JL</span><button className={styles.addCircle}>+</button><small>Invite</small></div>
      <div className={styles.sideDivider} />
      <p className={styles.eyebrow}>Checklist</p>
      <div className={styles.checkList}>
        {['Booked: Memmo Alfama', 'Sintra train, 09:11', 'Reserve fado table'].map((item, i) => (
          <label key={item}>
            <input type="checkbox" checked={!!checked[i]} onChange={() => setChecked((old) => old.map((v, n) => n === i ? !v : v))} />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </aside>
  );
}
