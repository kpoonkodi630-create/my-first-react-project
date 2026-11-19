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
      title: 'Classroom Study Session',
      category: 'classroom',
      image: '/assets/classroom-studying.jpg',
      desc: 'Indian school children actively learning together in a disciplined, joyful classroom environment.'
    },
    {
      id: 2,
      title: 'Kids on the School Playground',
      category: 'playtime',
      image: '/assets/playground-play.jpg',
      desc: 'Students enjoying active outdoor playtime and sports fostering physical fitness, collaboration and agility.'
    },
    {
      id: 3,
      title: 'Teacher Guiding Students',
      category: 'classroom',
      image: '/assets/teacher-teaching.jpg',
      desc: 'Attentive, qualified school teachers imparting lessons with care, empathy, and personalized guidance.'
    },
    {
      id: 4,
      title: 'Children in School Library',
      category: 'library',
      image: '/assets/library-reading.jpg',
      desc: 'Young learners exploring storybooks, picture encyclopedias, and literature in our quiet reading corner.'
    },
    {
      id: 5,
      title: 'Arts & Crafts Activity',
      category: 'activities',
      image: '/assets/arts-crafts.jpg',
      desc: 'Children participating in drawing, coloring, and creative craft sessions that unlock creative imagination.'
    },
    {
      id: 6,
      title: 'School Co-Curricular Activities',
      category: 'activities',
      image: '/assets/school-activities.jpg',
      desc: 'Group participation in school events, moral instruction, morning assembly, and team exercises.'
    },
    {
      id: 7,
      title: 'Students in School Uniforms',
      category: 'campus',
      image: '/assets/hero-indian-kids.jpg',
      desc: 'Indian school students in neat uniforms, showcasing discipline, pride, and belonging at Little Champs.'
    },
    {
      id: 8,
      title: 'Safe School Transportation',
      category: 'transport',
      image: '/assets/school-bus.jpg',
      desc: 'Comfortable, GPS-enabled school transport buses with verified attendants for safe daily commutes.'
    },
    {
      id: 9,
      title: 'Primary Grade Learning',
      category: 'classroom',
      image: '/assets/classroom-elementary.jpg',
      desc: 'Foundational mathematics, language skills, science concepts, and interactive blackboard lessons.'
    },
    {
      id: 10,
      title: 'Early Childhood Toy Playroom',
      category: 'playtime',
      image: '/assets/kids-play.jpg',
      desc: 'Toddlers developing tactile and cognitive motor skills using non-toxic educational toys and blocks.'
    },
    {
      id: 11,
      title: 'School Campus & Facilities',
      category: 'campus',
      image: '/assets/school-building.jpg',
      desc: 'Secure, clean, well-ventilated campus building with dedicated play zones, classrooms, and CCTV coverage.'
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
              <span className="gallery-badge-top">REAL SCHOOL PHOTOGRAPHS</span>
              <h3 className="gallery-modal-title">Little Champs School Gallery</h3>
              <p className="gallery-modal-subtitle">
                Authentic photographic records of students, teachers, classrooms, libraries, and campus life.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="gallery-categories-bar">
              <button 
                className={`cat-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Photos ({fullGallery.length})
              </button>
              <button 
                className={`cat-btn ${selectedCategory === 'classroom' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('classroom')}
              >
                Classroom & Study
              </button>
              <button 
                className={`cat-btn ${selectedCategory === 'playtime' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('playtime')}
              >
                Playground & Games
              </button>
              <button 
                className={`cat-btn ${selectedCategory === 'library' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('library')}
              >
                Library & Reading
              </button>
              <button 
                className={`cat-btn ${selectedCategory === 'activities' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('activities')}
              >
                Arts & Activities
              </button>
              <button 
                className={`cat-btn ${selectedCategory === 'campus' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('campus')}
              >
                Campus Life
              </button>
              <button 
                className={`cat-btn ${selectedCategory === 'transport' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('transport')}
              >
                School Bus
              </button>
            </div>

            {/* Grid of Real Photos */}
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
                    <div className="item-caption-bar">
                      <h5 className="item-title">{photo.title}</h5>
                      <span className="item-cat-label">{photo.category.toUpperCase()}</span>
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
              ← Back to Gallery Grid
            </button>

            <div className="lightbox-main-stage">
              <button className="lightbox-nav-btn prev" onClick={handlePrev} aria-label="Previous image">
                ‹
              </button>

              <div className="lightbox-image-box">
                <img 
                  src={filteredPhotos[activePhotoIndex].image} 
                  alt={filteredPhotos[activePhotoIndex].title} 
                  className="lightbox-hero-img"
                />
              </div>

              <button className="lightbox-nav-btn next" onClick={handleNext} aria-label="Next image">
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
