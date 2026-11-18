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
      badgeColor: '#FFE4E8'
    },
    {
      id: 'nursery',
      title: 'Nursery',
      age: '2.5 - 3.5 Yrs',
      icon: '/assets/prog-nursery.svg',
      desc: 'Speech building, colors, creative arts & joyful storytelling.',
      badgeColor: '#E0F2FE'
    },
    {
      id: 'lkg',
      title: 'LKG',
      age: '3.5 - 4.5 Yrs',
      icon: '/assets/prog-lkg.svg',
      desc: 'Phonics discovery, counting, writing readiness & puzzles.',
      badgeColor: '#FEF9C3'
    },
    {
      id: 'ukg',
      title: 'UKG',
      age: '4.5 - 5.5 Yrs',
      icon: '/assets/prog-ukg.svg',
      desc: 'Early reading, science curiosity, mental math & teamwork.',
      badgeColor: '#F3E8FF'
    },
    {
      id: 'primary',
      title: 'Primary',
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
          <span className="section-badge">GROWTH MILESTONES</span>
          <h2 className="section-title">Our Programs</h2>
          <p className="section-subtitle">
            Carefully curated learning curricula designed to spark wonder, inspire confidence, and unlock every child's unique potential.
          </p>
        </div>

        {/* Pink-Colored Program Card with 5 Programs & Vertical Separators */}
        <div className="pink-programs-card">
          <div className="programs-horizontal-row">
            {programsData.map((prog, index) => (
              <React.Fragment key={prog.id}>
                {/* Program Item */}
                <div className="program-item">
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
                    <span>Apply Now</span>
                    <span className="arrow-sym">→</span>
                  </button>
                </div>

                {/* Vertical Separator between items (not after last item) */}
                {index < programsData.length - 1 && (
                  <div className="programs-vertical-separator"></div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Bottom Card Footer Strip */}
          <div className="pink-card-footer">
            <div className="footer-callout">
              <span className="callout-icon">💡</span>
              <span>Need help choosing the right program for your child?</span>
            </div>
            <button 
              className="pink-card-enroll-btn"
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
