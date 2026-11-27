import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Enigma2026.css';

const ENIGMA_SLIDES = [
  // 📸 Replace with your local photos from /public (e.g. "/enigma/live1.jpg")
  { id: 1, src: "/enigma1.jpg", alt: "ENIGMA 2026 Stage" },
  { id: 2, src: "/enigma2.jpg", alt: "ENIGMA 2026 Crowd" },
  { id: 3, src: "/enigma3.jpg", alt: "ENIGMA 2026 Performance" },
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
            ENIGMA 2026 is UCER’s defining collegiate music and cultural festival, 
            bringing together high-voltage live sets, roaring basslines, and unforgettable 
            crowd energy. From headline band battles to electric acoustic encores, 
            Pravah takes center stage to deliver a night of pure sonic euphoria.
          </p>
        </div>

      </div>
    </section>
  );
}