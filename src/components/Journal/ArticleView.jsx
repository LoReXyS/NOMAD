import { Link } from 'react-router-dom';
import styles from './ArticleView.module.css';

export default function ArticleView({ article }) {
  if (!article) {
    return (
      <main className={styles.notFound}>
        <p>Story not found</p>
        <h1>This page has wandered off.</h1>
        <Link to="/journal">Return to the journal</Link>
      </main>
    );
  }

  return (
    <main className={styles.article}>
      <Link className={styles.back} to="/journal">← Back to Journal</Link>
      <header className={styles.header}>
        <p className={styles.category}>{article.category}</p>
        <h1>{article.title}</h1>
        <p className={styles.dek}>{article.description}</p>
        <div className={styles.byline}>
          <span>By {article.author}</span>
          <span>{article.date}</span>
          <span>{article.readTime}</span>
        </div>
      </header>
      <img className={styles.heroImage} src={article.image} alt="" />
      <div className={styles.body}>
        <p className={styles.drop}>The best journeys rarely announce themselves. They begin with an early train, an open morning or a doorway we might otherwise have passed.</p>
        <p>In {article.title.replace(':', ' —')}, the pace changes. Streets become routes, meals become landmarks, and the small rituals of a place offer a more honest map than any checklist. We follow the details that reward attention: the light on a façade, a corner table, the path that locals take when nobody is watching.</p>
        <blockquote>Travel is at its richest when a place has room to surprise us.</blockquote>
        <p>Start with curiosity rather than an itinerary. Leave a morning unassigned, speak with the person behind the counter, and choose the longer walk when the weather allows. The details gathered this way often become the stories we carry home.</p>
        <p>Before you leave, make time for one final circuit—at a different hour, along a quieter street. That last look is often where a destination becomes personal.</p>
        <Link className={styles.more} to="/journal">Explore more stories →</Link>
      </div>
    </main>
  );
}
