import styles from './StayFilters.module.css';

export default function StayFilters({
  price, setPrice, type, setType, neighborhood, setNeighborhood,
  amenities, setAmenities, clearFilters, saved, setSaved,
}) {
  const toggleAmenity = (item) => {
    setAmenities((current) => current.includes(item)
      ? current.filter((value) => value !== item)
      : [...current, item]);
  };

  return (
    <div className={styles.filters}>
      <div className={styles.mainFilters}>
        <label className={styles.filterItem}>
          <span>Price</span>
          <select value={price} onChange={(event) => setPrice(event.target.value)}>
            <option>All prices</option><option>€80 – €300</option><option>Under €250</option>
          </select>
        </label>
        <label className={styles.filterItem}>
          <span>Type</span>
          <select value={type} onChange={(event) => setType(event.target.value)}>
            <option>All types</option><option>Boutique</option><option>Luxury</option><option>Apartment</option>
          </select>
        </label>
        <label className={styles.filterItem}>
          <span>Neighborhood</span>
          <select value={neighborhood} onChange={(event) => setNeighborhood(event.target.value)}>
            <option>All areas</option><option>Alfama</option><option>Chiado</option><option>Bairro Alto</option><option>Príncipe Real</option>
          </select>
        </label>
        <div className={styles.amenities}>
          <span>Amenities</span>
          <details className={styles.amenitiesMenu}>
            <summary>{amenities.length ? `${amenities.length} selected` : 'Select'} <span>⌄</span></summary>
            <div className={styles.dropdown}>
              {['Rooftop', 'Free cancellation'].map((item) => (
                <label key={item}>
                  <input type="checkbox" checked={amenities.includes(item)} onChange={() => toggleAmenity(item)} />
                  {item}
                </label>
              ))}
            </div>
          </details>
        </div>
        <div className={styles.filterRight}>
          <span>128 stays</span>
          <button onClick={() => setSaved(!saved)}>{saved ? '✓ Search saved' : 'Save search'} <span>♧</span></button>
        </div>
      </div>
      <div className={styles.activeFilters}>
        {amenities.map((item) => <button className={styles.tag} key={item} onClick={() => toggleAmenity(item)}>{item} ×</button>)}
        {price !== 'All prices' && <button className={styles.tag} onClick={() => setPrice('All prices')}>{price} ×</button>}
        {type !== 'All types' && <button className={styles.tag} onClick={() => setType('All types')}>{type} ×</button>}
        {neighborhood !== 'All areas' && <button className={styles.tag} onClick={() => setNeighborhood('All areas')}>{neighborhood} ×</button>}
        <button className={styles.clear} onClick={clearFilters}>Clear all filters</button>
        <span className={styles.note}>· Prices include taxes and fees</span>
      </div>
    </div>
  );
}
