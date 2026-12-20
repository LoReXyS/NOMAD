import styles from './Main.module.css';
import { searchData, searchButton } from '../../data/data';

export default function Main() {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.div}>
            <p className={styles.subtitle}>The slow travel issue · Nº 04</p>

            <h1 className={styles.title}>
              Go somewhere the guidebooks forgot.
            </h1>

            <p className={styles.description}>
              Hand-picked stays, local guides and day-by-day itineraries in 42
              cities — planned in an afternoon, remembered for years.
            </p>
          </div>

          <div className={styles.search}>
            {searchData.map((item) => (
              <div key={item.id} className={styles.searchItem}>
                <p className={styles.searchLabel}>{item.label}</p>

                <div className={styles.searchInfo}>
                  <span className={styles.icon}>
                    {item.icon === 'location' && '⌖'}
                    {item.icon === 'calendar' && '▢'}
                    {item.icon === 'users' && '♧'}
                  </span>

                  <span>{item.value}</span>

                  {item.dropdown && <span className={styles.dropdown}>⌄</span>}
                </div>
              </div>
            ))}

            <button className={styles.searchButton}>
              {searchButton.label}
              <span>→</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
