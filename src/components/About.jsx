import React, { useEffect, useRef } from 'react';
import './About.css';

const useReveal = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('revealed'); obs.unobserve(el); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
};

const About = () => {
  const imgRef  = useReveal();
  const textRef = useReveal();

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        {/* Section label */}
        <div className="section-label-row">
          <span className="section-eyebrow text-neon">01 — THE MAN</span>
          <h2 className="section-heading">Heritage &amp; Resilience</h2>
        </div>

        <div className="about-grid">
          {/* Image column */}
          <div className="about-image-column reveal-left" ref={imgRef}>
            <div className="about-image-wrapper">
              <img src="/aujla_about_1772535546056.png" alt="Karan Aujla" className="about-img" />
              <div className="img-corner img-corner-tl" />
              <div className="img-corner img-corner-br" />
              <div className="img-shine" />
            </div>
          </div>

          {/* Text column */}
          <div className="about-text-column reveal-right" ref={textRef}>
            <h3 className="about-name">Jaskaran Singh Aujla</h3>
            <p className="about-origin">Born · Jan 18, 1997 · Ghurala, Ludhiana, Punjab</p>

            <div className="stats-row">
              {[
                { val: '5.1M+', lbl: 'Subscribers' },
                { val: 'JUNO', lbl: '2024 Winner' },
                { val: '#3', lbl: 'Billboard CA' },
              ].map(s => (
                <div className="stat-box" key={s.lbl}>
                  <span className="stat-val">{s.val}</span>
                  <span className="stat-lbl">{s.lbl}</span>
                </div>
              ))}
            </div>

            <div className="bio-body">
              <p>Having lost both parents by the age of 14, Karan turned to <strong>poetry and songwriting</strong> as his sanctuary — channelling pain into purpose.</p>
              <p>A fateful meeting with Jassi Gill at a wedding sparked his career when his lyrics for <strong>"Range"</strong> went viral. In 2014 he moved to Vancouver, transforming from lyricist to global recording artist.</p>
              <p>Today he blends Punjabi folk with hard-hitting <strong>Hip-Hop & R&B</strong>, becoming the quintessential voice of the P-Pop generation.</p>
            </div>

            <div className="about-tags">
              {['Singer', 'Rapper', 'Songwriter', 'Composer'].map(t => (
                <span className="about-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
