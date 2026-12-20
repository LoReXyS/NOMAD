import img from './imgs/compass.png';
import styles from './Header.module.css';
import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('nomad-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('nomad-theme', theme);
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'dark' ? '#11110f' : '#faf7f1');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.logo}>
            <img src={img} alt="NOMAD Logo" className={styles.img} />
            <h3 className={styles.title}>NOMAD</h3>
          </div>
          <nav className={styles.nav}>
            <ul className={styles.navList}>
              <li className={styles.navItem}>
                <NavLink to="/" className={styles.navLink}>
                  Discover
                </NavLink>
              </li>
              <li className={styles.navItem}>
                <NavLink to="/destinations" className={styles.navLink}>
                  Destinations
                </NavLink>
              </li>
              <li className={styles.navItem}>
                <NavLink to="/stays" className={styles.navLink}>
                  Stays
                </NavLink>
              </li>
              <li className={styles.navItem}>
                <NavLink to="/journal" className={styles.navLink}>
                  Journal
                </NavLink>
              </li>
              <li className={styles.navItem}>
                <NavLink to="/trip-planner" className={styles.navLink}>
                  Trip Planner
                </NavLink>
              </li>
            </ul>
          </nav>
          <div className={styles.userActions}>
            <button
              className={styles.themeButton}
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
            </button>
            {user ? (
              <>
                <span className={styles.userName}>{user.name}</span>
                <button className={styles.a} type="button" onClick={logout}>Log out</button>
              </>
            ) : (
              <NavLink to="/login" className={styles.a}>Sign In</NavLink>
            )}
            <NavLink to="/trip-planner" className={styles.btn}>Plan a Trip</NavLink>
          </div>
        </div>
      </div>
    </header>
  );
}
