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
      {/* Cartoon Background Elements */}
      <div className="hero-bg-decorations">
        {/* Cartoon Sun */}
        <div className="cartoon-sun">
          <div className="sun-core"></div>
          <div className="sun-ray ray-1"></div>
          <div className="sun-ray ray-2"></div>
          <div className="sun-ray ray-3"></div>
          <div className="sun-ray ray-4"></div>
        </div>

        {/* Floating Clouds */}
        <div className="cartoon-cloud cloud-1">
          <div className="cloud-bubble cb-1"></div>
          <div className="cloud-bubble cb-2"></div>
          <div className="cloud-bubble cb-3"></div>
        </div>
        <div className="cartoon-cloud cloud-2">
          <div className="cloud-bubble cb-1"></div>
          <div className="cloud-bubble cb-2"></div>
          <div className="cloud-bubble cb-3"></div>
        </div>
        <div className="cartoon-cloud cloud-3">
          <div className="cloud-bubble cb-1"></div>
          <div className="cloud-bubble cb-2"></div>
        </div>

        {/* Floating Sparkles & Butterflies */}
        <div className="floating-item butterfly-1">🦋</div>
        <div className="floating-item butterfly-2">🦋</div>
        <div className="floating-item star-1">⭐</div>
        <div className="floating-item star-2">✨</div>
        <div className="floating-item balloon-1">🎈</div>
      </div>

      <div className="container hero-container">
        {/* Left Side Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-sparkle">✨</span>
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
            Where curiosity turns into creativity and tiny steps lead to giant dreams. 
            Providing a vibrant, loving and joyful foundational education for young learners.
          </p>

          <div className="hero-buttons">
            <button 
              className="btn-primary-pink hero-btn-enroll"
              onClick={onOpenEnroll}
            >
              <span>Enroll Now</span>
              <span className="btn-icon">🚀</span>
            </button>

            <button 
              className="btn-outline-purple hero-btn-learn"
              onClick={scrollToAbout}
            >
              <span>Learn More</span>
              <span className="btn-icon">📖</span>
            </button>
          </div>

          {/* Highlights Mini Pills */}
          <div className="hero-features-strip">
            <div className="feature-pill">
              <span className="pill-dot green"></span>
              <span>Admissions Open 2026-27</span>
            </div>
            <div className="feature-pill">
              <span className="pill-dot purple"></span>
              <span>Play-Way Method</span>
            </div>
            <div className="feature-pill">
              <span className="pill-dot pink"></span>
              <span>Safe Campus</span>
            </div>
          </div>
        </div>

        {/* Right Side Image & Wooden Board */}
        <div className="hero-visual">
          <div className="hero-card-frame">
            {/* Wooden Board - Dream Big Learn Big */}
            <div className="wooden-board-container floating-element">
              <img 
                src="/assets/wooden-board.svg" 
                alt="Dream Big Learn Big Wooden Board" 
                className="wooden-board-img"
              />
            </div>

            {/* Main Kids Illustration/Photo */}
            <div className="hero-img-wrapper">
              <img 
                src="/assets/hero-kids.jpg" 
                alt="Happy school children wearing blue uniforms at Little Champs Kids School" 
                className="hero-main-img"
              />
              <div className="hero-img-overlay-glow"></div>
            </div>

            {/* Corner Badges */}
            <div className="hero-floating-badge badge-fun">
              <span className="badge-emoji">🎉</span>
              <div>
                <strong>100% Fun</strong>
                <small>Joyful Learning</small>
              </div>
            </div>

            <div className="hero-floating-badge badge-activities">
              <span className="badge-emoji">🎨</span>
              <div>
                <strong>Creative Minds</strong>
                <small>Art • Music • Sports</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Wave Transition */}
      <div className="hero-wave-bottom">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="wave-svg">
          <path 
            fill="#FFFFFF" 
            d="M0,32L48,48C96,64,192,96,288,96C384,96,480,64,576,48C672,32,768,32,864,48C960,64,1056,96,1152,96C1248,96,1344,64,1392,48L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}
