import React from 'react';
import './SectionHeading.css';

const SectionHeading = ({ badge, title, description, centered = true, dark = false, className = '' }) => {
  return (
    <div className={`section-heading ${centered ? 'text-center' : ''} ${dark ? 'heading-dark' : ''} ${className}`}>
      {badge && <span className="heading-badge">{badge}</span>}
      {title && <h2 className="heading-title">{title}</h2>}
      {description && <p className="heading-description">{description}</p>}
    </div>
  );
};

export default SectionHeading;
