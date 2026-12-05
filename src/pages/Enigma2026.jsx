import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Enigma2026.css';
import Ansh from '../assets/images/ansh.jpeg'
import Raviansh from '../assets/images/raviansh.jpeg'
import Ravikant from '../assets/images/ravikant.jpeg'
import VedAryan from '../assets/images/vedaryan.jpeg'

const ENIGMA_SLIDES = [
  // 📸 Replace with your local photos from /public (e.g. "/enigma/live1.jpg")
  { id: 1, src: Raviansh, alt: "ENIGMA 2026 Ravikant and Ansh Concert" },
  { id: 2, src: Ansh, alt: "ENIGMA 2026 Ansh Concert" },
  { id: 3, src: Ravikant, alt: "ENIGMA 2026 Ravikant Concert" },
  { id: 4, src: VedAryan, alt: "ENIGMA 2026 Ved Aryan Concert"}
];

export default function Enigma2026() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (ENIGMA_SLIDES.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % ENIGMA_SLIDES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c === 0 ? ENIGMA_SLIDES.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c + 1) % ENIGMA_SLIDES.length);

  return (
    <section id="enigma" className="enigma-section">
      <div className="enigma-container">
        
        <div className="enigma-header">
          <span className="enigma-eyebrow">ANNUAL FLAGSHIP SOUNDSTAGE</span>
          <h2 className="enigma-title glow-text">ENIGMA 2026</h2>
        </div>

        {/* Concert Carousel Frame */}
        <div className="enigma-carousel-card">
          <div className="enigma-frame">
            <img 
              src={ENIGMA_SLIDES[current].src} 
              alt={ENIGMA_SLIDES[current].alt} 
              className="enigma-image" 
            />
            <div className="enigma-frame-shadow"></div>

            {ENIGMA_SLIDES.length > 1 && (
              <>
                <button onClick={prev} className="carousel-btn prev" aria-label="Previous">
                  <ChevronLeft size={22} />
                </button>
                <button onClick={next} className="carousel-btn next" aria-label="Next">
                  <ChevronRight size={22} />
                </button>

                <div className="carousel-dashes">
                  {ENIGMA_SLIDES.map((_, i) => (
                    <span 
                      key={i} 
                      className={`dash ${i === current ? 'active' : ''}`}
                      onClick={() => setCurrent(i)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Glowing bottom flare matching the member card hover effect */}
          <div className="card-volcanic-glow"></div>
        </div>

        {/* ✍️ EDIT YOUR PARAGRAPH HERE */}
        <div className="enigma-content">
          <p className="enigma-text">
            The talented vocalists and rappers of Pravah took the stage at Enigma 2026, UGI, delivering an electrifying musical performance that kept the audience hooked. With powerful vocals, captivating rap verses, infectious energy, and an unforgettable stage presence, they transformed the evening into a celebration of music and talent. Their performance truly set the stage alight, making it one of the memorable highlights of Enigma 2026!
          </p>
        </div>

      </div>
    </section>
  );
}