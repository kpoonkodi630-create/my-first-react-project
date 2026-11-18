import React from 'react';
import './AboutModal.css';

export default function AboutModal({ isOpen, onClose, onOpenEnroll }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="about-modal-card" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="about-modal-hero">
          <div className="modal-logo-wrapper">
            <img src="/assets/logo.webp" alt="Little Champs Logo" className="modal-logo-img" />
          </div>
          <h3>Little Champs Kids School</h3>
          <p className="modal-tag">Play • Learn • Grow • Excel</p>
        </div>

        <div className="about-modal-body">
          <div className="modal-section-block">
            <h4>🌟 Our Educational Philosophy</h4>
            <p>
              At Little Champs, we recognize that each child possesses a unique spark of wonder. Our multi-sensory, play-based curriculum is designed based on proven global early childhood development benchmarks. We bridge the transition between tender home care and school life with joy, empathy, and individualized guidance.
            </p>
          </div>

          <div className="about-modal-pillars">
            <div className="pillar-item">
              <span className="pillar-icon">🎨</span>
              <h5>Creative Expression</h5>
              <p>Pottery, music, storytelling and tactile art mediums.</p>
            </div>
            <div className="pillar-item">
              <span className="pillar-icon">🧠</span>
              <h5>Foundational STEM</h5>
              <p>Logic blocks, number puzzles, counting abacus and nature labs.</p>
            </div>
            <div className="pillar-item">
              <span className="pillar-icon">🏃‍♂️</span>
              <h5>Physical & Motor Agility</h5>
              <p>Toddler yoga, balancing beams, dance routines and splash pool.</p>
            </div>
            <div className="pillar-item">
              <span className="pillar-icon">🤝</span>
              <h5>Social & Emotional Harmony</h5>
              <p>Sharing circles, values education, empathy building and etiquette.</p>
            </div>
          </div>

          <div className="modal-section-block">
            <h4>🏫 Campus & Safety Standards</h4>
            <ul className="modal-checklist">
              <li>🛡️ <strong>CCTV Monitored:</strong> 24/7 security surveillance covering every classroom, playground, and corridor.</li>
              <li>🩺 <strong>On-Campus Pediatric Nurse:</strong> First-aid certified medical staff always on duty.</li>
              <li>🚌 <strong>GPS Tracked Transport:</strong> Real-time bus tracking app for parents with verified female attendants.</li>
              <li>🧼 <strong>Non-Toxic Environment:</strong> Eco-friendly wooden toys, sanitized eating stations, and child-height restroom fittings.</li>
            </ul>
          </div>
        </div>

        <div className="about-modal-actions">
          <button className="btn-outline-purple" onClick={onClose}>
            Back to Site
          </button>
          <button 
            className="btn-primary-pink"
            onClick={() => {
              onClose();
              if (onOpenEnroll) onOpenEnroll();
            }}
          >
            Apply for Admission 🚀
          </button>
        </div>
      </div>
    </div>
  );
}
