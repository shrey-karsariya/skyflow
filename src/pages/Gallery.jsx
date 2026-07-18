import React from 'react';
import SectionHeading from '../components/SectionHeading';
import GalleryGrid from '../components/GalleryGrid';
import './Gallery.css';

const Gallery = () => {
  return (
    <div className="gallery-page-wrapper">
      {/* Title */}
      <section className="gallery-header-section section-dark">
        <div className="container animate-fade">
          <SectionHeading 
            badge="Institute Life"
            title="Syllabus Field Visits & Events"
            description="Explore our visual archives covering container stuffing walkthroughs, Rajkot classroom workshops, and exporter certifications."
            dark={true}
          />
        </div>
      </section>

      {/* Main Grid */}
      <section className="section gallery-grid-section">
        <div className="container">
          <GalleryGrid />
        </div>
      </section>
    </div>
  );
};

export default Gallery;
