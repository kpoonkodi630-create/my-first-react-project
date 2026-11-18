import React from 'react';
import './Stats.css';

export default function Stats() {
  const statsData = [
    {
      id: 1,
      icon: '/assets/stat-students.svg',
      number: '5000+',
      label: 'Happy Students',
      theme: 'blue',
      subtitle: 'Nurtured with love & care'
    },
    {
      id: 2,
      icon: '/assets/stat-trophy.svg',
      number: '25+',
      label: 'Years of Excellence',
      theme: 'yellow',
      subtitle: 'Pioneers in early schooling'
    },
    {
      id: 3,
      icon: '/assets/stat-book.svg',
      number: '100+',
      label: 'Activities & Programs',
      theme: 'purple',
      subtitle: 'Holistic child development'
    },
    {
      id: 4,
      icon: '/assets/stat-star.svg',
      number: '98%',
      label: 'Parent Satisfaction',
      theme: 'pink',
      subtitle: 'Trusted by loving families'
    }
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {statsData.map((stat) => (
            <div 
              key={stat.id} 
              className={`stat-card stat-theme-${stat.theme}`}
            >
              <div className="stat-icon-wrapper">
                <img 
                  src={stat.icon} 
                  alt={stat.label} 
                  className="stat-icon-img"
                />
              </div>
              <div className="stat-info">
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
                <span className="stat-subtitle">{stat.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
