import React from 'react';
import './Hero.css';

export default function Hero({ onOpenEnroll }) {
  const scrollToAbout = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      const navOffset = 85;
      const elementPosition = aboutEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        {/* Left Side Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <span>Welcome to</span>
          </div>

          <h1 className="hero-title">
            <span className="title-champs">Little Champs</span>
            <span className="title-school">Kids School</span>
          </h1>

          <p className="hero-tagline-text">
            A happy place to learn, play and grow together!
          </p>

          <p className="hero-description">
            Providing a caring, secure, and inspiring educational environment for early learners in India. 
            We focus on holistic foundational development, values, creative curiosity, and academic readiness.
          </p>

          <div className="hero-buttons">
            <button 
              className="btn-primary-pink hero-btn-enroll"
              onClick={onOpenEnroll}
            >
              Enroll Now
            </button>

            <button 
              className="btn-outline-navy hero-btn-learn"
              onClick={scrollToAbout}
            >
              Learn More
            </button>
          </div>

          {/* Highlights Mini Pills */}
          <div className="hero-features-strip">
            <div className="feature-pill">
              <span className="pill-dot green"></span>
              <span>Admissions Open 2026-27</span>
            </div>
            <div className="feature-pill">
              <span className="pill-dot blue"></span>
              <span>Activity-Based Curriculum</span>
            </div>
            <div className="feature-pill">
              <span className="pill-dot pink"></span>
              <span>100% Safe Campus</span>
            </div>
          </div>
        </div>

        {/* Right Side Real Photograph */}
        <div className="hero-visual">
          <div className="hero-card-frame">
            {/* Real Indian School Children Photograph */}
            <div className="hero-img-wrapper">
              <img 
                src="/assets/hero-indian-kids.jpg" 
                alt="Genuine photograph of Indian school children in uniforms smiling at Little Champs Kids School" 
                className="hero-main-img"
                onError={(e) => {
                  e.target.src = '/assets/classroom-studying.jpg';
                }}
              />
            </div>

            {/* Static Highlights Box Below Image */}
            <div className="hero-card-meta">
              <div className="meta-item">
                <span className="meta-title">Safe & Caring</span>
                <span className="meta-desc">Nurturing preschool environment</span>
              </div>
              <div className="meta-divider"></div>
              <div className="meta-item">
                <span className="meta-title">Holistic Growth</span>
                <span className="meta-desc">Academics, arts & physical play</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
