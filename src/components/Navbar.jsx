import React, { useEffect, useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#" className="navbar-logo">
        <span className="logo-karan">KARAN</span>
        <span className="logo-aujla text-gold">AUJLA</span>
      </a>
      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a href="#music" onClick={() => setMenuOpen(false)}>Music</a></li>
        <li><a href="#tour" onClick={() => setMenuOpen(false)}>Tour</a></li>
        <li>
          <a href="#tour" className="nav-cta" onClick={() => setMenuOpen(false)}>
            Get Tickets
          </a>
        </li>
      </ul>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </nav>
  );
};

export default Navbar;
