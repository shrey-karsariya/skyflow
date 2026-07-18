import React from 'react';

const Logo = ({ height = 40, showText = true, lightText = false, className = "" }) => {
  const textColor = lightText ? 'var(--color-text-light)' : 'var(--color-text-heading)';
  
  return (
    <div className={`logo-wrapper ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', height: `${height}px` }}>
      {/* Premium S-shaped Flow Brandmark */}
      <svg 
        width={height * 1.05} 
        height={height} 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: '100%', width: 'auto', flexShrink: 0 }}
      >
        <defs>
          {/* Main blue-to-indigo gradient */}
          <linearGradient id="skyflowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#20bbe9" />
            <stop offset="100%" stopColor="#1e40af" />
          </linearGradient>
          {/* Accent cyan gradient for overlapping loop */}
          <linearGradient id="skyflowGradAccent" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#20bbe9" />
          </linearGradient>
          {/* Soft shadow for depth */}
          <filter id="logoShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.25" floodColor="#0f172a" />
          </filter>
        </defs>
        
        {/* Glowing background halo */}
        <circle cx="50" cy="50" r="36" fill="rgba(32, 187, 233, 0.08)" />

        {/* 3D Flowing Ribbon 'S' Shape */}
        <path 
          d="M 22,38 C 22,20 45,14 62,25 C 80,37 55,52 45,60 C 35,68 20,78 35,88 C 50,96 72,92 78,74" 
          stroke="url(#skyflowGrad)" 
          strokeWidth="14" 
          strokeLinecap="round" 
          fill="none" 
          filter="url(#logoShadow)"
        />
        
        <path 
          d="M 52,43 C 65,33 78,28 78,42 C 78,54 62,64 48,72 C 38,78 32,84 42,88" 
          stroke="url(#skyflowGradAccent)" 
          strokeWidth="8" 
          strokeLinecap="round" 
          fill="none" 
        />

        {/* Brand Dot (Core focal point) */}
        <circle cx="50" cy="50" r="6" fill="#ffffff" filter="url(#logoShadow)" />
        <circle cx="50" cy="50" r="3.5" fill="#20bbe9" />
      </svg>
      
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', lineHeight: 1, userSelect: 'none' }}>
          <span style={{ 
            fontFamily: 'var(--font-headings)', 
            fontSize: `${height * 0.46}px`, 
            fontWeight: 800, 
            color: textColor,
            letterSpacing: '-0.02em',
            transition: 'color var(--transition-normal)'
          }}>
            Sky<span style={{ color: 'var(--color-primary)' }}>flow</span>
          </span>
          <span style={{ 
            fontFamily: 'var(--font-body)', 
            fontSize: `${height * 0.16}px`, 
            fontWeight: 700, 
            color: lightText ? '#94a3b8' : 'var(--color-text-muted)',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            marginTop: '3px',
            transition: 'color var(--transition-normal)'
          }}>
            Institute
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
