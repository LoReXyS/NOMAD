import styles from './Stay.module.css';
import img1 from './imgs/Alfama.png';
import img2 from './imgs/Chiado.png';
import img3 from './imgs/PríncipeReal.png';

export default function Stay() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerText}>
            <h2 className={styles.title_main}>Where to stay</h2>
            <p className={styles.p_main}>
              Three neighbourhoods we send friends to, and the stays we would
              book ourselves.
            </p>
          </div>

          <a href="#stays" className={styles.a}>
            See all 84 stays <span>→</span>
          </a>
        </div>

        <ul className={styles.list} id="stays">
          <li className={styles.item}>
            <img src={img1} alt="Alfama" className={styles.img} />

            <div className={styles.forTitles}>
              <div className={styles.span}>
                <h3 className={styles.title}>Alfama</h3>
                <p className={styles.paragraph}>First-timers · Riverside</p>
              </div>
              <p className={styles.price}>from €145 / night</p>
            </div>

            <p className={styles.p}>
              Fado drifting out of doorways, steep alleys and the best sunrise
              in the city from the castle walls.
            </p>
          </li>

          <li className={styles.item}>
            <img src={img2} alt="Chiado" className={styles.img} />

            <div className={styles.forTitles}>
              <div className={styles.span}>
                <h3 className={styles.title}>Chiado</h3>
                <p className={styles.paragraph}>Walkable · Shops & theatres</p>
              </div>
              <p className={styles.price}>from €210 / night</p>
            </div>

            <p className={styles.p}>
              Flat, elegant and central: bookshops, coffee at 8am, and
              everything within fifteen minutes on foot.
            </p>
          </li>

          <li className={styles.item}>
            <img src={img3} alt="Príncipe Real" className={styles.img} />

            <div className={styles.forTitles}>
              <div className={styles.span}>
                <h3 className={styles.title}>Príncipe Real</h3>
                <p className={styles.paragraph}>Locals' pick · Gardens</p>
              </div>
              <p className={styles.price}>from €178 / night</p>
            </div>

            <p className={styles.p}>
              Where Lisbon actually lives — a garden square, independent design
              shops and long Sunday lunches.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
