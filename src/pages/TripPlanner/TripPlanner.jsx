import { useState } from 'react';
import styles from './TripPlanner.module.css';
import TripOverview from '../../components/TripOverview/TripOverview';
import Itinerary from '../../components/Itinerary/Itinerary';
import SavedPlaces from '../../components/SavedPlaces/SavedPlaces';
import Reservations from '../../components/Reservations/Reservations';

export default function TripPlanner() {
  const [selectedDay, setSelectedDay] = useState(3);
  const [notice, setNotice] = useState('');

  const shareTrip = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setNotice('Trip link copied');
    } catch {
      setNotice('Copy this page link from your browser');
    }
    window.setTimeout(() => setNotice(''), 2500);
  };

  return (
    <main className={styles.page}>
      <div className={styles.tripBar}>
        <div>
          <span className={styles.eyebrow}>My trip</span>
          <small>Autosaved 2 min ago · visible to 2 travelers</small>
          <h1>Lisbon &amp; Sintra, six days</h1>
        </div>
        <div className={styles.actions}>
          <button onClick={shareTrip}>Share ♧</button>
          <button onClick={() => window.print()}>Export PDF</button>
          <button
            className={styles.darkButton}
            onClick={() =>
              document
                .getElementById('reservations')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Book stays →
          </button>
        </div>
      </div>

      {notice && <div className={styles.toast}>{notice}</div>}

      <div className={styles.layout}>
        <TripOverview />
        <Itinerary selectedDay={selectedDay} setSelectedDay={setSelectedDay} />
        <SavedPlaces />
      </div>

      <Reservations />
    </main>
  );
}
