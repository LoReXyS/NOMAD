import { useState } from 'react';
import styles from './Reservations.module.css';

const initialBookings = [
  ['Memmo Alfama', '12 – 15 June · double room, river view', '€620', 'Confirmed'],
  ['Clube de Fado', '14 June, 19:30 · table for 2, terrace', '€90', 'Confirmed'],
  ['Sintra train', '15 June, 09:11 · Rossio to Sintra', '€9.40', 'Pending'],
];

export default function Reservations() {
  const [bookings, setBookings] = useState(initialBookings);

  const confirmPending = () => {
    setBookings((old) => old.map((booking) =>
      booking[3] === 'Pending' ? [...booking.slice(0, 3), 'Confirmed'] : booking,
    ));
  };

  return (
    <section className={styles.reservations} id="reservations">
      <div className={styles.reservationHeading}>
        <h2>Reservations</h2>
        <button onClick={confirmPending}>Manage bookings →</button>
      </div>
      {bookings.map((booking) => (
        <div className={styles.bookingRow} key={booking[0]}>
          <b>{booking[0]}</b>
          <span>{booking[1]}</span>
          <strong>{booking[2]}</strong>
          <em className={booking[3] === 'Pending' ? styles.pending : ''}>{booking[3]}</em>
        </div>
      ))}
    </section>
  );
}
