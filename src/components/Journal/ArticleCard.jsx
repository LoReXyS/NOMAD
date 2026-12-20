import { Link } from 'react-router-dom';
import styles from './ArticleCard.module.css';

export default function ArticleCard({ article, large = false }) {
  return (
    <article className={`${styles.card} ${large ? styles.large : ''}`}>
      <Link className={styles.imageLink} to={`/journal/${article.slug}`} aria-label={`Read ${article.title}`}>
        <img src={article.image} alt="" loading="lazy" />
        <span className={styles.category}>{article.category}</span>
      </Link>
      <div className={styles.copy}>
        <p className={styles.date}>{article.date}</p>
        <Link to={`/journal/${article.slug}`}>
          <h3>{article.title}</h3>
        </Link>
        <p className={styles.description}>{article.description}</p>
        <div className={styles.meta}>
          <span>By {article.author}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>
      </div>
    </article>
  );
}
