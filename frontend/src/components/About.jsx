import React from 'react';
import './About.css';

export default function About({ onOpenAbout }) {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: School Building Image */}
          <div className="about-image-column">
            <div className="about-image-card">
              <img 
                src="/assets/school-building.jpg" 
                alt="Little Champs Kids School Building Campus" 
                className="about-building-img"
              />
              <div className="about-image-glow"></div>
              
              {/* Floating Experience Badge */}
              <div className="about-experience-badge">
                <span className="exp-number">25+</span>
                <span className="exp-text">Years of Trusted Education</span>
              </div>

              {/* Decorative mini badge */}
              <div className="about-safety-badge">
                <span className="safety-icon">🛡️</span>
                <span>100% Child-Safe Campus</span>
              </div>
            </div>
          </div>

          {/* Right Column: About Content */}
          <div className="about-content-column">
            <div className="about-badge">
              <span>🌟 Nurturing Future Champions</span>
            </div>

            <h2 className="about-title">
              About Our School
            </h2>

            <p className="about-main-text">
              Little Champs Kids School provides a nurturing environment for every child to learn, explore and achieve their dreams.
            </p>

            <p className="about-secondary-text">
              Founded on the belief that early childhood education lays the foundation for lifelong success, our school combines playful discovery, foundational academics, and social-emotional growth to help every toddler flourish with confidence and joy.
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
                className="btn-primary-purple about-know-more-btn"
                onClick={onOpenAbout}
              >
                <span>Know More</span>
                <svg className="btn-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
