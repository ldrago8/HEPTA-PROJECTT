import React, { useState } from 'react';
import './Menu.css';
import { Link } from 'react-router-dom';

const Menu = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    if (next) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  };

  return (
    <div>
      <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={toggleMenu} aria-label="Menu">
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>

      {menuOpen && (
        <div className="full-screen-menu show">
          <nav>
            <Link to="/" onClick={toggleMenu}>Home</Link>
            <Link to="/Hotels" onClick={toggleMenu}>Hotels</Link>
            <Link to="/Aboutus" onClick={toggleMenu}>About Us</Link>
            <Link to="/Gallery" onClick={toggleMenu}>Gallery</Link>
            <Link to="/News" onClick={toggleMenu}>News</Link>
            <Link to="/Contact" onClick={toggleMenu}>Contact</Link>
          </nav>
        </div>
      )}
    </div>
  );
};

export default Menu;
