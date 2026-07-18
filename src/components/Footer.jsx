import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Button from './Button';
import Logo from './Logo';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <div className="container footer-grid-container">
        
        {/* Column 1: Info & Socials */}
        <div className="footer-col info-col">
          <Logo height={44} lightText={true} />
          <p className="footer-description-text">
            Empowering trade professionals with real exporter coaching in import-export processes. Launch your global commerce career.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" className="social-icon" target="_blank" rel="noreferrer" title="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://instagram.com" className="social-icon" target="_blank" rel="noreferrer" title="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://twitter.com" className="social-icon" target="_blank" rel="noreferrer" title="X / Twitter">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
            <a href="https://linkedin.com" className="social-icon" target="_blank" rel="noreferrer" title="LinkedIn">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://youtube.com" className="social-icon" target="_blank" rel="noreferrer" title="YouTube">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h4 className="footer-title">Quick Links</h4>
          <ul className="footer-links-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/courses">Programs & Syllabus</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/blog">Latest Blogs</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 3: Courses & Concepts */}
        <div className="footer-col">
          <h4 className="footer-title">Courses</h4>
          <ul className="footer-links-list">
            <li><Link to="/courses">Offline Batch (Rajkot)</Link></li>
            <li><Link to="/courses">Online Interactive Batch</Link></li>
            <li><Link to="/courses">Product Selection Workshop</Link></li>
            <li><Link to="/courses">Buyer Identification Lab</Link></li>
            <li><Link to="/courses">Customs Clearance Study</Link></li>
            <li><Link to="/courses">Logistics & Forex Seminar</Link></li>
          </ul>
        </div>

        {/* Column 4: Newsletter & Contact */}
        <div className="footer-col newsletter-col">
          <h4 className="footer-title">Stay Connected</h4>
          <p className="newsletter-description">Subscribe to our newsletter to receive the latest updates, trade policies, and new batch alerts.</p>
          {subscribed ? (
            <p className="newsletter-success">✓ Subscribed successfully!</p>
          ) : (
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="newsletter-btn">Join</button>
            </form>
          )}
          <div className="footer-contact-details">
            <p>📍 Space Odyssey, Rajkot, Gujarat</p>
            <p>📞 +91 97277 13491</p>
          </div>
        </div>

      </div>

      <div className="footer-bottom container">
        <p className="copyright-text">
          &copy; {new Date().getFullYear()} Skyflow Institute. All Rights Reserved. | Developed by <a href="https://wa.me/918200712955" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 'bold', textDecoration: 'underline' }}>MatrixTechX</a>
        </p>
        <div className="legal-links">
          <Link to="/privacy">Privacy Policy</Link>
          <span>•</span>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
        <button className="back-to-top" onClick={scrollToTop} aria-label="Back to Top">
          <ArrowUp size={18} />
        </button>
      </div>

      {/* Wireframe Half Globe background watermark */}
      <svg className="footer-earth-bg" viewBox="0 0 100 50" preserveAspectRatio="none">
        {/* Dome (Outer circle boundary) */}
        <path d="M 5,50 A 45,45 0 0,1 95,50" fill="none" stroke="var(--color-primary)" strokeWidth="0.15" strokeOpacity="0.28" />
        {/* Latitudes */}
        <path d="M 9.5,40 A 45,20 0 0,1 90.5,40" fill="none" stroke="var(--color-primary)" strokeWidth="0.15" strokeOpacity="0.2" />
        <path d="M 21.5,25 A 45,35 0 0,1 78.5,25" fill="none" stroke="var(--color-primary)" strokeWidth="0.15" strokeOpacity="0.2" />
        <path d="M 38,10 A 45,45 0 0,1 62,10" fill="none" stroke="var(--color-primary)" strokeWidth="0.15" strokeOpacity="0.2" />
        {/* Longitudes (Grid Lines) */}
        <path d="M 50,5 L 50,50" fill="none" stroke="var(--color-primary)" strokeWidth="0.15" strokeOpacity="0.28" />
        <path d="M 30,50 C 30,25 40,5 50,5 C 60,5 70,25 70,50" fill="none" stroke="var(--color-primary)" strokeWidth="0.15" strokeOpacity="0.2" />
        <path d="M 15,50 C 15,15 35,5 50,5 C 65,5 85,15 85,50" fill="none" stroke="var(--color-primary)" strokeWidth="0.15" strokeOpacity="0.16" />
        {/* Horizontal baseline */}
        <line x1="5" y1="50" x2="95" y2="50" stroke="var(--color-primary)" strokeWidth="0.15" strokeOpacity="0.25" />
      </svg>
    </footer>
  );
};

export default Footer;
