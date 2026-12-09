import { motion } from 'framer-motion';
import './Gallery.css';
import adiosImage from '../assets/images/pravah photo.jpeg'
import launchImage from '../assets/images/pravah launch.jpeg'
import backstageImage from '../assets/images/backstage img.jpeg'
import jamImage from '../assets/images/jam img.jpeg'
import Raviansh from '../assets/images/raviansh.jpeg'
import Ravikant from '../assets/images/ravikant.jpeg'
import VedAryan from '../assets/images/vedaryan.jpeg'
import Ansh from '../assets/images/ansh.jpeg'
import Noor1 from '../assets/images/Noor1.jpeg'
import Noor2 from '../assets/images/Noor2.jpeg'
import Noor3 from '../assets/images/Noor3.jpeg'
import Aud1 from '../assets/images/elcomienzo1.jpeg'
import Aud2 from '../assets/images/elcomienzo2.jpeg'
import Rapwin from '../assets/images/Rapwin.jpeg'
import Siet from '../assets/images/siet.jpeg'

export default function Gallery() {
  // Mock data representing shows. When you get photos, swap out the bgStyle gradients for actual image paths!
  const galleryItems = [
    {
      title: 'Enigma 2026',
      event: 'When Pravah took over Enigma 2026 Concert',
      date: '30th November 2026',
      sizeClass: 'grid-tall',
      bgStyle: { background: `url(${Ansh})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    },
    {
      title: 'Enigma 2026',
      event: 'With their Voice the audience was Thrilled',
      date: '30th November 2026',
      sizeClass: 'grid-tall', // Square block
      bgStyle: { backgroundImage: `url(${Ravikant})`, backgroundSize: 'cover', backgroundPosition: 'center'}
    },
    {
      title: 'Enigma 2026',
      event: 'Our Rap Artists being the stars of PRAVAH',
      date: '30th November 2026',
      sizeClass: 'grid-tall',
      bgStyle: { backgroundImage: `url(${VedAryan})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    },
    {
      title: 'El Comienzo 2026',
      event: 'New Talents needs a stage to shine',
      date: '5-7 October 2026',
      sizeClass: 'grid-standard',
      bgStyle: { backgroundImage: `url(${Aud1})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    },
    {
      title: 'El Comienzo 2026',
      event: 'New Talents needds a stage to shine',
      date: '5-7 October 2026',
      sizeClass: 'grid-standard',
      bgStyle: { backgroundImage: `url(${Aud2})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    },
    {
      title: 'Noor',
      event: 'Timeless classics for our beloved grandparents',
      date: '3rd October 2026',
      sizeClass: 'grid-standard',
      bgStyle: { backgroundImage: `url(${Noor1})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    },
    {
      title: 'Noor',
      event: 'Timeless classics for our beloved grandparents',
      date: '3rd October 2026',
      sizeClass: 'grid-standard',
      bgStyle: { backgroundImage: `url(${Noor2})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    },
    {
      title: 'Noor',
      event: 'Timeless classics for our beloved grandparents',
      date: '3rd October 2026',
      sizeClass: 'grid-standard',
      bgStyle: { backgroundImage: `url(${Noor3})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    },
    {
      title: 'Rap Milestone',
      event: 'Huge Milestone for Ved and Aryan',
      date: '10th August 2026',
      sizeClass: 'grid-wide',
      bgStyle: { backgroundImage: `url(${Rapwin})`, backgroundSize: 'cover', backgroundPosition: 'top'}
    },
     {
      title: 'Perfomance at SIET',
      event: "Pravah's performance at profound SIET Campus.",
      date: '19th August 2026',
      sizeClass: 'grid-standard',
      bgStyle: { backgroundImage: `url(${Siet})`, backgroundSize: 'cover', backgroundPosition: 'center'}
    },
    
    {
      title: 'Adios Amigos Show',
      event: 'Farewell Concert',
      date: 'May 04, 2026',
      sizeClass: 'grid-standard', // Square block
       bgStyle: { backgroundImage: `url(${adiosImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    },
     {
      title: 'Explosive Launch',
      event: 'Live at UCER Auditorium',
      date: 'Feb 15, 2026',
      sizeClass: 'grid-wide', // Wide block
      bgStyle: { backgroundImage: `url(${launchImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    }
  ];

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-header">
        <span className="section-subtitle">MEMORIES</span>
        <h2 className="section-title">THE SHOWS</h2>
        <div className="title-underline"></div>
      </div>

      <div className="gallery-grid">
        {galleryItems.map((item, index) => (
          <motion.div 
            key={index} 
            className={`gallery-item ${item.sizeClass}`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.015 }}
          >
            {/* Background simulated card. 
                When you have real images, replace this div with:
                <img src={item.imagePath} alt={item.title} className="gallery-img" /> */}
            <div className="gallery-placeholder" style={item.bgStyle}>
              <div className="gallery-vignette"></div>
            </div>

            {/* Hover details overlay */}
            <div className="gallery-overlay">
              <div className="gallery-info">
                <span className="gallery-date">{item.date}</span>
                <h3 className="gallery-item-title">{item.title}</h3>
                <p className="gallery-event">{item.event}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}