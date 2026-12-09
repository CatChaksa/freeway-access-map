import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header>
      <Link to="/" className="logo-link">
        <img src="images/logo.svg" alt="" className="logo" width="70" height="70" />
        <span className="brand-text">
          <h1>FreeWay</h1>
          <p className="tagline">Шлях без бар'єрів!</p>
        </span>
      </Link>

      <nav className={isMenuOpen ? 'active' : ''}>
        <ul>
          <li><Link to="/" onClick={toggleMenu}>Головна</Link></li>
          <li><Link to="/places" onClick={toggleMenu}>Місця</Link></li>
          <li><Link to="/map" onClick={toggleMenu}>Карта</Link></li>
          <li><Link to="/add-place" onClick={toggleMenu}>Додати місце</Link></li>
          <li><Link to="/login" onClick={toggleMenu}>Увійти</Link></li>
        </ul>
      </nav>

      <button className="theme-toggle" onClick={toggleTheme} type="button" aria-label="Перемкнути тему">
        <img src="images/icon-moon.png" alt="" className="theme-icon theme-icon--moon" width="20" height="20" />
        <img src="images/icon-sun.png" alt="" className="theme-icon theme-icon--sun" width="20" height="20" />
      </button>

      <button 
        className={`burger-menu ${isMenuOpen ? 'active' : ''}`} 
        onClick={toggleMenu} 
        type="button" 
        aria-label="Відкрити меню"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  );
}

export default Header;