'use client';

import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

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
    <nav className={`premium-nav ${scrolled ? 'scrolled' : ''}`} id="premium-nav">
      <div className="nav-container">
        <a href="#" className="brand-logo">ZENITH <span>X</span></a>
        
        <ul className="nav-links">
          <li><a href="#overview">Overview</a></li>
          <li><a href="#engineering">Engineering</a></li>
          <li><a href="#tech-specs">Tech Specs</a></li>
        </ul>

        <div className="nav-actions">
          <a href="#pre-order" className="btn-primary">Pre-Order</a>
          <button className="mobile-menu-btn" aria-label="Toggle menu">
            <span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
