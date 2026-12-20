import Lisbon from '../../components/Lisbon/Lisbon';
import List from '../../components/List/List';
import Stay from '../../components/Stay/Stay';
import LocalGuide from '../../components/LocalGuide/LocalGuide';
import styles from './Destinations.module.css';
export default function Destinations() {
  return (
    <>
      <section>
        <div className={styles.container}>
          <Lisbon />
          <Stay />
          <List />
          <LocalGuide />
        </div>
      </section>
    </>
  );
}
