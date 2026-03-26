'use client';

import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  return (
    <nav className={`premium-nav ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`} id="premium-nav">
      <div className="nav-container">
        <a href="#" className="brand-logo">ZENITH <span>X</span></a>
        
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><a href="#overview" onClick={() => setMenuOpen(false)}>Overview</a></li>
          <li><a href="#engineering" onClick={() => setMenuOpen(false)}>Engineering</a></li>
          <li><a href="#tech-specs" onClick={() => setMenuOpen(false)}>Tech Specs</a></li>
        </ul>

        <div className="nav-actions">
          <a href="#pre-order" className="btn-primary">Pre-Order</a>
          <button 
            className={`mobile-menu-btn ${menuOpen ? 'active' : ''}`} 
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
