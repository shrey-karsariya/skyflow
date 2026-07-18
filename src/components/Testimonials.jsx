import React, { useState } from 'react';
import './Testimonials.css';

const reviewItems = [
  {
    id: 1,
    name: 'Parth Patel',
    role: 'Founder, Adish Impex',
    course: 'Offline Coaching (Batch 2025)',
    rating: 5,
    quote: 'The practical import-export training at Skyflow Institute was a game changer for my agricultural trading business. Understanding product identification and EPC benefits helped me secure my first order to Vietnam within 3 months of completion!',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Sneha Mehta',
    role: 'Merchant Exporter',
    course: 'Offline 8-Week Program',
    rating: 5,
    quote: 'I gained the confidence to start my own export firm from scratch. The step-by-step documentation practice and hands-on port visit to Mundra made shipping logistics crystal clear. The post-training support is absolutely incredible.',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Rahul Shah',
    role: 'Managing Director, JP Exotics',
    course: 'Online Advanced Coaching',
    rating: 5,
    quote: 'The 14-module syllabus leaves no stone unturned. The session on INCOTERMS 2020 and customs clearance saved us thousands of rupees in potential shipping errors. Learning from active exporters is the best part of this institute.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviewItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviewItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="testimonials-carousel">
      <div className="testimonials-card-container">
        {reviewItems.map((item, idx) => (
          <div
            key={item.id}
            className={`testimonial-item-card ${idx === activeIndex ? 'active' : ''}`}
            style={{ display: idx === activeIndex ? 'flex' : 'none' }}
          >
            <div className="testimonial-photo-wrapper">
              <img src={item.photo} alt={item.name} className="testimonial-photo" />
              <div className="testimonial-stars">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            </div>
            <div className="testimonial-quote-box">
              <span className="quote-mark">“</span>
              <p className="testimonial-quote">{item.quote}</p>
              <div className="testimonial-author">
                <h4 className="author-name">{item.name}</h4>
                <p className="author-role">{item.role} • <span className="author-course">{item.course}</span></p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="testimonials-controls">
        <button className="carousel-btn prev-btn" onClick={handlePrev} aria-label="Previous testimonial">
          ←
        </button>
        <div className="carousel-dots">
          {reviewItems.map((_, idx) => (
            <button
              key={idx}
              className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
        <button className="carousel-btn next-btn" onClick={handleNext} aria-label="Next testimonial">
          →
        </button>
      </div>
    </div>
  );
};

export default Testimonials;
