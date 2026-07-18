import React from 'react';
import Button from './Button';
import './CourseCard.css';

const CourseCard = ({ title, mode, duration, hours, targetAudience, highlights, image, link, onEnquire }) => {
  return (
    <div className="course-card">
      <div className="course-image-wrapper">
        <img src={image} alt={title} className="course-image" loading="lazy" />
        <div className="course-mode-badge">{mode}</div>
      </div>
      <div className="course-content">
        <div className="course-meta">
          <span className="course-meta-item">⏱ {duration}</span>
          <span className="course-meta-divider">|</span>
          <span className="course-meta-item">📚 {hours}</span>
        </div>
        <h3 className="course-title">{title}</h3>
        <p className="course-target"><strong>Suitable for:</strong> {targetAudience}</p>
        
        <div className="course-highlights">
          <h4 className="highlights-title">Key Highlights</h4>
          <ul className="highlights-list">
            {highlights.map((highlight, idx) => (
              <li key={idx} className="highlight-item">
                <span className="highlight-bullet">✓</span> {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="course-footer">
          <Button variant="primary" onClick={onEnquire}>
            Enquire Now
          </Button>
          <Button variant="outline" href={link}>
            Syllabus & Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
