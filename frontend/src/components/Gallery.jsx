import React from 'react';
import './Gallery.css';

export default function Gallery({ onOpenGallery }) {
  const galleryItems = [
    {
      id: 1,
      title: 'Playing with Toys',
      category: 'Playtime',
      image: '/assets/kids-play.jpg',
      alt: 'Children playing with toys and building blocks',
      emoji: '🧸'
    },
    {
      id: 2,
      title: 'Classroom Activities',
      category: 'Learning',
      image: '/assets/gallery-classroom.svg',
      alt: 'Children doing creative classroom activities and art',
      emoji: '🎨'
    },
    {
      id: 3,
      title: 'Students in Uniforms',
      category: 'Campus Life',
      image: '/assets/hero-kids.jpg',
      alt: 'Happy students in school uniforms with backpacks',
      emoji: '🎒'
    },
    {
      id: 4,
      title: 'School Transport Bus',
      category: 'Facilities',
      image: '/assets/gallery-bus.svg',
      alt: 'Safe and cheerful school transportation bus',
      emoji: '🚌'
    },
    {
      id: 5,
      title: 'Learning with Teachers',
      category: 'Mentorship',
      image: '/assets/gallery-teacher.svg',
      alt: 'Children learning with friendly teacher in story hour',
      emoji: '📚'
    },
    {
      id: 6,
      title: 'Playground Fun',
      category: 'Sports & Play',
      image: '/assets/gallery-playground.svg',
      alt: 'Children playing joyfully in the playground slide & swings',
      emoji: '⚽'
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
            Take a peek into the joyful daily life, colorful activities and unforgettable childhood memories at Little Champs.
          </p>
        </div>

        {/* 6 Images in a Horizontal Row with Rounded Corners */}
        <div className="gallery-horizontal-row">
          {galleryItems.map((item, index) => (
            <div 
              key={item.id} 
              className="gallery-card"
              onClick={() => onOpenGallery && onOpenGallery(index)}
              role="button"
              tabIndex={0}
              aria-label={`View photo: ${item.title}`}
            >
              <div className="gallery-img-container">
                <img 
                  src={item.image} 
                  alt={item.alt} 
                  className="gallery-card-img"
                  loading="lazy"
                  onError={(e) => {
                    // Fallback to SVGs if jpg has any loading hiccup
                    if (item.id === 1) e.target.src = '/assets/gallery-toys.svg';
                    if (item.id === 3) e.target.src = '/assets/gallery-uniform.svg';
                  }}
                />
                <div className="gallery-overlay">
                  <span className="gallery-emoji">{item.emoji}</span>
                  <h4 className="gallery-item-title">{item.title}</h4>
                  <span className="gallery-item-category">{item.category}</span>
                  <div className="gallery-zoom-pill">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      <line x1="11" y1="8" x2="11" y2="14"></line>
                      <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                    <span>View</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="gallery-action-center">
          <button 
            className="btn-primary-purple gallery-view-all-btn"
            onClick={() => onOpenGallery && onOpenGallery(0)}
          >
            <span>View All Photos</span>
            <svg className="view-all-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <circle cx="8.5" cy="8.5" r="1.5"></circle>
              <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
