import { useState } from 'react';
import styles from './Plan.module.css';

const initialDays = [
  [
    {
      id: 1,
      time: '09:00',
      name: 'Castelo de São Jorge',
      category: 'Sightseeing',
      duration: '1 h 30',
      price: 15,
      image:
        'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=100&h=100&fit=crop',
    },
    {
      id: 2,
      time: '11:00',
      name: 'Coffee, Fábrica do Café',
      category: 'Food',
      duration: '45 min',
      walk: 8,
      price: 6,
      image:
        'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=100&h=100&fit=crop',
    },
    {
      id: 3,
      time: '13:00',
      name: 'Lunch, Time Out Market',
      category: 'Food',
      duration: '1 h 30',
      walk: 12,
      price: 28,
      image:
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100&h=100&fit=crop',
    },
    {
      id: 4,
      time: '15:30',
      name: 'Miradouro da Senhora do Monte',
      category: 'Viewpoint',
      duration: '1 h',
      walk: 14,
      price: 0,
      image:
        'https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=100&h=100&fit=crop',
    },
  ],
  [],
  [],
  [],
  [],
  [],
];

const budgetLimit = 2400;

export default function Plan() {
  const [days, setDays] = useState(initialDays);
  const [activeDay, setActiveDay] = useState(0);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newActivity, setNewActivity] = useState({
    time: '17:00',
    name: '',
    category: 'Activity',
    duration: '1 h',
    price: '',
  });

  const activities = days[activeDay];

  const totalBudget = days
    .flat()
    .reduce((sum, activity) => sum + activity.price, 0);

  const progress = Math.min((totalBudget / budgetLimit) * 100, 100);

  const updateDays = (updatedActivities) => {
    setDays((prev) =>
      prev.map((day, index) => (index === activeDay ? updatedActivities : day))
    );
  };

  const addActivity = (e) => {
    e.preventDefault();

    if (!newActivity.name.trim()) return;

    updateDays([
      ...activities,
      {
        ...newActivity,
        id: Date.now(),
        price: Number(newActivity.price) || 0,
        image:
          'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=100&h=100&fit=crop',
      },
    ]);

    setNewActivity({
      time: '17:00',
      name: '',
      category: 'Activity',
      duration: '1 h',
      price: '',
    });

    setShowForm(false);
  };

  const deleteActivity = (id) => {
    updateDays(activities.filter((activity) => activity.id !== id));
    setSelectedActivity(null);
  };

  const moveActivity = (index, direction) => {
    const updated = [...activities];
    const target = index + direction;

    if (target < 0 || target >= updated.length) return;

    [updated[index], updated[target]] = [updated[target], updated[index]];

    updateDays(updated);
  };

  const loadSample = () => {
    setDays(initialDays);
    setActiveDay(0);
    setSelectedActivity(null);
  };

  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <div className={styles.left}>
          <span className={styles.subtitle}>TRIP PLANNER</span>

          <h2 className={styles.title}>Plan six days in twenty minutes.</h2>

          <p className={styles.description}>
            Drop saved places into a day, and Nomad checks walking times,
            opening hours and what it all costs — as you build it.
          </p>

          <ul className={styles.features}>
            <li>Drag saved places straight into a day</li>
            <li>Live budget, walking times and opening hours</li>
            <li>Share with whoever you are travelling with</li>
          </ul>

          <div className={styles.buttons}>
            <button
              className={styles.primaryButton}
              onClick={() => setShowForm(true)}
            >
              Open the planner <span>→</span>
            </button>

            <button className={styles.secondaryButton} onClick={loadSample}>
              See a sample trip <span>→</span>
            </button>
          </div>
        </div>

        <div className={styles.planner}>
          <div className={styles.plannerHeader}>
            <h3>Lisbon · 6 days</h3>
            <span>DAY {activeDay + 1} OF 6</span>
          </div>

          <div className={styles.days}>
            {days.map((_, index) => (
              <button
                key={index}
                className={`${styles.dayButton} ${
                  activeDay === index ? styles.activeDay : ''
                }`}
                onClick={() => {
                  setActiveDay(index);
                  setSelectedActivity(null);
                }}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <div className={styles.activities}>
            {activities.map((activity, index) => (
              <div
                key={activity.id}
                className={`${styles.activity} ${
                  selectedActivity === activity.id
                    ? styles.selectedActivity
                    : ''
                }`}
                onClick={() =>
                  setSelectedActivity(
                    selectedActivity === activity.id ? null : activity.id
                  )
                }
              >
                <div className={styles.activityTime}>
                  <span>::</span>
                  {activity.time}
                </div>

                <img
                  src={activity.image}
                  alt={activity.name}
                  className={styles.activityImage}
                />

                <div className={styles.activityInfo}>
                  <h4>{activity.name}</h4>
                  <p>
                    {activity.category} · {activity.duration}
                    {activity.walk ? ` · walk ${activity.walk}` : ''}
                  </p>
                </div>

                <span className={styles.price}>
                  {activity.price === 0 ? 'Free' : `€${activity.price}`}
                </span>

                {selectedActivity === activity.id && (
                  <div className={styles.activityActions}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        moveActivity(index, -1);
                      }}
                      title="Move up"
                    >
                      ↑
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        moveActivity(index, 1);
                      }}
                      title="Move down"
                    >
                      ↓
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteActivity(activity.id);
                      }}
                      title="Delete activity"
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {showForm ? (
            <form className={styles.addForm} onSubmit={addActivity}>
              <input
                type="time"
                value={newActivity.time}
                onChange={(e) =>
                  setNewActivity({ ...newActivity, time: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Activity name"
                value={newActivity.name}
                onChange={(e) =>
                  setNewActivity({ ...newActivity, name: e.target.value })
                }
                required
              />

              <input
                type="number"
                placeholder="Price (€)"
                min="0"
                value={newActivity.price}
                onChange={(e) =>
                  setNewActivity({ ...newActivity, price: e.target.value })
                }
              />

              <button type="submit">Add</button>
              <button type="button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </form>
          ) : (
            <button
              className={styles.addButton}
              onClick={() => setShowForm(true)}
            >
              + &nbsp; Add an activity, note or reservation
            </button>
          )}

          <div className={styles.budget}>
            <span>Budget</span>

            <div className={styles.progress}>
              <div
                className={styles.progressFill}
                style={{ width: `${progress}%` }}
              />
            </div>

            <strong>€{totalBudget.toLocaleString('en-US')} of €2,400</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
