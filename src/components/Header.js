import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <div className="header">
        <Link to="/" className="header_logo" onClick={closeMenu}>
          liam hartley
        </Link>
        
        <div className="navigation">
          <Link to="/about">about</Link>
          <Link to="/writing">writing</Link>
          <a href="https://www.systematicsports.co.uk" target="_blank" rel="noopener noreferrer">systematic</a>
        </div>

        <div className={`burger_menu ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <div className="burger_line"></div>
          <div className="burger_line"></div>
          <div className="burger_line"></div>
        </div>
      </div>

      <div className={`mobile_navigation ${isMenuOpen ? 'active' : ''}`}>
        <Link to="/about" onClick={closeMenu}>about</Link>
        <Link to="/writing" onClick={closeMenu}>writing</Link>
        <a href="https://www.systematicsports.co.uk" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>systematic</a>
      </div>
    </>
  );
}

export default Header;
