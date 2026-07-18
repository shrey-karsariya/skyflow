import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import Button from './Button';
import Logo from './Logo';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled glass' : 'transparent'}`}>
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo-link">
          <Logo height={scrolled ? 42 : 48} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-links">
            <li><NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About Us</NavLink></li>
            <li><NavLink to="/courses" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Programs</NavLink></li>
            <li><NavLink to="/gallery" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Gallery</NavLink></li>
            <li><NavLink to="/blog" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Blog</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink></li>
          </ul>
        </nav>

        {/* Action Button Area */}
        <div className="navbar-actions">
          <a href="tel:+919727713491" className="nav-icon-link phone-link" title="Call Us">
            <Phone size={20} />
            <span className="action-text">+91 97277 13491</span>
          </a>
          <Button href="/contact" variant="primary" className="apply-btn">
            Apply Now
          </Button>

          {/* Mobile Navigation Trigger */}
          <button 
            className="mobile-nav-toggle" 
            onClick={() => setMobileOpen(!mobileOpen)} 
            aria-label="Toggle Navigation Menu"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Fullscreen Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-menu-container">
          <div className="mobile-menu-header">
            <Logo height={40} lightText={true} />
            <button className="mobile-menu-close" onClick={() => setMobileOpen(false)}>
              <X size={28} />
            </button>
          </div>

          <nav className="mobile-nav-links">
            <NavLink to="/" end onClick={() => setMobileOpen(false)}>Home</NavLink>
            <NavLink to="/about" onClick={() => setMobileOpen(false)}>About Us</NavLink>
            <NavLink to="/courses" onClick={() => setMobileOpen(false)}>Programs</NavLink>
            <NavLink to="/gallery" onClick={() => setMobileOpen(false)}>Gallery</NavLink>
            <NavLink to="/blog" onClick={() => setMobileOpen(false)}>Blog</NavLink>
            <NavLink to="/contact" onClick={() => setMobileOpen(false)}>Contact</NavLink>
          </nav>

          <div className="mobile-menu-footer">
            <h4>Get In Touch</h4>
            <p>504 - SPACE ODYSSEY, 150 ft. Ring Road, Near KKV Hall, Rajkot - 360005, Gujarat, India.</p>
            <div className="mobile-menu-actions">
              <a href="tel:+919727713491" className="mobile-action-btn call">
                <Phone size={18} /> Call Advisor
              </a>
              <a href="https://wa.me/919727713491" className="mobile-action-btn chat" target="_blank" rel="noopener noreferrer">
                <MessageSquare size={18} /> WhatsApp
              </a>
            </div>
            <Button href="/contact" variant="primary" className="mobile-apply-btn" onClick={() => setMobileOpen(false)}>
              Apply Now
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
