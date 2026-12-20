import { Link } from 'react-router-dom';
import photo from '../Main/imgs/bg.png';
import styles from './AuthLayout.module.css';

export default function AuthLayout({ eyebrow, title, description, children, footer }) {
  return (
    <main className={styles.page}>
      <section className={styles.visual} aria-label="A NOMAD travel destination">
        <img src={photo} alt="" />
        <div className={styles.overlay} />
        <Link className={styles.brand} to="/">
          <span aria-hidden="true">◉</span> NOMAD
        </Link>
        <div className={styles.story}>
          <p>Lisbon, Portugal</p>
          <h2>Go where the story takes you.</h2>
        </div>
      </section>
      <section className={styles.formSide}>
        <div className={styles.formWrap}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
          <p className={styles.description}>{description}</p>
          {children}
          {footer}
        </div>
      </section>
    </main>
  );
}
