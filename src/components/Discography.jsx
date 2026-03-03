import React, { useEffect, useRef } from 'react';
import './Discography.css';

const releases = [
  { type: 'Studio Album', title: 'P-Pop Culture', year: '2025',  highlight: '#3 on Billboard Canadian Charts', img: '/aujla_album1_1772535563582.png', badge: '🔥 Latest' },
  { type: 'Collab LP',    title: 'Street Dreams',  year: '2024',  highlight: 'With Mumbai Rapper DIVINE',       img: '/aujla_album2_1772535587529.png' },
  { type: 'Studio Album', title: 'Making Memories',year: '2023',  highlight: 'Platinum-certified in Canada',    img: '/aujla_album3_1772535605319.png' },
  { type: 'Extended Play',title: 'Four Me',         year: '2024',  highlight: 'Features "Antidote" & more',     img: '/aujla_about_1772535546056.png' },
];

const Discography = () => {
  const rowRefs = useRef([]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('card-revealed'); obs.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    rowRefs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="music" className="disc-section">
      <div className="section-container">
        <div className="section-label-row">
          <span className="section-eyebrow text-neon">02 — DISCOGRAPHY</span>
          <h2 className="section-heading">Key Releases</h2>
        </div>

        <div className="disc-grid">
          {releases.map((r, i) => (
            <div
              className="disc-card"
              key={i}
              ref={el => rowRefs.current[i] = el}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {r.badge && <span className="disc-badge">{r.badge}</span>}
              <div className="disc-img-wrap">
                <img src={r.img} alt={r.title} className="disc-img" />
                <div className="disc-img-overlay">
                  <button className="disc-play">▶</button>
                </div>
              </div>
              <div className="disc-info">
                <span className="disc-type">{r.type}</span>
                <h3 className="disc-title">{r.title}</h3>
                <div className="disc-footer">
                  <span className="disc-year">{r.year}</span>
                  <span className="disc-highlight">{r.highlight}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global single highlight */}
        <div className="global-track">
          <div className="gt-left">
            <span className="gt-tag text-neon">GLOBAL SINGLE</span>
            <h3 className="gt-title">"Tauba Tauba" <span className="gt-year">2024</span></h3>
            <p className="gt-desc">Viral Bollywood debut · Featured in <em>Bad Newz</em> · #1 Billboard India</p>
          </div>
          <div className="gt-right">
            <div className="gt-waves">
              {[...Array(8)].map((_,i) => (
                <div key={i} className="gt-bar" style={{ animationDelay: `${i * 0.12}s`, height: `${18 + Math.random() * 26}px` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Discography;
