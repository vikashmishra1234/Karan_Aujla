import React from 'react';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-glow" />
    <div className="footer-inner">
      <div className="footer-brand">
        <h2 className="footer-logo">KARAN <span className="text-gold">AUJLA</span></h2>
        <p className="footer-sub">GEETAN DI MACHINE</p>
        <p className="footer-quote">"Pain turned into poetry. Poetry turned into legacy."</p>
      </div>

      <div className="footer-links-group">
        <h4 className="footer-group-title">Navigate</h4>
        <a href="#about">About</a>
        <a href="#music">Music</a>
        <a href="#tour">Tour Dates</a>
      </div>

      <div className="footer-links-group">
        <h4 className="footer-group-title">Follow</h4>
        <a href="#" target="_blank" rel="noreferrer">Instagram</a>
        <a href="#" target="_blank" rel="noreferrer">YouTube</a>
        <a href="#" target="_blank" rel="noreferrer">Spotify</a>
        <a href="#" target="_blank" rel="noreferrer">Apple Music</a>
      </div>
    </div>

    <div className="footer-bottom">
      <div className="footer-divider" />
      <p>&copy; {new Date().getFullYear()} Karan Aujla Official · All Rights Reserved</p>
      <p className="footer-credit">P-Pop Culture Tour 2026</p>
    </div>
  </footer>
);

export default Footer;
