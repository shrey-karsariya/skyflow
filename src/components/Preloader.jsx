import React, { useEffect, useState } from 'react';
import './Preloader.css';

const Preloader = ({ loading }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!loading) {
      // Allow fade out animation to finish before unmounting/hiding
      const timer = setTimeout(() => {
        setVisible(false);
      }, 600); // matches CSS transition duration
      return () => clearTimeout(timer);
    }
  }, [loading]);

  useEffect(() => {
    if (visible) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          const diff = Math.random() * 15 + 5;
          return Math.min(prev + diff, 100);
        });
      }, 120);
      return () => clearInterval(interval);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`preloader-overlay ${!loading ? 'fade-out' : ''}`}>
      <div className="preloader-content">
        {/* Glow halo */}
        <div className="preloader-glow"></div>
        
        {/* Spinning S-curve logo */}
        <div className="preloader-logo-container">
          <svg className="preloader-logo-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="loadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#20bbe9" />
                <stop offset="100%" stopColor="#1e40af" />
              </linearGradient>
              <linearGradient id="loadGradAccent" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#20bbe9" />
              </linearGradient>
              <filter id="loadShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.25" floodColor="#0f172a" />
              </filter>
            </defs>
            <circle cx="50" cy="50" r="36" fill="rgba(32, 187, 233, 0.08)" />
            <path 
              d="M 22,38 C 22,20 45,14 62,25 C 80,37 55,52 45,60 C 35,68 20,78 35,88 C 50,96 72,92 78,74" 
              stroke="url(#loadGrad)" 
              strokeWidth="13" 
              strokeLinecap="round" 
              fill="none" 
              filter="url(#loadShadow)"
            />
            <path 
              d="M 52,43 C 65,33 78,28 78,42 C 78,54 62,64 48,72 C 38,78 32,84 42,88" 
              stroke="url(#loadGradAccent)" 
              strokeWidth="7" 
              strokeLinecap="round" 
              fill="none" 
            />
            <circle cx="50" cy="50" r="5" fill="#ffffff" filter="url(#loadShadow)" />
            <circle cx="50" cy="50" r="3" fill="#20bbe9" />
          </svg>
          <div className="preloader-spinner"></div>
        </div>

        {/* Text Brand */}
        <div className="preloader-brand">
          <span className="brand-sky">Sky</span>
          <span className="brand-flow">flow</span>
        </div>
        <div className="preloader-subtitle">Institute</div>

        {/* Progress bar container */}
        <div className="preloader-progress-container">
          <div className="preloader-progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="preloader-percentage">{Math.round(progress)}%</div>
      </div>
    </div>
  );
};

export default Preloader;
