import React from 'react';
import './BentoCard.css';

const BentoCard = ({ icon: Icon, title, description, className = '', highlight = false }) => {
  return (
    <div className={`bento-card ${highlight ? 'bento-highlight' : ''} ${className}`}>
      {Icon && (
        <div className="bento-icon-wrapper">
          <Icon className="bento-icon" size={28} />
        </div>
      )}
      <div className="bento-content">
        <h3 className="bento-title">{title}</h3>
        <p className="bento-description">{description}</p>
      </div>
      <div className="bento-blur-glow" />
    </div>
  );
};

export default BentoCard;
