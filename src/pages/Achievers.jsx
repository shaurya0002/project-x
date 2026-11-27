import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Camera } from 'lucide-react';
import { achieversData } from '../data/achieversData';
import './Achievers.css';

export default function Achievers() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);

  const total = achieversData.length;

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const selectIndex = (idx) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  // 10-second automatic shifting
  useEffect(() => {
    if (isPaused || total <= 1) return;

    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 10000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isPaused, total]);

  const current = achieversData[currentIndex];

  return (
    <section id="achievers" className="achievers-section">
      <div className="achievers-stage-container">

        {/* Section Header with index counter */}
        <div className="achievers-topbar">
          <div className="achievers-heading-wrap">
            <span className="achievers-ticker-tag">PRAVAH WELCOMES NEW STAGECOMERS</span>
            <h2 className="achievers-main-heading">El Comienzo 2026</h2>
          </div>

          <div className="achievers-counter">
            <span className="counter-current">0{currentIndex + 1}</span>
            <span className="counter-sep">/</span>
            <span className="counter-total">0{total}</span>
          </div>
        </div>

        {/* Asymmetric Showcase Canvas */}
        <div 
          className="achievers-showcase"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* LEFT: Stage Photo frame with tape & analog stamp */}
          <div className="achievers-visual-col">
            <div className="stage-photo-tape top-tape"></div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="stage-photo-frame"
                initial={{ opacity: 0, scale: 0.97, rotate: direction > 0 ? -1.5 : 1.5 }}
                animate={{ opacity: 1, scale: 1, rotate: -0.5 }}
                exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.25 } }}
                transition={{ duration: 0.55, ease: [0.2, 0.9, 0.3, 1] }}
              >
                {current.image ? (
                  <img 
                    src={current.image} 
                    alt={current.name} 
                    className="stage-moment-img" 
                  />
                ) : (
                  /* Editorial raw placeholder */
                  <div className="stage-photo-empty">
                    <div className="empty-viewfinder">
                      <div className="vf-corner tl"></div>
                      <div className="vf-corner tr"></div>
                      <div className="vf-corner bl"></div>
                      <div className="vf-corner br"></div>
                      <Camera size={36} className="empty-cam-icon" />
                      <span className="empty-label">STAGE SNAPSHOT PENDING</span>
                      <span className="empty-hint">Drop photo in <code>achieversData.js</code></span>
                    </div>
                  </div>
                )}

                {/* Film roll / analog metadata strip */}
                <div className="photo-film-strip">
                  <span className="film-code">REC // {current.year || '2026'}</span>
                  <span className="film-role">{current.role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Editorial Narrative & Story */}
          <div className="achievers-story-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="story-inner-wrap"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <div className="story-meta-row">
                  <span className="story-badge-stamp">{current.tag || 'MEMBER MOMENT'}</span>
                  {current.stat && (
                    <span className="story-stat-badge">{current.stat}</span>
                  )}
                </div>

                <h3 className="story-member-name">{current.name}</h3>
                <span className="story-event-title">{current.event}</span>

                <div className="story-divider-slash"></div>

                <p className="story-paragraph">
                  "{current.achievement}"
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Controls Bar: Editorial Arrow Navigation & 10s Timer */}
            <div className="achievers-bottom-dock">
              <div className="timeline-track">
                {achieversData.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => selectIndex(idx)}
                    className={`timeline-segment ${idx === currentIndex ? 'active' : ''}`}
                    aria-label={`Jump to ${item.name}`}
                  >
                    <span className="segment-label">{item.name.split(' ')[0]}</span>
                    <span className="segment-bar">
                      {idx === currentIndex && (
                        <span 
                          className={`segment-progress ${isPaused ? 'paused' : ''}`}
                          style={{ animationDuration: '10s' }}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>

              <div className="manual-nav-arrows">
                <button 
                  className="arrow-trigger prev" 
                  onClick={handlePrev} 
                  aria-label="Previous story"
                >
                  <ArrowLeft size={18} />
                </button>
                <button 
                  className="arrow-trigger next" 
                  onClick={handleNext} 
                  aria-label="Next story"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
