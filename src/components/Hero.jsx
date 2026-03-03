import React, { useEffect, useRef, useState } from 'react';

/* ─────────────────────────────────────────────
   HERO — Karan Aujla  |  Cinematic / Action-Poster Redesign
   Aesthetic: IMAX blockbuster · Blade Runner grit · Gold & Infrared
───────────────────────────────────────────────*/

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@300;400;600;700;900&family=Barlow:ital,wght@0,300;0,400;1,300&display=swap');

  :root {
    --gold:       #D4AF37;
    --gold-light: #F5D76E;
    --gold-dark:  #9C7A10;
    --red:        #C0392B;
    --cyan:       #00F0FF;
    --white:      #F4F0E8;
    --off-white:  #BDB8A8;
    --dark:       #050404;
    --font-display: 'Bebas Neue', sans-serif;
    --font-body:    'Barlow Condensed', sans-serif;
    --font-serif:   'Barlow', sans-serif;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .hero {
    position: relative;
    width: 100%;
    height: 100vh;
    min-height: 700px;
    overflow: hidden;
    background: var(--dark);
    font-family: var(--font-body);
    color: var(--white);
  }

  /* ── Canvas particles ── */
  .hero__canvas {
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
  }

  /* ── Karan Aujla BG — official album art as atmospheric backdrop ── */
  .hero__bg {
    position: absolute;
    inset: -10% 0 -10% 0;
    background:
      url('https://www.karanaujlamusic.com/images/mf-gabhru-cover.jpg')
      center top/cover no-repeat,
      url('https://images.unsplash.com/photo-1540039155733-5bb30b4f84e9?w=1800&q=80')
      center/cover no-repeat;
    filter: brightness(0.25) saturate(1.5) sepia(0.2);
    z-index: 1;
    will-change: transform;
  }

  /* Karan portrait pinned right — revealed through gradient */
  .hero__portrait {
    position: absolute;
    top: 0;
    right: 0;
    width: 58%;
    height: 100%;
    z-index: 2;
    pointer-events: none;
  }
  .hero__portrait img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    filter: brightness(0.55) contrast(1.1) saturate(1.2);
    display: block;
  }
  /* Gradient mask over portrait so it blends left */
  .hero__portrait::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      rgba(5,4,4,1)   0%,
      rgba(5,4,4,0.6) 25%,
      rgba(5,4,4,0.05) 60%,
      transparent     100%
    );
    z-index: 1;
  }
  /* Top/bottom fade on portrait */
  .hero__portrait::after {
    content: '';
    position: absolute;
    inset: 0;
    background:
      linear-gradient(to bottom, rgba(5,4,4,0.7) 0%, transparent 15%),
      linear-gradient(to top,    rgba(5,4,4,0.9) 0%, transparent 22%);
    z-index: 1;
  }

  /* Heavy film-grain overlay */
  .hero__grain {
    position: absolute;
    inset: 0;
    z-index: 3;
    pointer-events: none;
    opacity: 0.055;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-size: 180px;
  }

  /* ── Dramatic gradient layers ── */
  .hero__grad-left {
    position: absolute;
    inset: 0;
    z-index: 4;
    background: linear-gradient(
      100deg,
      rgba(5,4,4,0.98) 0%,
      rgba(5,4,4,0.82) 38%,
      rgba(5,4,4,0.3)  60%,
      transparent      80%
    );
  }
  .hero__grad-bottom {
    position: absolute;
    inset: 0;
    z-index: 4;
    background: linear-gradient(
      to top,
      rgba(5,4,4,1)    0%,
      rgba(5,4,4,0.6)  18%,
      transparent      40%
    );
  }
  .hero__grad-top {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 120px;
    z-index: 4;
    background: linear-gradient(to bottom, rgba(5,4,4,0.85), transparent);
  }

  /* Gold atmospheric orb */
  .hero__orb-gold {
    position: absolute;
    top: -14%;
    left: -8%;
    width: 55vw;
    height: 55vw;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212,175,55,0.13) 0%, transparent 68%);
    z-index: 3;
    pointer-events: none;
  }
  .hero__orb-red {
    position: absolute;
    bottom: -20%;
    right: -5%;
    width: 40vw;
    height: 40vw;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(192,57,43,0.10) 0%, transparent 70%);
    z-index: 3;
    pointer-events: none;
  }

  /* ── Vertical glowing line (cinematic frame edge) ── */
  .hero__frame-line {
    position: absolute;
    top: 8%;
    bottom: 8%;
    left: calc(50% + 80px);
    width: 1px;
    background: linear-gradient(to bottom, transparent, var(--gold) 20%, var(--gold) 80%, transparent);
    opacity: 0.18;
    z-index: 5;
  }

  /* ── Main layout ── */
  .hero__content {
    position: absolute;
    inset: 0;
    z-index: 6;
    display: flex;
    align-items: center;
    padding: 0 6vw;
    gap: 0;
    will-change: transform;
  }

  /* ── Left: text block ── */
  .hero__text {
    flex: 0 0 auto;
    max-width: 620px;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  /* Eyebrow */
  .hero__eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 18px;
    animation: fadeSlideUp 0.8s ease both;
    animation-delay: 0.1s;
  }
  .eyebrow__line {
    display: block;
    width: 34px;
    height: 2px;
    background: var(--gold);
  }
  .eyebrow__text {
    font-family: var(--font-body);
    font-weight: 600;
    font-size: clamp(11px, 1.1vw, 13px);
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--gold);
  }

  /* The BIG name */
  .hero__name {
    font-family: var(--font-display);
    line-height: 0.88;
    text-transform: uppercase;
    letter-spacing: 0.01em;
    animation: fadeSlideUp 0.9s ease both;
    animation-delay: 0.22s;
  }
  .name__first {
    display: block;
    font-size: clamp(88px, 11.5vw, 160px);
    color: var(--white);
    -webkit-text-stroke: 0px transparent;
  }
  .name__last {
    display: block;
    font-size: clamp(88px, 11.5vw, 160px);
    color: transparent;
    -webkit-text-stroke: 2px var(--gold);
    text-shadow:
      0 0 60px rgba(212,175,55,0.22),
      0 0 120px rgba(212,175,55,0.10);
    position: relative;
  }
  /* Ghost duplicate for glow depth */
  .name__last::after {
    content: 'Aujla';
    position: absolute;
    left: 0; top: 0;
    color: transparent;
    -webkit-text-stroke: 0px transparent;
    text-shadow:
      0 0 80px rgba(212,175,55,0.45),
      0 0 200px rgba(212,175,55,0.2);
    pointer-events: none;
  }

  /* Alias / subtitle */
  .hero__alias {
    font-family: var(--font-serif);
    font-style: italic;
    font-weight: 300;
    font-size: clamp(13px, 1.4vw, 16px);
    letter-spacing: 0.18em;
    color: var(--off-white);
    margin-top: 14px;
    margin-bottom: 22px;
    opacity: 0.7;
    animation: fadeSlideUp 0.9s ease both;
    animation-delay: 0.35s;
  }

  /* Description */
  .hero__desc {
    font-family: var(--font-body);
    font-weight: 300;
    font-size: clamp(15px, 1.55vw, 18px);
    line-height: 1.6;
    color: var(--off-white);
    max-width: 440px;
    margin-bottom: 36px;
    animation: fadeSlideUp 0.9s ease both;
    animation-delay: 0.45s;
  }
  .hero__desc strong {
    color: var(--white);
    font-weight: 700;
  }

  /* Stats row */
  .hero__stats {
    display: flex;
    align-items: center;
    gap: 0;
    margin-bottom: 42px;
    animation: fadeSlideUp 0.9s ease both;
    animation-delay: 0.55s;
  }
  .hstat {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding-right: 32px;
  }
  .hstat + .hstat {
    padding-left: 32px;
    border-left: 1px solid rgba(212,175,55,0.22);
  }
  .hstat__num {
    font-family: var(--font-display);
    font-size: clamp(26px, 3vw, 38px);
    letter-spacing: 0.03em;
    color: var(--gold-light);
    line-height: 1;
  }
  .hstat__num--red {
    color: var(--red);
    text-shadow: 0 0 20px rgba(192,57,43,0.5);
  }
  .hstat__lbl {
    font-family: var(--font-body);
    font-size: clamp(9px, 0.9vw, 11px);
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--off-white);
    opacity: 0.65;
  }

  /* CTAs */
  .hero__ctas {
    display: flex;
    align-items: center;
    gap: 20px;
    animation: fadeSlideUp 0.9s ease both;
    animation-delay: 0.65s;
  }
  .cta-primary {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-body);
    font-weight: 700;
    font-size: clamp(13px, 1.2vw, 15px);
    letter-spacing: 0.18em;
    text-transform: uppercase;
    text-decoration: none;
    padding: 16px 36px;
    background: var(--gold);
    color: #0A0800;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
    transition: background 0.25s, box-shadow 0.25s, transform 0.18s;
    box-shadow: 0 0 30px rgba(212,175,55,0.3), 0 0 60px rgba(212,175,55,0.12);
  }
  .cta-primary:hover {
    background: var(--gold-light);
    box-shadow: 0 0 50px rgba(212,175,55,0.55), 0 0 100px rgba(212,175,55,0.2);
    transform: translateY(-2px);
  }
  .cta-ghost {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-body);
    font-weight: 600;
    font-size: clamp(12px, 1.1vw, 14px);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    text-decoration: none;
    color: var(--off-white);
    border-bottom: 1px solid rgba(244,240,232,0.25);
    padding-bottom: 3px;
    transition: color 0.2s, border-color 0.2s;
  }
  .cta-ghost:hover {
    color: var(--gold);
    border-color: var(--gold);
  }

  /* ── Right: vertical ticker ── */
  .hero__ticker {
    position: absolute;
    right: 5vw;
    top: 0;
    bottom: 0;
    width: 36px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 6;
  }
  .ticker__track {
    display: flex;
    flex-direction: column;
    gap: 20px;
    animation: tickerScroll 18s linear infinite;
    will-change: transform;
  }
  .ticker__word {
    font-family: var(--font-display);
    font-size: 11px;
    letter-spacing: 0.28em;
    writing-mode: vertical-rl;
    color: rgba(212,175,55,0.22);
    white-space: nowrap;
    text-transform: uppercase;
  }
  .ticker__word--lit {
    color: rgba(212,175,55,0.55);
  }

  /* ── Red accent stripe ── */
  .hero__stripe {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, transparent 0%, var(--gold) 25%, var(--red) 60%, transparent 100%);
    z-index: 7;
    opacity: 0.85;
  }

  /* ── CLASSIFIED badge ── */
  .hero__badge {
    position: absolute;
    top: 32px;
    right: calc(5vw + 60px);
    z-index: 7;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    animation: fadeSlideUp 1.1s ease both;
    animation-delay: 0.9s;
  }
  .badge__ring {
    width: 68px;
    height: 68px;
    border-radius: 50%;
    border: 1.5px solid rgba(212,175,55,0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }
  .badge__ring::before {
    content: '';
    position: absolute;
    inset: 5px;
    border-radius: 50%;
    border: 1px solid rgba(212,175,55,0.15);
  }
  .badge__inner {
    font-family: var(--font-display);
    font-size: 10px;
    letter-spacing: 0.12em;
    color: var(--gold);
    text-align: center;
    line-height: 1.2;
  }
  .badge__label {
    font-family: var(--font-body);
    font-size: 9px;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: rgba(212,175,55,0.4);
  }

  /* ── Scroll indicator ── */
  .hero__scroll {
    position: absolute;
    bottom: 36px;
    left: 6vw;
    z-index: 7;
    display: flex;
    align-items: center;
    gap: 14px;
    animation: fadeSlideUp 1s ease both;
    animation-delay: 1s;
  }
  .scroll__track {
    width: 1px;
    height: 56px;
    background: rgba(212,175,55,0.15);
    position: relative;
    overflow: hidden;
  }
  .scroll__runner {
    position: absolute;
    top: -100%;
    left: 0;
    width: 100%;
    height: 50%;
    background: var(--gold);
    animation: scrollRun 2s cubic-bezier(0.4,0,0.2,1) infinite;
  }
  .scroll__text {
    font-family: var(--font-body);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: rgba(212,175,55,0.4);
    writing-mode: vertical-rl;
  }

  /* ── Year watermark ── */
  .hero__year {
    position: absolute;
    bottom: 28px;
    right: calc(5vw + 60px);
    z-index: 7;
    font-family: var(--font-display);
    font-size: clamp(80px, 9vw, 120px);
    color: transparent;
    -webkit-text-stroke: 1px rgba(212,175,55,0.08);
    letter-spacing: 0.06em;
    pointer-events: none;
    user-select: none;
    line-height: 1;
    animation: fadeSlideUp 1.2s ease both;
    animation-delay: 0.8s;
  }

  /* ─── Keyframes ─── */
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes tickerScroll {
    from { transform: translateY(0); }
    to   { transform: translateY(-50%); }
  }
  @keyframes scrollRun {
    0%   { top: -100%; }
    100% { top: 200%; }
  }

  /* ── Responsive ── */
  @media (max-width: 768px) {
    .hero__content { padding: 0 5vw; padding-top: 80px; align-items: flex-end; padding-bottom: 100px; }
    .hero__frame-line { display: none; }
    .hero__ticker { right: 16px; }
    .hero__badge { top: 20px; right: 60px; }
    .name__first, .name__last { font-size: clamp(64px, 17vw, 100px); }
    .hero__desc { font-size: 14px; }
    .hero__stats { gap: 0; }
    .hstat + .hstat { padding-left: 20px; }
    .hstat { padding-right: 20px; }
  }
`;

const TICKER_WORDS = [
  'P-Pop','Karan','Aujla','2026','India','Tour',
  'Stadium','Geetan','Di','Machine','Gold','Juno',
  'P-Pop','Karan','Aujla','2026','India','Tour',
  'Stadium','Geetan','Di','Machine','Gold','Juno',
];

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);
  const canvasRef  = useRef(null);
  const animRef    = useRef(null);

  /* Parallax */
  useEffect(() => {
    const onScroll = () => setOffsetY(window.pageYOffset);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Particle canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = (canvas.width  = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.8 + 0.2,
      dx: (Math.random() - 0.5) * 0.25,
      dy: (Math.random() - 0.5) * 0.25,
      type: Math.random() < 0.55 ? 'gold' : Math.random() < 0.5 ? 'red' : 'cyan',
      opacity: Math.random() * 0.6 + 0.2,
    }));

    const COLORS = {
      gold: { fill: 'rgba(212,175,55,', shadow: '#D4AF37' },
      red:  { fill: 'rgba(192,57,43,',  shadow: '#C0392B' },
      cyan: { fill: 'rgba(0,240,255,',  shadow: '#00F0FF' },
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        const c = COLORS[p.type];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = c.fill + p.opacity + ')';
        ctx.shadowBlur  = 12;
        ctx.shadowColor = c.shadow;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > W) p.dx *= -1;
        if (p.y < 0 || p.y > H) p.dy *= -1;
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener('resize', onResize); };
  }, []);

  return (
    <>
      <style>{STYLES}</style>

      <div className="hero ">
        {/* Layers */}
        <div className="hero__bg" style={{ transform: `translateY(${offsetY * 0.38}px)` }} />
        <div className="hero__grad-left" />
        <div className="hero__grad-bottom" />
        <div className="hero__grad-top" />
        <div className="hero__grain" />
        <div className="hero__orb-gold" />
        <div className="hero__orb-red" />
        <div className="hero__frame-line" />
        <canvas ref={canvasRef} className="hero__canvas" />

        {/* Karan Aujla portrait — right side, cinematic reveal */}
        <div className="hero__portrait ">
          <img
            src="https://www.karanaujlamusic.com/images/mf-gabhru-cover.jpg"
            alt="Karan Aujla"
            onError={e => {
              const fallbacks = [
                'https://i1.sndcdn.com/artworks-karan-aujla-ppop-t500x500.jpg',
                'https://media.pitchfork.com/photos/karan-aujla.jpg',
              ];
              const idx = fallbacks.indexOf(e.target.src);
              if (idx < fallbacks.length - 1) {
                e.target.src = fallbacks[idx + 1];
              } else {
                e.target.parentElement.style.display = 'none';
              }
            }}
          />
        </div>

        {/* Badge top right */}
        <div className="hero__badge">
          <div className="badge__ring">
            <span className="badge__inner">JUNO<br/>2024</span>
          </div>
          <span className="badge__label">Award</span>
        </div>

        {/* Year watermark */}
        <div className="hero__year">2026</div>

        {/* Vertical ticker */}
        <div className="hero__ticker" aria-hidden="true">
          <div className="ticker__track">
            {TICKER_WORDS.map((w, i) => (
              <span className={`ticker__word${i % 5 === 0 ? ' ticker__word--lit' : ''}`} key={i}>{w}</span>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div className="hero__content section-container" style={{ transform: `translateY(${offsetY * 0.10}px)` }}>
          <div className="hero__text">

            <div className="hero__eyebrow">
              <span className="eyebrow__line" />
              <span className="eyebrow__text">P-Pop Culture · Global Ambassador · 2026</span>
            </div>

            <h1 className="hero__name">
              <span className="name__first">Karan</span>
              <span className="name__last">Aujla</span>
            </h1>

            <p className="hero__alias">— Geetan Di Machine —</p>

            <p className="hero__desc">
              From Ludhiana to Vancouver. From heartbreak to stadiums.
              <br />
              <strong>India's #1 P-Pop artist</strong> is rewriting the rules.
            </p>

            <div className="hero__stats">
              <div className="hstat">
                <span className="hstat__num">5.1M+</span>
                <span className="hstat__lbl">YouTube Fans</span>
              </div>
              <div className="hstat">
                <span className="hstat__num">11</span>
                <span className="hstat__lbl">Stadium Shows</span>
              </div>
              <div className="hstat">
                <span className="hstat__num hstat__num--red">JUNO</span>
                <span className="hstat__lbl">Award 2024</span>
              </div>
            </div>

            <div className="hero__ctas">
              <a href="#tour" className="cta-primary">
                🎟&nbsp;&nbsp;Get Tickets
              </a>
              <a href="#music" className="cta-ghost">Discography ↓</a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero__scroll">
          <div className="scroll__track">
            <div className="scroll__runner" />
          </div>
          <span className="scroll__text">Scroll</span>
        </div>

        {/* Bottom stripe */}
        <div className="hero__stripe" />
      </div>
    </>
  );
};

export default Hero;