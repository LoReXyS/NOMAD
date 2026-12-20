import styles from './ActivityCard.module.css';
import { imageUrl } from '../../data/tripPlannerData';

export default function ActivityCard({ activity, onRemove }) {
  return (
    <article className={styles.activity}>
      <span className={styles.drag}>⠿</span>
      <img src={imageUrl(activity.image)} alt="" />
      <div className={styles.activityInfo}>
        <h3>{activity.name} {activity.reserved && <em>Reserved</em>}</h3>
        <p>{activity.detail}</p>
      </div>
      <div className={styles.activityPrice}>
        <b>{activity.price}</b>
        <small>{activity.tickets || ''}</small>
      </div>
      <button className={styles.moreBtn} onClick={onRemove} title="Remove activity">⋮</button>
    </article>
  );
}
