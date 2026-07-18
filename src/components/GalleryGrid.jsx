import React, { useState } from 'react';
import './GalleryGrid.css';

const galleryItems = [
  { id: 1, category: 'classroom', title: 'Interactive Practical Batches', image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop', desc: 'Face-to-face mentorship and product sourcing studies in Rajkot.' },
  { id: 2, category: 'ports', title: 'Mundra Port Logistics Study', image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop', desc: 'Real-world container operations, warehousing, and customs walkthroughs.' },
  { id: 3, category: 'events', title: 'Export-Import Workshop', image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop', desc: 'Seminars covering modern Foreign Trade Policies and buyer connectivity.' },
  { id: 4, category: 'certificates', title: 'Certified Exporters Ceremony', image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop', desc: 'Celebrating graduation and startup launch plans of our trade graduates.' },
  { id: 5, category: 'ports', title: 'Customs Clearance Overview', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop', desc: 'Studying sea port logistics, bills of entry, and shipping lines.' },
  { id: 6, category: 'classroom', title: 'Buyer Communication Lab', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop', desc: 'Live negotiation mock-sessions with global buyers on call.' }
];

const GalleryGrid = ({ limit }) => {
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  return (
    <div className="gallery-section-wrapper">
      {!limit && (
        <div className="gallery-filters">
          {['all', 'classroom', 'ports', 'events', 'certificates'].map((cat) => (
            <button
              key={cat}
              className={`gallery-filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      )}

      <div className="gallery-masonry">
        {displayedItems.map((item) => (
          <div key={item.id} className="gallery-item-card" onClick={() => setLightbox(item)}>
            <div className="gallery-image-container">
              <img src={item.image} alt={item.title} className="gallery-img" loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-cat-badge">{item.category}</span>
                <h4 className="gallery-item-title">{item.title}</h4>
                <p className="gallery-item-desc">{item.desc}</p>
                <span className="gallery-zoom-icon">🔍 Click to Expand</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>×</button>
            <img src={lightbox.image} alt={lightbox.title} className="lightbox-img" />
            <div className="lightbox-caption">
              <span className="lightbox-badge">{lightbox.category}</span>
              <h3>{lightbox.title}</h3>
              <p>{lightbox.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryGrid;
