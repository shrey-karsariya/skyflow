import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/Preloader';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';

import './App.css';

// Scroll reveal animations observer & floating blinking WhatsApp button
const ScrollRevealAndWhatsApp = () => {
  const location = useLocation();

  useEffect(() => {
    // Scroll reveal observation trigger
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [location]);

  return (
    <a 
      href="https://wa.me/919727713491" 
      className="floating-whatsapp-btn" 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label="WhatsApp Chat"
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M12.004 2C6.48 2 2 6.48 2 12.004c0 1.764.462 3.48 1.34 5.004L2 22l5.124-1.34c1.472.802 3.12 1.228 4.88 1.228 5.524 0 10.004-4.48 10.004-10.004C22.008 6.48 17.528 2 12.004 2zm0 18.008c-1.542 0-3.056-.412-4.382-1.192l-.314-.188-3.256.852.868-3.176-.206-.328c-.852-1.358-1.302-2.92-1.302-4.576C3.412 7.26 7.26 3.412 12.004 3.412s8.592 3.848 8.592 8.592c-.002 4.744-3.85 8.592-8.592 8.592zm4.646-6.386c-.254-.128-1.506-.742-1.74-.826-.232-.084-.402-.128-.57.128-.17.254-.656.826-.806.996-.148.17-.298.19-.552.062-1.52-.76-2.366-1.332-3.33-2.986-.254-.436.254-.406.726-1.354.076-.154.038-.286-.018-.4-.058-.118-.49-1.18-.672-1.62-.176-.426-.37-.368-.508-.376l-.434-.008c-.15 0-.394.056-.6.282-.206.226-.788.772-.788 1.884 0 1.11.808 2.186.92 2.338.112.15 1.59 2.43 3.858 3.408.54.232.96.37 1.288.474.542.172 1.036.148 1.426.09.434-.064 1.506-.616 1.718-1.21.21-.594.21-1.104.148-1.21-.064-.108-.232-.172-.486-.3z"/>
      </svg>
    </a>
  );
};

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Lock scroll during loading state
    if (loading) {
      document.body.classList.add('app-locked');
      document.documentElement.classList.add('app-locked');
    } else {
      document.body.classList.remove('app-locked');
      document.documentElement.classList.remove('app-locked');
    }
    
    // Simulate loading completion
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => {
      clearTimeout(timer);
      document.body.classList.remove('app-locked');
      document.documentElement.classList.remove('app-locked');
    };
  }, [loading]);

  return (
    <>
      <Preloader loading={loading} />
      <Router>
        <div className="app-main-layout">
          <Navbar />
          <main className="app-page-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/overview" element={<Courses />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </main>
          <Footer />
          <ScrollRevealAndWhatsApp />
        </div>
      </Router>
    </>
  );
}

export default App;
