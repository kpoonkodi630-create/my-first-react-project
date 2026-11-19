import React from 'react';
import './Programs.css';

export default function Programs({ onOpenEnroll, onSelectProgram }) {
  const programsData = [
    {
      id: 'playschool',
      title: 'Play School',
      age: '1.5 - 2.5 Yrs',
      icon: '/assets/prog-playschool.svg',
      desc: 'Sensory play, rhythm, motor skills & playful social bonding.',
      badgeColor: '#E0F2FE'
    },
    {
      id: 'nursery',
      title: 'Nursery',
      age: '2.5 - 3.5 Yrs',
      icon: '/assets/prog-nursery.svg',
      desc: 'Speech building, colors, creative arts & joyful storytelling.',
      badgeColor: '#FFF1F4'
    },
    {
      id: 'lkg',
      title: 'LKG',
      age: '3.5 - 4.5 Yrs',
      icon: '/assets/prog-lkg.svg',
      desc: 'Phonics discovery, counting, writing readiness & puzzles.',
      badgeColor: '#FEF3C7'
    },
    {
      id: 'ukg',
      title: 'UKG',
      age: '4.5 - 5.5 Yrs',
      icon: '/assets/prog-ukg.svg',
      desc: 'Early reading, science curiosity, mental math & teamwork.',
      badgeColor: '#E0F2FE'
    },
    {
      id: 'primary',
      title: 'Primary School',
      age: 'Class 1 to 5',
      icon: '/assets/prog-primary.svg',
      desc: 'Comprehensive academics, STEM, computers & athletics.',
      badgeColor: '#DCFCE7'
    }
  ];

  return (
    <section id="programs" className="programs-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">ACADEMIC PATHWAYS</span>
          <h2 className="section-title">Our Programs</h2>
          <p className="section-subtitle">
            Carefully curated learning curricula designed to spark wonder, inspire confidence, and unlock every child's unique potential.
          </p>
        </div>

        {/* Professional Programs Container */}
        <div className="programs-container-card">
          <div className="programs-horizontal-row">
            {programsData.map((prog) => (
              <div key={prog.id} className="program-item">
                <div className="program-icon-wrapper">
                  <img 
                    src={prog.icon} 
                    alt={prog.title} 
                    className="program-icon-img"
                  />
                </div>

                <span 
                  className="program-age-pill"
                  style={{ backgroundColor: prog.badgeColor }}
                >
                  {prog.age}
                </span>

                <h3 className="program-title">{prog.title}</h3>

                <p className="program-desc">{prog.desc}</p>

                <button 
                  className="program-action-btn"
                  onClick={() => {
                    if (onSelectProgram) onSelectProgram(prog);
                    else if (onOpenEnroll) onOpenEnroll();
                  }}
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          {/* Bottom Card Footer Strip */}
          <div className="programs-card-footer">
            <div className="footer-callout">
              <span className="callout-icon">ℹ️</span>
              <span>Need help choosing the right program for your child?</span>
            </div>
            <button 
              className="programs-counsel-btn"
              onClick={onOpenEnroll}
            >
              Get Free Admission Counseling
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
