import Destinations from '../../components/Destinations/Destinations';
import Info from '../../components/Info/Info';
import Main from '../../components/Main/Main';
import Places from '../../components/Places/Places';
import Plan from '../../components/Plan/Plan';
import styles from './Home.module.css';
export default function Home() {
  return (
    <>
      <section>
        <div className={styles.container}>
          <Main />
          <Destinations />
          <Places />
          <Plan />
          <Info />
        </div>
      </section>
    </>
  );
}
