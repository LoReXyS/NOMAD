import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ArticleCard from '../../components/Journal/ArticleCard';
import ArticleView from '../../components/Journal/ArticleView';
import Newsletter from '../../components/Journal/Newsletter';
import {
  journalArticles,
  journalCategories,
  journalVisuals,
} from '../../data/journalData';
import styles from './Journal.module.css';

const INITIAL_VISIBLE = 6;
const LOAD_AMOUNT = 3;

export default function Journal() {
  const { slug } = useParams();
  const [category, setCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  if (slug) {
    return <ArticleView article={journalArticles.find((article) => article.slug === slug)} />;
  }

  const featured = journalArticles.find((article) => article.featured);
  const gridArticles = journalArticles.filter((article) => !article.featured);
  const filteredArticles = category === 'All'
    ? gridArticles
    : gridArticles.filter((article) => article.category === category);
  const visibleArticles = filteredArticles.slice(0, visibleCount);
  const editorPicks = journalArticles.filter((article) => article.editorPick);

  const chooseCategory = (nextCategory) => {
    setCategory(nextCategory);
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>NOMAD Journal · Vol. 08</p>
          <h1>Stories for the curious traveler.</h1>
          <p>Places, people and practical ideas for traveling with more wonder and less hurry.</p>
        </div>
        <div className={styles.heroImages}>
          <img className={styles.heroMain} src={journalVisuals.placeBg} alt="" />
          <img className={styles.heroInset} src={journalVisuals.placeFour} alt="" />
        </div>
      </header>

      <section className={styles.featuredSection} aria-labelledby="featured-heading">
        <div className={styles.sectionLabel}>
          <p id="featured-heading">Featured story</p>
          <span />
        </div>
        <ArticleCard article={featured} large />
      </section>

      <section className={styles.journalSection} aria-labelledby="latest-heading">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.kicker}>From the archive</p>
            <h2 id="latest-heading">Latest stories</h2>
          </div>
          <p>{filteredArticles.length} {filteredArticles.length === 1 ? 'story' : 'stories'}</p>
        </div>
        <div className={styles.filters} aria-label="Filter journal articles">
          {journalCategories.map((item) => (
            <button
              type="button"
              key={item}
              className={category === item ? styles.active : ''}
              aria-pressed={category === item}
              onClick={() => chooseCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        {visibleArticles.length ? (
          <div className={styles.articleGrid}>
            {visibleArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>No stories in this chapter yet.</div>
        )}
        {visibleCount < filteredArticles.length && (
          <button
            className={styles.loadMore}
            type="button"
            onClick={() => setVisibleCount((count) => count + LOAD_AMOUNT)}
          >
            Load more stories
          </button>
        )}
      </section>

      <section className={styles.picks} aria-labelledby="picks-heading">
        <div className={styles.picksHeading}>
          <p className={styles.kicker}>Curated by our editors</p>
          <h2 id="picks-heading">Editor’s picks</h2>
        </div>
        <div className={styles.pickList}>
          {editorPicks.map((article, index) => (
            <Link className={styles.pick} to={`/journal/${article.slug}`} key={article.slug}>
              <span className={styles.pickNumber}>{String(index + 1).padStart(2, '0')}</span>
              <img src={article.image} alt="" loading="lazy" />
              <div>
                <p>{article.category}</p>
                <h3>{article.title}</h3>
              </div>
              <span className={styles.pickArrow} aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
