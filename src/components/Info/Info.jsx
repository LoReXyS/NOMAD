import styles from './Info.module.css';
export default function Info() {
  return (
    <>
      <section className={styles.info}>
        <div className={styles.container}>
          <ul className={styles.list}>
            <li className={styles.item}>
              <h3 className={styles.title}>1,840</h3>
              <p className={styles.paragraph}>
                stays visited and vetted by our editors
              </p>
            </li>
            <li className={styles.item}>
              <h3 className={styles.title}>42</h3>
              <p className={styles.paragraph}>
                cities with on-the-ground local guides
              </p>
            </li>
            <li className={styles.item}>
              <h3 className={styles.title}>96</h3>
              <p className={styles.paragraph}>
                writers, cooks and guides we pay directly
              </p>
            </li>
            <li className={styles.item}>
              <h3 className={styles.title}>12,400</h3>
              <p className={styles.paragraph}>
                trips planned here in the last 12 months
              </p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
