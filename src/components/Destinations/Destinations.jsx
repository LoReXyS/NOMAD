import img1 from './imgs/Lisbon.png';
import img2 from './imgs/Kyoto.png';
import img3 from './imgs/Oaxaca.png';
import img4 from './imgs/Puglia.png';
import styles from './Destinations.module.css';

export default function Destinations() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Curated destinations</h2>

            <p className={styles.description}>
              Twelve cities our editors keep returning to — chosen for the
              light, the food and the walking.
            </p>
          </div>

          <a href="#" className={styles.link}>
            View all 42 city guides →
          </a>
        </div>

        <ul className={styles.list}>
          <li className={styles.listItem}>
            <img src={img1} alt="Lisbon" className={styles.img} />

            <div className={styles.listItemContent}>
              <span className={styles.listItemTitleSpan}>
                <h3 className={styles.listItemTitle}>Lisbon</h3>
                <p className={styles.listItemCountry}>· Portugal</p>
              </span>

              <p className={styles.listItemDescription}>
                Seven hills, one river, and dinner that ends at midnight.
              </p>

              <p className={styles.listItemDescriptionDays}>
                18 places · 4–5 days
              </p>
            </div>
          </li>

          <li className={styles.listItem}>
            <img src={img2} alt="Kyoto" className={styles.img} />

            <div className={styles.listItemContent}>
              <span className={styles.listItemTitleSpan}>
                <h3 className={styles.listItemTitle}>Kyoto</h3>
                <p className={styles.listItemCountry}>· Japan</p>
              </span>

              <p className={styles.listItemDescription}>
                Machiya lanes and gardens best seen at closing time.
              </p>

              <p className={styles.listItemDescriptionDays}>
                22 places · 5–6 days
              </p>
            </div>
          </li>

          <li className={styles.listItem}>
            <img src={img3} alt="Oaxaca" className={styles.img} />

            <div className={styles.listItemContent}>
              <span className={styles.listItemTitleSpan}>
                <h3 className={styles.listItemTitle}>Oaxaca</h3>
                <p className={styles.listItemCountry}>· Mexico</p>
              </span>

              <p className={styles.listItemDescription}>
                Markets, mezcal and lunches that stretch to five.
              </p>

              <p className={styles.listItemDescriptionDays}>
                16 places · 4 days
              </p>
            </div>
          </li>

          <li className={styles.listItem}>
            <img src={img4} alt="Puglia" className={styles.img} />

            <div className={styles.listItemContent}>
              <span className={styles.listItemTitleSpan}>
                <h3 className={styles.listItemTitle}>Puglia</h3>
                <p className={styles.listItemCountry}>· Italy</p>
              </span>

              <p className={styles.listItemDescription}>
                Whitewashed towns and olive groves, empty in May.
              </p>

              <p className={styles.listItemDescriptionDays}>
                14 places · 6 days
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
