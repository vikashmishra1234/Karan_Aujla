import React, { useEffect, useRef } from 'react';
import './TourDates.css';

const tourDates = [
  { city: 'New Delhi',       date: 'Feb 28',   venue: 'Jawaharlal Nehru Stadium',  status: 'Ongoing',   attendees:'70k+' },
  { city: 'Mumbai / Pune',   date: 'Mar 3',    venue: 'Holi Edition Special',       status: 'Ongoing',   attendees:'50k+' },
  { city: 'Chandigarh',      date: 'Mar 14',   venue: 'I.S. Bindra PCA Stadium',   status: 'Upcoming',  attendees:'45k+' },
  { city: 'Bengaluru',       date: 'Mar 29',   venue: 'Terraform Arena',            status: 'Upcoming',  attendees:'35k+' },
  { city: 'Kolkata',         date: 'Apr 3',    venue: 'Aquatica Ground',            status: 'Upcoming',  attendees:'30k+' },
  { city: 'Ludhiana',        date: 'Apr 12',   venue: 'Finale Night — Home Turf',  status: 'Finale',    attendees:'60k+' },
];

const TourDates = () => {
  const rowRefs = useRef([]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('row-revealed'); obs.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    rowRefs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="tour" className="tour-section">
      <div className="section-container">
        <div className="section-label-row">
          <span className="section-eyebrow text-neon">03 — LIVE EVENTS</span>
          <h2 className="section-heading">India Tour 2026</h2>
        </div>
        <p className="tour-subtitle">The 11-city stadium-scale tour · Feb – Apr 2026 · Currently Ongoing</p>

        <div className="tour-list">
          {tourDates.map((show, i) => (
            <div
              className={`tour-row ${show.status === 'Finale' ? 'tour-finale' : ''}`}
              key={i}
              ref={el => rowRefs.current[i] = el}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="tour-num">0{i + 1}</div>
              <div className="tour-date-col">
                <span className="tour-date">{show.date}</span>
                <span className="tour-year">2026</span>
              </div>
              <div className="tour-city-col">
                <span className="tour-city">{show.city}</span>
                <span className="tour-venue">{show.venue}</span>
              </div>
              <div className="tour-mid">
                <span className={`tour-status status-${show.status.toLowerCase()}`}>{show.status}</span>
                <span className="tour-attendees">👥 {show.attendees}</span>
              </div>
              <div className="tour-action">
                <button className="tour-btn">Tickets →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TourDates;
