import { useMemo, useState } from 'react';
import styles from './Stays.module.css';
import StayFilters from '../../components/StayFilters/StayFilters';
import StayCard from '../../components/StayCard/StayCard';
import StayMap from '../../components/StayMap/StayMap';
import NeighborhoodGuide from '../../components/NeighborhoodGuide/NeighborhoodGuide';

const staysData = [
  {
    id: 1,
    name: 'Memmo Alfama',
    neighborhood: 'Alfama',
    guests: '2 guests',
    room: '1 bedroom',
    rating: 4.9,
    price: 210,
    type: 'Boutique',
    amenities: ['Rooftop', 'Free cancellation'],
    image:
      'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1000&q=85',
    features: 'Rooftop pool, river view',
    lat: 29,
    left: 35,
  },
  {
    id: 2,
    name: 'Casa do Rio, Chiado',
    neighborhood: 'Chiado',
    guests: '2 guests',
    room: 'studio',
    rating: 4.8,
    price: 168,
    type: 'Boutique',
    amenities: ['Free cancellation'],
    image:
      'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85',
    features: 'Balcony, breakfast included',
    lat: 25,
    left: 70,
  },
  {
    id: 3,
    name: 'The Lumiares',
    neighborhood: 'Bairro Alto',
    guests: '2 guests',
    room: 'suite',
    rating: 4.7,
    price: 245,
    type: 'Luxury',
    amenities: ['Rooftop'],
    image:
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1000&q=85',
    features: 'Spa, rooftop bar',
    lat: 56,
    left: 25,
  },
  {
    id: 4,
    name: 'Palácio Belmonte',
    neighborhood: 'Alfama',
    guests: '2 guests',
    room: 'suite',
    rating: 4.9,
    price: 320,
    type: 'Luxury',
    amenities: ['Rooftop', 'Free cancellation'],
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&q=85',
    features: 'Garden, castle views',
    lat: 61,
    left: 75,
  },
  {
    id: 5,
    name: 'Casa Amora',
    neighborhood: 'Príncipe Real',
    guests: '2 guests',
    room: 'double room',
    rating: 4.8,
    price: 195,
    type: 'Boutique',
    amenities: ['Free cancellation'],
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000&q=85',
    features: 'Garden, quiet location',
    lat: 42,
    left: 52,
  },
  {
    id: 6,
    name: 'The Vintage Lisbon',
    neighborhood: 'Príncipe Real',
    guests: '2 guests',
    room: 'deluxe room',
    rating: 4.9,
    price: 280,
    type: 'Luxury',
    amenities: ['Rooftop'],
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000&q=85',
    features: 'Rooftop bar, city views',
    lat: 73,
    left: 48,
  },
  {
    id: 7,
    name: 'Alfama Terrace',
    neighborhood: 'Alfama',
    guests: '2 guests',
    room: 'apartment',
    rating: 4.6,
    price: 145,
    type: 'Apartment',
    amenities: ['Free cancellation'],
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=85',
    features: 'Private terrace, city view',
    lat: 17,
    left: 48,
  },
  {
    id: 8,
    name: 'Chiado House',
    neighborhood: 'Chiado',
    guests: '2 guests',
    room: 'studio',
    rating: 4.8,
    price: 178,
    type: 'Apartment',
    amenities: ['Rooftop'],
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85',
    features: 'Modern interior, central location',
    lat: 80,
    left: 22,
  },
];

export default function Stays() {
  const [price, setPrice] = useState('All prices');
  const [type, setType] = useState('All types');
  const [neighborhood, setNeighborhood] = useState('All areas');
  const [amenities, setAmenities] = useState([]);
  const [sort, setSort] = useState('Recommended');
  const [view, setView] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(4);
  const [saved, setSaved] = useState(false);

  const filteredStays = useMemo(() => {
    const result = staysData.filter((stay) => {
      const priceMatch =
        price === 'All prices' ||
        (price === '€80 – €300' && stay.price >= 80 && stay.price <= 300) ||
        (price === 'Under €250' && stay.price < 250);
      const typeMatch = type === 'All types' || stay.type === type;
      const areaMatch =
        neighborhood === 'All areas' || stay.neighborhood === neighborhood;
      const amenitiesMatch = amenities.every((item) =>
        stay.amenities.includes(item)
      );
      return priceMatch && typeMatch && areaMatch && amenitiesMatch;
    });

    if (sort === 'Lowest price') result.sort((a, b) => a.price - b.price);
    if (sort === 'Highest price') result.sort((a, b) => b.price - a.price);
    if (sort === 'Highest rated') result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [price, type, neighborhood, amenities, sort]);

  const clearFilters = () => {
    setPrice('All prices');
    setType('All types');
    setNeighborhood('All areas');
    setAmenities([]);
    setVisibleCount(4);
  };

  const changeFilter = (setter, value) => {
    setter(value);
    setVisibleCount(4);
  };

  return (
    <main className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>PORTUGAL · LISBON</p>
            <h1 className={styles.title}>Stays in Lisbon</h1>
            <p className={styles.subtitle}>
              {filteredStays.length} curated places to stay · 12 – 18 June · 2
              adults · 6 nights
            </p>
          </div>
          <div className={styles.headingActions}>
            <label className={styles.sortLabel}>
              <span className={styles.srOnly}>Sort stays</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option>Recommended</option>
                <option>Lowest price</option>
                <option>Highest price</option>
                <option>Highest rated</option>
              </select>
            </label>
            <div className={styles.viewSwitch} aria-label="Layout">
              <button
                className={view === 'grid' ? styles.activeView : ''}
                onClick={() => setView('grid')}
              >
                ▦ Grid
              </button>
              <button
                className={view === 'split' ? styles.activeView : ''}
                onClick={() => setView('split')}
              >
                ◫ Split
              </button>
            </div>
          </div>
        </div>

        <StayFilters
          price={price}
          setPrice={(value) => changeFilter(setPrice, value)}
          type={type}
          setType={(value) => changeFilter(setType, value)}
          neighborhood={neighborhood}
          setNeighborhood={(value) => changeFilter(setNeighborhood, value)}
          amenities={amenities}
          setAmenities={(value) => {
            setAmenities(value);
            setVisibleCount(4);
          }}
          clearFilters={clearFilters}
          saved={saved}
          setSaved={setSaved}
        />

        <div
          className={`${styles.content} ${view === 'split' ? styles.split : ''}`}
        >
          <section className={styles.results}>
            <div className={styles.resultsInfo}>
              <p>
                Showing 1–{Math.min(visibleCount, filteredStays.length)} of{' '}
                {filteredStays.length} stays
              </p>
              <span>Curated by Nomad editors</span>
            </div>

            {filteredStays.length ? (
              <div className={styles.cards}>
                {filteredStays.slice(0, visibleCount).map((stay) => (
                  <StayCard key={stay.id} stay={stay} />
                ))}
              </div>
            ) : (
              <div className={styles.empty}>
                <h2>No stays found</h2>
                <p>Try removing a filter or choosing another neighbourhood.</p>
                <button onClick={clearFilters}>Clear all filters</button>
              </div>
            )}

            {visibleCount < filteredStays.length && (
              <button
                className={styles.moreButton}
                onClick={() => setVisibleCount((count) => count + 4)}
              >
                Show more stays <span>↓</span>
              </button>
            )}

            <NeighborhoodGuide />
          </section>

          <aside className={styles.mapColumn}>
            <StayMap stays={filteredStays} />
          </aside>
        </div>
      </div>
    </main>
  );
}
