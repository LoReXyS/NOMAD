import styles from './NeighborhoodGuide.module.css';

export default function NeighborhoodGuide() {
  return (
    <aside className={styles.guide} id="neighborhoods">
      <h2>Not sure which neighbourhood?</h2>
      <p>
        Alfama is for first-timers who want the postcard. Chiado is flat,
        central and best for a short trip. Príncipe Real is where you would
        live if you moved here.
      </p>
      <a href="#neighborhoods">Read the neighbourhood guide <span>→</span></a>
      <span className={styles.readTime}>6 min read</span>
    </aside>
  );
}
