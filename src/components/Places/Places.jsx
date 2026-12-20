import styles from './Places.module.css';
import img1 from './imgs/img1.png';
import img2 from './imgs/img2.png';
import img3 from './imgs/img3.png';
import img4 from './imgs/img4.png';
export default function Places() {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.header}>
            <div>
              <h2 className={styles.title}>Places worth the detour</h2>

              <p className={styles.description}>
                The twenty-minute stop that turns a good trip into the one you
                retell for years.
              </p>
            </div>

            <a href="#" className={styles.link}>
              All 240 places
            </a>
          </div>
          <ul className={styles.mainList}>
            <ul className={styles.first}>
              <li className={styles.firstItem}>
                <p className={styles.firstDiscription}>
                  Sintra · 40 min from Lisbon
                </p>
                <h2 className={styles.firstTitle}>Quinta da Regaleira</h2>
                <p className={styles.firstTxt}>
                  Mossy grottoes, inverted towers and a well that spirals into
                  the dark — the most theatrical garden in Portugal.
                </p>
                <p className={styles.firstInfo}>
                  Open 9:30 – 20:00 €20 entry 2 – 3 hrs
                </p>
              </li>
            </ul>
            <ul className={styles.second}>
              <li className={styles.secondItem}>
                <span className={styles.span}>
                  <img src={img1} alt="" className={styles.img} />
                  <span className={styles.spanItem}>
                    <p className={styles.descriptionSpan}>Graça, Lisbon</p>
                    <h3 className={styles.titleSpan}>Miradouro da Graça</h3>
                    <p className={styles.descriptionOfTitle}>
                      The city at eye level — arrive an hour before sunset.
                    </p>
                  </span>
                </span>
                <p className={styles.min}>20 min</p>
              </li>
              <li className={styles.secondItem}>
                <span className={styles.span}>
                  <img src={img2} alt="" className={styles.img} />
                  <span className={styles.spanItem}>
                    <p className={styles.descriptionSpan}>Chiado, Lisbon</p>
                    <h3 className={styles.titleSpan}>Livraria Bertrand</h3>
                    <p className={styles.descriptionOfTitle}>
                      The oldest working bookshop in the world, open since 1732.
                    </p>
                  </span>
                </span>
                <p className={styles.min}>10 min</p>
              </li>
              <li className={styles.secondItem}>
                <span className={styles.span}>
                  <img src={img3} alt="" className={styles.img} />
                  <span className={styles.spanItem}>
                    <p className={styles.descriptionSpan}>Sintra coast</p>
                    <h3 className={styles.titleSpan}>Praia da Ursa</h3>
                    <p className={styles.descriptionOfTitle}>
                      A cliff path down to a beach with no facilities and no
                      crowd.
                    </p>
                  </span>
                  <p className={styles.min}>35 min</p>
                </span>
              </li>
              <li className={styles.secondItem}>
                <span className={styles.span}>
                  <img src={img4} alt="" className={styles.img} />
                  <span className={styles.spanItem}>
                    <p className={styles.descriptionSpan}>Intendente, Lisbon</p>
                    <h3 className={styles.titleSpan}>Cervejaria Ramiro</h3>
                    <p className={styles.descriptionOfTitle}>
                      Garlic prawns at 23:00. No reservations. Worth the queue.
                    </p>
                  </span>
                </span>
                <p className={styles.min}>12 min</p>
              </li>
            </ul>
          </ul>
        </div>
      </section>
    </>
  );
}
