import React, { useState } from 'react';
import './GalleryModal.css';

export default function GalleryModal({ isOpen, onClose, initialIndex = 0 }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activePhotoIndex, setActivePhotoIndex] = useState(initialIndex);
  const [lightboxActive, setLightboxActive] = useState(false);

  if (!isOpen) return null;

  const fullGallery = [
    {
      id: 1,
      title: 'Playing with Toys & Blocks',
      category: 'playtime',
      image: '/assets/kids-play.jpg',
      desc: 'Developing spatial reasoning, collaboration and fine motor coordination through colorful building toys.'
    },
    {
      id: 2,
      title: 'Creative Classroom Activities',
      category: 'classroom',
      image: '/assets/gallery-classroom.svg',
      desc: 'Hands-on paper craft, finger painting, letter recognition and cheerful group problem solving.'
    },
    {
      id: 3,
      title: 'Students in School Uniforms',
      category: 'campus',
      image: '/assets/hero-kids.jpg',
      desc: 'Smart, proud and radiant young champs geared up in their classic navy blue uniforms ready to excel.'
    },
    {
      id: 4,
      title: 'School Transportation Bus',
      category: 'transport',
      image: '/assets/gallery-bus.svg',
      desc: 'GPS-tracked, speed-regulated school buses accompanied by gentle caretakers and strict safety protocols.'
    },
    {
      id: 5,
      title: 'Learning with Teachers',
      category: 'classroom',
      image: '/assets/gallery-teacher.svg',
      desc: 'Affectionate guidance, interactive story reading sessions and phonics adventures with nurturing educators.'
    },
    {
      id: 6,
      title: 'Joyful Playground Play',
      category: 'playtime',
      image: '/assets/gallery-playground.svg',
      desc: 'Sunshine, green lawns, custom toddler slides and swings fostering gross motor agility and team sports.'
    },
    {
      id: 7,
      title: 'Campus Front Welcome',
      category: 'campus',
      image: '/assets/school-building.jpg',
      desc: 'Modern, vibrant architecture featuring sunlit classrooms, CCTV surveillance and gated security.'
    },
    {
      id: 8,
      title: 'Early Childhood Toy Playroom',
      category: 'playtime',
      image: '/assets/gallery-toys.svg',
      desc: 'Specially designed soft-cushioned playroom equipped with non-toxic wooden puzzles and teddy bears.'
    },
    {
      id: 9,
      title: 'Little Champs Assemble',
      category: 'campus',
      image: '/assets/gallery-uniform.svg',
      desc: 'Morning prayers, national anthem, theme presentations and star student badge awards.'
    }
  ];

  const filteredPhotos = selectedCategory === 'all' 
    ? fullGallery 
    : fullGallery.filter(item => item.category === selectedCategory);

  const openLightbox = (index) => {
    setActivePhotoIndex(index);
    setLightboxActive(true);
  };

  const handleNext = () => {
    setActivePhotoIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  const handlePrev = () => {
    setActivePhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="gallery-modal-card" onClick={e => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close Gallery">
          ✕
        </button>

        {!lightboxActive ? (
          <>
            <div className="gallery-modal-header">
              <span className="gallery-badge-top">📸 PHOTO ARCHIVES</span>
              <h3 className="gallery-modal-title">Little Champs Complete Gallery</h3>
              <p className="gallery-modal-subtitle">
                Explore every chapter of fun, curiosity and friendships at our Sivakasi campus.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="gallery-categories-bar">
              <button 
                className={`cat-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Moments ({fullGallery.length})
              </button>
              <button 
                className={`cat-btn ${selectedCategory === 'classroom' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('classroom')}
              >
                🎨 Classroom & Art
              </button>
              <button 
                className={`cat-btn ${selectedCategory === 'playtime' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('playtime')}
              >
                ⚽ Play & Sports
              </button>
              <button 
                className={`cat-btn ${selectedCategory === 'campus' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('campus')}
              >
                🏫 Campus Life
              </button>
              <button 
                className={`cat-btn ${selectedCategory === 'transport' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('transport')}
              >
                🚌 Transport
              </button>
            </div>

            {/* Grid of Photos */}
            <div className="gallery-modal-grid">
              {filteredPhotos.map((photo, index) => (
                <div 
                  key={photo.id} 
                  className="gallery-grid-item"
                  onClick={() => openLightbox(index)}
                >
                  <div className="item-img-container">
                    <img 
                      src={photo.image} 
                      alt={photo.title}
                      loading="lazy" 
                    />
                    <div className="item-overlay">
                      <span className="zoom-icon">🔍</span>
                      <h5>{photo.title}</h5>
                      <small>{photo.category.toUpperCase()}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Lightbox View */
          <div className="lightbox-view">
            <button className="btn-back-to-grid" onClick={() => setLightboxActive(false)}>
              ← Back to Grid
            </button>

            <div className="lightbox-main-stage">
              <button className="lightbox-nav-btn prev" onClick={handlePrev}>
                ‹
              </button>

              <div className="lightbox-image-box">
                <img 
                  src={filteredPhotos[activePhotoIndex].image} 
                  alt={filteredPhotos[activePhotoIndex].title} 
                  className="lightbox-hero-img"
                />
              </div>

              <button className="lightbox-nav-btn next" onClick={handleNext}>
                ›
              </button>
            </div>

            <div className="lightbox-caption">
              <h4>{filteredPhotos[activePhotoIndex].title}</h4>
              <p>{filteredPhotos[activePhotoIndex].desc}</p>
              <span className="lightbox-counter">
                Photo {activePhotoIndex + 1} of {filteredPhotos.length}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
