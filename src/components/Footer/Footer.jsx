import { useState } from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setMessage('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          {/* BRAND */}
          <div className={styles.brand}>
            <a href="/" className={styles.logo}>
              <span className={styles.compass}>◉</span>
              NOMAD
            </a>

            <p className={styles.description}>
              Travel that reads like a story, planned like a spreadsheet.
              Independent since 2019.
            </p>

            <div className={styles.socials}>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noreferrer"
              >
                Pinterest
              </a>
              <a href="/journal">Journal</a>
            </div>
          </div>

          {/* EXPLORE */}
          <div className={styles.column}>
            <h3>EXPLORE</h3>
            <ul>
              <li>
                <a href="/destinations">Destination guides</a>
              </li>
              <li>
                <a href="/places">Places worth the detour</a>
              </li>
              <li>
                <a href="/journal">The Nomad journal</a>
              </li>
              <li>
                <a href="/maps">City maps</a>
              </li>
            </ul>
          </div>

          {/* PLAN */}
          <div className={styles.column}>
            <h3>PLAN</h3>
            <ul>
              <li>
                <a href="/planner">Trip planner</a>
              </li>
              <li>
                <a href="/stays">Stays in Lisbon</a>
              </li>
              <li>
                <a href="/group-trips">Group trips</a>
              </li>
              <li>
                <a href="/gift">Gift a trip</a>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div className={styles.column}>
            <h3>COMPANY</h3>
            <ul>
              <li>
                <a href="/about">About Nomad</a>
              </li>
              <li>
                <a href="/editors">Our editors</a>
              </li>
              <li>
                <a href="/careers">Careers</a>
              </li>
              <li>
                <a href="/press">Press</a>
              </li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div className={styles.newsletter}>
            <h3>THE WEEKLY DISPATCH</h3>

            <p className={styles.newsletterText}>
              One city, three places, every Thursday. No affiliate links, ever.
            </p>

            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit" aria-label="Subscribe">
                →
              </button>
            </form>

            {message && <p className={styles.success}>{message}</p>}

            {!message && (
              <p className={styles.readers}>
                4,200 readers · unsubscribe in one click
              </p>
            )}
          </div>
        </div>

        {/* BOTTOM */}
        <div className={styles.bottom}>
          <p>© 2025 Nomad Travel Co. · Rua da Boavista 12, Lisbon</p>

          <div className={styles.legal}>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/accessibility">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
