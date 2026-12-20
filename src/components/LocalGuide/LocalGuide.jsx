import { useState } from 'react';
import styles from './LocalGuide.module.css';
import img from './Imgs/Thelocalguide.png';

export default function LocalGuide() {
  const [saved, setSaved] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [showDays, setShowDays] = useState(false);

  const days = [
    {
      number: '01',
      title: 'Alfama on foot',
      description: 'Castelo, Miradouro da Graça, fado at 21:00',
      distance: '6.2 km',
    },
    {
      number: '02',
      title: 'Belém & the river',
      description: 'Monastery at 09:30, pastéis, ferry home',
      distance: '8.4 km',
    },
    {
      number: '03',
      title: 'Sintra day trip',
      description: 'Train 09:11 · Regaleira, Pena, back by 19:00',
      distance: '5.1 km',
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* LEFT SIDE */}
        <div className={styles.guide}>
          <img
            src={img}
            alt="The local guide to Lisbon"
            className={styles.image}
          />

          <div className={styles.guide_content}>
            <span className={styles.category}>THE LOCAL GUIDE</span>

            <h2 className={styles.guide_title}>Lisbon, beyond the usual.</h2>

            <p className={styles.guide_text}>
              A slower way to discover the city. Hidden corners, local
              favourites and little moments worth staying for.
            </p>

            <div className={styles.guide_bottom}>
              <div className={styles.author}>
                <span className={styles.author_initials}>MO</span>
                <span>Made by local editors</span>
              </div>

              <a href="#itinerary" className={styles.read_link}>
                Read the guide <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className={styles.itinerary} id="itinerary">
          <button
            className={`${styles.bookmark} ${
              bookmarked ? styles.bookmarked : ''
            }`}
            onClick={() => setBookmarked(!bookmarked)}
            aria-label="Bookmark itinerary"
            title="Bookmark itinerary"
          >
            {bookmarked ? '♥' : '♧'}
          </button>

          <span className={styles.itinerary_category}>ITINERARY</span>

          <h2 className={styles.itinerary_title}>
            Three days in Lisbon, slowly
          </h2>

          <p className={styles.itinerary_subtitle}>
            42 km walked · nine stops · fits one long weekend
          </p>

          <div className={styles.days}>
            {days.map((day) => (
              <div className={styles.day} key={day.number}>
                <span className={styles.day_number}>{day.number}</span>

                <div className={styles.day_content}>
                  <h3>{day.title}</h3>
                  <p>{day.description}</p>
                </div>

                <span className={styles.distance}>{day.distance}</span>
              </div>
            ))}
          </div>

          {showDays && (
            <div className={styles.extra_days}>
              <p>
                <strong>Day 01:</strong> Explore Alfama, visit the castle and
                enjoy an evening of traditional Fado.
              </p>
              <p>
                <strong>Day 02:</strong> Discover Belém, its architecture and
                riverside cafés.
              </p>
              <p>
                <strong>Day 03:</strong> Take a train to Sintra and explore its
                beautiful palaces.
              </p>
            </div>
          )}

          <div className={styles.actions}>
            <button
              className={styles.save_button}
              onClick={() => setSaved(!saved)}
            >
              {saved ? '✓ Itinerary saved' : 'Save this itinerary'}
            </button>

            <button
              className={styles.preview_button}
              onClick={() => setShowDays(!showDays)}
            >
              {showDays ? 'Hide details' : 'Preview day by day'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
