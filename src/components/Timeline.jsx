import React from 'react';
import './Timeline.css';

const timelineSteps = [
  { step: '01', title: 'Course Inquiry', description: 'Submit an online enquiry, contact us via WhatsApp, or call our team to register interest.' },
  { step: '02', title: 'Expert Counselling', description: 'Our trade mentors analyze your goals (job seeker, manufacturer, or startup founder) to align your training.' },
  { step: '03', title: 'Admission & Enrolment', description: 'Choose your learning mode (8-week offline batches or 30-hour online sessions) and secure your slot.' },
  { step: '04', title: 'Core Training', description: 'Master international trade fundamentals, rules, regulations, and import-export licensing.' },
  { step: '05', title: 'Practical Sessions', description: 'Participate in hands-on sourcing, duty calculations, market research, and buyer selection methodologies.' },
  { step: '06', title: 'Documentation & Case Study', description: 'Conduct a case study focused on your target product and practice actual regulatory paperwork.' },
  { step: '07', title: 'Port & Warehouse Visit', description: 'Experience customs clearance procedures first-hand with real field visits (exclusive to offline mode).' },
  { step: '08', title: 'Certification & Business Plan', description: 'Get certified by Skyflow Institute and establish your company setup, logo, brochure, and website.' },
  { step: '09', title: 'Lifetime Support', description: 'Join our exclusive alumni network and access ongoing mentorship on customs, payments, and trade logistics.' }
];

const Timeline = () => {
  return (
    <div className="timeline-container reveal">
      <div className="timeline-line"></div>
      {timelineSteps.map((step, index) => {
        const delayClass = `delay-${((index % 4) + 1) * 100}`;
        return (
          <div key={index} className={`timeline-item reveal ${delayClass}`}>
            <div className="timeline-card">
              <div className="timeline-step-badge">{step.step}</div>
              <h3 className="timeline-card-title">{step.title}</h3>
              <p className="timeline-card-desc">{step.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Timeline;
