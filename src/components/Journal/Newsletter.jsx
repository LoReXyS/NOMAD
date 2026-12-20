import { useState } from 'react';
import styles from './Newsletter.module.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [valid, setValid] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setValid(isValid);
    setMessage(isValid ? 'Welcome aboard. Your first dispatch is on its way.' : 'Please enter a valid email address.');
    if (isValid) setEmail('');
  };

  return (
    <section className={styles.newsletter}>
      <div>
        <p className={styles.eyebrow}>The Sunday dispatch</p>
        <h2>Take the long way.</h2>
        <p>One thoughtful destination, one perfect itinerary and fresh notes from the road.</p>
      </div>
      <form onSubmit={submit} noValidate>
        <div className={styles.inputRow}>
          <label className={styles.srOnly} htmlFor="journal-email">Email address</label>
          <input
            id="journal-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            aria-describedby="journal-newsletter-message"
          />
          <button type="submit">Subscribe <span aria-hidden="true">→</span></button>
        </div>
        {message && (
          <p id="journal-newsletter-message" className={valid ? styles.success : styles.error} role="status">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
