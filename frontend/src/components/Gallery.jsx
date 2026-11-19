import React from 'react';
import './Gallery.css';

export default function Gallery({ onOpenGallery }) {
  const galleryItems = [
    {
      id: 1,
      title: 'Classroom Learning',
      category: 'Academics',
      image: '/assets/classroom-studying.jpg',
      alt: 'Genuine photograph of Indian school children studying in a classroom'
    },
    {
      id: 2,
      title: 'Playground Fun',
      category: 'Sports & Play',
      image: '/assets/playground-play.jpg',
      alt: 'Genuine photograph of Indian kids playing together in a school playground'
    },
    {
      id: 3,
      title: 'Teaching in Action',
      category: 'Mentorship',
      image: '/assets/teacher-teaching.jpg',
      alt: 'Genuine photograph of a teacher teaching young Indian students'
    },
    {
      id: 4,
      title: 'Library Reading',
      category: 'Knowledge',
      image: '/assets/library-reading.jpg',
      alt: 'Genuine photograph of children reading books in a school library'
    },
    {
      id: 5,
      title: 'Arts & Crafts',
      category: 'Creativity',
      image: '/assets/arts-crafts.jpg',
      alt: 'Genuine photograph of Indian school kids doing arts and crafts'
    },
    {
      id: 6,
      title: 'School Activities',
      category: 'Campus Life',
      image: '/assets/school-activities.jpg',
      alt: 'Genuine photograph of Indian students participating in school activities'
    }
  ];

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">CAMPUS MOMENTS</span>
          <h2 className="section-title">Our Gallery</h2>
          <p className="section-subtitle">
            Glimpses of daily school life, classroom learning, outdoor play, and student activities at Little Champs Kids School.
          </p>
        </div>

        {/* 6 Real Photos Grid */}
        <div className="gallery-horizontal-row">
          {galleryItems.map((item, index) => (
            <div 
              key={item.id} 
              className="gallery-card"
              onClick={() => onOpenGallery && onOpenGallery(index)}
              role="button"
              tabIndex={0}
              aria-label={`View photograph: ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  if (onOpenGallery) onOpenGallery(index);
                }
              }}
            >
              <div className="gallery-img-container">
                <img 
                  src={item.image} 
                  alt={item.alt} 
                  className="gallery-card-img"
                  loading="lazy"
                />
                <div className="gallery-card-caption">
                  <h4 className="gallery-item-title">{item.title}</h4>
                  <span className="gallery-item-category">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="gallery-action-center">
          <button 
            className="btn-primary-navy gallery-view-all-btn"
            onClick={() => onOpenGallery && onOpenGallery(0)}
          >
            View All Photos
          </button>
        </div>
      </div>
    </section>
  );
}
