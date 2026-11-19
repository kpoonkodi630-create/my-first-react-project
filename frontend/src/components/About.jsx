import React from 'react';
import './About.css';

export default function About({ onOpenAbout }) {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: School Campus Real Photograph */}
          <div className="about-image-column">
            <div className="about-image-card">
              <img 
                src="/assets/school-building.jpg" 
                alt="Genuine photograph of Little Champs Kids School Campus" 
                className="about-building-img"
                onError={(e) => {
                  e.target.src = '/assets/classroom-studying.jpg';
                }}
              />
              
              {/* Static Experience Badge */}
              <div className="about-experience-badge">
                <span className="exp-number">25+</span>
                <span className="exp-text">Years of Trusted Schooling</span>
              </div>
            </div>
          </div>

          {/* Right Column: About Content */}
          <div className="about-content-column">
            <div className="about-badge">
              <span>About Little Champs</span>
            </div>

            <h2 className="about-title">
              About Our School
            </h2>

            <p className="about-main-text">
              Little Champs Kids School provides a nurturing environment for every child to learn, explore and achieve their dreams.
            </p>

            <p className="about-secondary-text">
              Founded on the belief that early childhood education lays the foundation for lifelong success, our school combines playful discovery, foundational academics, and social-emotional growth to help every student flourish with confidence and character.
            </p>

            {/* Feature Checklist */}
            <div className="about-features-grid">
              <div className="about-feature-item">
                <div className="feature-check-icon">✓</div>
                <div>
                  <strong>Activity-Based Curriculum</strong>
                  <p>Learn through sensory games, music, drama & arts.</p>
                </div>
              </div>

              <div className="about-feature-item">
                <div className="feature-check-icon">✓</div>
                <div>
                  <strong>Caring & Certified Educators</strong>
                  <p>Attentive mentors dedicated to every child's pace.</p>
                </div>
              </div>

              <div className="about-feature-item">
                <div className="feature-check-icon">✓</div>
                <div>
                  <strong>Safe & Loving Environment</strong>
                  <p>CCTV monitored, sanitized playrooms & clean cafeteria.</p>
                </div>
              </div>

              <div className="about-feature-item">
                <div className="feature-check-icon">✓</div>
                <div>
                  <strong>Smart Playgrounds & Labs</strong>
                  <p>Designed for physical agility, balance, and motor skills.</p>
                </div>
              </div>
            </div>

            {/* Know More Action Button */}
            <div className="about-action-wrapper">
              <button 
                className="btn-primary-navy about-know-more-btn"
                onClick={onOpenAbout}
              >
                Know More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
