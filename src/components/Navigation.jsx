import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navigation.css';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <button 
        className={`nav-trigger ${isOpen ? 'nav-open' : ''}`} 
        onClick={toggleMenu}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={32} /> : <Menu size={32} />}
      </button>

      <div className={`nav-overlay ${isOpen ? 'active' : ''}`}>
        <nav className="nav-menu">
          <a href="#algorithms" className="nav-link" onClick={toggleMenu}>Algorithms</a>
          <a href="#infrastructure" className="nav-link" onClick={toggleMenu}>Infrastructure</a>
          <a href="#manifesto" className="nav-link" onClick={toggleMenu}>Manifesto</a>
          <a href="#careers" className="nav-link" onClick={toggleMenu}>Careers</a>
        </nav>
      </div>
    </>
  );
};

export default Navigation;
