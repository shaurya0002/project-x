import './Footer.css';
import { Mail } from 'lucide-react'; // Mail is a core icon and works perfectly

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        <div className="footer-brand">
          <h2 className="footer-logo glow-text">PRAVAH</h2>
          <p className="footer-tagline">Unleashing the sound of UCER.</p>
        </div>

        <div className="footer-socials">
          {/* Custom SVG for Instagram */}
          <a href="https://www.instagram.com/the.pravah/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>

          {/* Custom SVG for LinkedIn */}
          <a href="https://www.linkedin.com/company/the-pravah/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>

          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=pravah.ucer@gmail.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>

      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} PRAVAH. All Rights Reserved. UCER's original Rock Band</p>
      </div>
    </footer>
  );
}