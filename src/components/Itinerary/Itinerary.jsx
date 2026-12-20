import { useState } from 'react';
import styles from './Itinerary.module.css';
import { days, initialActivities } from '../../data/tripPlannerData';
import ActivityCard from '../ActivityCard/ActivityCard';

export default function Itinerary({ selectedDay, setSelectedDay }) {
  const [activities, setActivities] = useState(initialActivities);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [autoPlan, setAutoPlan] = useState(true);
  const current = days[selectedDay - 1];
  const list = activities[selectedDay] || [];
  const total = list.reduce((sum, item) => sum + (Number(item.price.replace(/[^\d.]/g, '')) || 0), 0);

  const addActivity = (event) => {
    event.preventDefault();
    if (!newName.trim()) return;
    setActivities((old) => ({
      ...old,
      [selectedDay]: [...(old[selectedDay] || []), {
        time: '21:30',
        name: newName.trim(),
        detail: 'Added to your itinerary · edit details anytime',
        price: 'TBD',
        image: 'photo-1517248135467-4c7edcad34c4',
      }],
    }));
    setNewName('');
    setShowAdd(false);
  };

  const removeActivity = (index) => {
    setActivities((old) => ({
      ...old,
      [selectedDay]: old[selectedDay].filter((_, i) => i !== index),
    }));
  };

  return (
    <section className={styles.itinerary}>
      <div className={styles.sectionHeading}>
        <h2>Itinerary</h2>
        <div>
          <span>6 days · 14 activities</span>
          <button onClick={() => setAutoPlan((value) => !value)}>
            {autoPlan ? 'Auto-plan the rest' : 'Auto-plan paused'}
          </button>
        </div>
      </div>

      <div className={styles.dayTabs}>
        {days.map((day) => (
          <button key={day.id} className={selectedDay === day.id ? styles.activeDay : ''} onClick={() => setSelectedDay(day.id)}>
            <span>{day.label}</span><b>{day.date}</b>
          </button>
        ))}
      </div>

      <div className={styles.dayHeading}>
        <div><h2>{current.title}</h2><p>{current.area}</p></div>
        <span className={styles.weather}>☼ {current.weather}</span>
      </div>

      <div className={styles.activityList}>
        {list.map((activity, index) => (
          <div className={styles.timelineRow} key={`${activity.name}-${index}`}>
            <time>{activity.time}</time>
            <ActivityCard activity={activity} onRemove={() => removeActivity(index)} />
          </div>
        ))}
        <div className={styles.timelineRow}>
          <time>21:30</time>
          <button className={styles.addActivity} onClick={() => setShowAdd((value) => !value)}>＋ Add an activity, note or reservation</button>
        </div>
      </div>

      {showAdd && (
        <form className={styles.addForm} onSubmit={addActivity}>
          <input value={newName} onChange={(event) => setNewName(event.target.value)} placeholder="Activity name..." autoFocus />
          <button type="submit">Add</button>
        </form>
      )}

      <div className={styles.dayTotal}>
        <b>Day {selectedDay} total €{total.toFixed(0)}</b>
        <span>{list.length * 45} min planned · {selectedDay === 3 ? '9.4 km' : '4.8 km'}</span>
        <strong>Within budget</strong>
      </div>

      <div className={styles.note}>
        <div><span>◷</span><b>Nomad checked your day</b><small>2 notes</small></div>
        <p>Castelo tickets are timed for 09:00 — leave the apartment by 08:35 to make the gate. Clube de Fado is a 12-minute downhill walk; book a table on the terrace if it is warm.</p>
      </div>
    </section>
  );
}
