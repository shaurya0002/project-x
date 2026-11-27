import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './OurVolunteers.css';
import Volunteer1 from "../assets/volunteers/volunteer1.jpeg"
import Volunteer2 from "../assets/volunteers/volunteer2.jpeg"
import Volunteer3 from "../assets/volunteers/volunteer3.jpeg"
import Volunteer4 from "../assets/volunteers/volunteer4.jpeg"

const VOLUNTEER_PHOTOS = [
  // 📸 Add your portrait images here (e.g. from /public/volunteers/)
  { id: 1, src: Volunteer1, alt: "Visual Art and Sketch Design Team" },
  { id: 2, src: Volunteer2, alt: "Visual Art and Sketch Design Team" },
  { id: 3, src: Volunteer3, alt: "Visual Art and Sketch Design Team" },
  { id: 4, src: Volunteer4, alt: "Visual Art and Sketch Design Team" },
];

export default function OurVolunteers() {
  const [current, setCurrent] = useState(0);

  // Auto-cycle through images every 10 seconds
  useEffect(() => {
    if (VOLUNTEER_PHOTOS.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % VOLUNTEER_PHOTOS.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c === 0 ? VOLUNTEER_PHOTOS.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c + 1) % VOLUNTEER_PHOTOS.length);

  return (
    <section id="volunteers" className="volunteers-section">
      <div className="volunteers-container">
        
        {/* Section Header */}
        <div className="volunteers-header">
          <span className="volunteers-eyebrow">SPECIAL THANKS TO</span>
          <h2 className="volunteers-title glow-text">OUR VOLUNTEERS</h2>
        </div>

        {/* Side-by-Side Card: Left = Portrait Image, Right = Constant Text */}
        <div className="volunteers-split-card">
          
          {/* Left Column: Portrait Carousel Frame */}
          <div className="volunteers-image-col">
            <div className="portrait-frame">
              <img 
                src={VOLUNTEER_PHOTOS[current].src} 
                alt={VOLUNTEER_PHOTOS[current].alt} 
                className="portrait-img" 
              />
              <div className="portrait-shadow"></div>

              {VOLUNTEER_PHOTOS.length > 1 && (
                <>
                  <button onClick={prev} className="carousel-btn prev" aria-label="Previous">
                    <ChevronLeft size={20} />
                  </button>
                  <button onClick={next} className="carousel-btn next" aria-label="Next">
                    <ChevronRight size={20} />
                  </button>

                  <div className="carousel-dashes">
                    {VOLUNTEER_PHOTOS.map((_, i) => (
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
          </div>

          {/* Right Column: Constant Text (Stays steady while photos shift) */}
          <div className="volunteers-text-col">
            <span className="volunteers-sub-eyebrow">Visual Art and Sketch Design</span>
            <h3 className="volunteers-heading">Creative Leads of Pravah</h3>
            
            <p className="volunteers-paragraph">
              The Visual and Sketch Design Team of Pravah works tirelessly behind the scenes, transforming ideas into compelling visuals that define the band's identity. Through countless hours of brainstorming, sketching, refining concepts, and perfecting designs, the team ensures that every poster, digital artwork, and stage visual captures the spirit and energy of Pravah. Their creativity, dedication, and attention to detail play a vital role in making the band's presence memorable both on and off the stage.
            </p>

            <p className="volunteers-quote">
              "The visuals which represent Pravah!"
            </p>
          </div>

          {/* Signature volcanic glow rising on hover */}
          <div className="card-volcanic-glow"></div>
        </div>

      </div>
    </section>
  );
}