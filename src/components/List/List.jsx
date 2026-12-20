import styles from './List.module.css';

import img1 from './Imgs/Miradouro.png';
import img2 from './Imgs/Time.png';
import img3 from './Imgs/Mosteiro.png';
import img4 from './Imgs/Rua.png';

export default function List() {
  const places = [
    {
      id: 1,
      image: img1,
      alt: 'Miradouro da Senhora do Monte',
      category: 'VIEWPOINT · GRAÇA',
      title: 'Miradouro da Senhora do Monte',
      description:
        'The highest of the seven hills. Arrive twenty minutes before sunset with a plastic cup of vinho verde.',
      rating: '4.8',
      distance: '25 min from centre',
    },
    {
      id: 2,
      image: img3,
      alt: 'Mosteiro dos Jerónimos',
      category: 'ARCHITECTURE · BELÉM',
      title: 'Mosteiro dos Jerónimos',
      description:
        'Manueline stonework so intricate the cloister looks carved from lace. Book the 09:30 slot online.',
      rating: '4.9',
      distance: '30 min from centre',
    },
    {
      id: 3,
      image: img2,
      alt: 'Time Out Market',
      category: 'FOOD HALL · CAIS DO SODRÉ',
      title: 'Time Out Market',
      description:
        'Twenty-six kitchens under one iron roof. Come at 15:00 to skip both the lunch and dinner crush.',
      rating: '4.6',
      distance: '12 min from centre',
    },
    {
      id: 4,
      image: img4,
      alt: 'Rua da Regueira at dusk',
      category: 'NEIGHBOURHOOD · ALFAMA',
      title: 'Rua da Regueira at dusk',
      description:
        "No map needed: follow the guitar. Fado drifts out of doorways from nine o'clock onwards.",
      rating: '4.7',
      distance: '5 min from centre',
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.txt_div}>
          <div className={styles.text_content}>
            <h2 className={styles.title}>Curated places & experiences</h2>

            <p className={styles.paragraph}>
              Forty-two things our Lisbon editors actually do — no queues, no
              tourist traps, nothing we would not repeat.
            </p>
          </div>

          <a className={styles.link} href="#full-list">
            Open the full list <span>→</span>
          </a>
        </div>

        <ul className={styles.list}>
          {places.map((place) => (
            <li className={styles.item} key={place.id}>
              <img src={place.image} alt={place.alt} className={styles.img} />

              <div className={styles.txt_li}>
                <span className={styles.span}>
                  <p className={styles.p_item}>{place.category}</p>

                  <h3 className={styles.title_item}>{place.title}</h3>
                </span>

                <p className={styles.paragraph_item}>{place.description}</p>

                <p className={styles.minets}>
                  <span className={styles.star}>☆</span>
                  {place.rating} · {place.distance}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
