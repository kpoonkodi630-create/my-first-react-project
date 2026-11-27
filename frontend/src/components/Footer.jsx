import React from 'react';
import './Footer.css';
import logoImg from '../assets/logo.jpg';

export default function Footer({ onOpenPrivacy, onOpenTerms }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 85;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer id="contact" className="footer-section">
      {/* Top Wave */}
      <div className="footer-wave-top">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="footer-wave-svg">
          <path 
            fill="#FDF9FF" 
            d="M0,32L60,42.7C120,53,240,75,360,69.3C480,64,600,32,720,26.7C840,21,960,43,1080,53.3C1200,64,1320,64,1380,64L1440,64L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
          ></path>
        </svg>
      </div>

      <div className="container footer-container">
        <div className="footer-grid">
          {/* Column 1 – School Logo */}
          <div className="footer-col col-brand">
            <div className="footer-brand" onClick={() => scrollToSection('home')}>
              <div className="footer-logo-box">
                <img 
                  src={logoImg} 
                  alt="Little Champs Kids School Logo" 
                  className="footer-logo-img"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
              <div className="footer-brand-title">
                <span className="brand-title-top">Little Champs</span>
                <span className="brand-title-bottom">Kids School</span>
              </div>
            </div>

            <p className="footer-tagline">
              Play • Learn • Grow
            </p>

            <p className="footer-about-snippet">
              A premier early childhood learning sanctuary nurturing joyful young minds through love, safety, creative discovery and active play.
            </p>
          </div>

          {/* Column 2 – Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-heading">Quick Links</h4>
            <ul className="footer-links-list">
              <li>
                <button onClick={() => scrollToSection('home')}>
                  <span className="link-bullet">🌸</span> Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')}>
                  <span className="link-bullet">🌸</span> About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('programs')}>
                  <span className="link-bullet">🌸</span> Our Programs
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('gallery')}>
                  <span className="link-bullet">🌸</span> Gallery
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')}>
                  <span className="link-bullet">🌸</span> Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 – Contact Us */}
          <div className="footer-col">
            <h4 className="footer-col-heading">Contact Us</h4>
            <div className="footer-contact-list">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <strong>Phone:</strong>
                  <a href="tel:+919790672917" className="contact-link">+91 9790672917</a>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <div>
                  <strong>Email:</strong>
                  <a href="mailto:info@littlechamps.in" className="contact-link">info@littlechamps.in</a>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <strong>Location:</strong>
                  <p>Sivakasi, Tamil Nadu, India</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">⏰</span>
                <div>
                  <strong>Working Hours:</strong>
                  <p>Mon - Sat: 8:30 AM - 3:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4 – Follow Us */}
          <div className="footer-col">
            <h4 className="footer-col-heading">Follow Us</h4>
            <p className="social-intro">
              Connect with our happy school family for updates, photos & event announcements!
            </p>

            <div className="footer-social-links">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="social-btn facebook"
                aria-label="Facebook"
              >
                <span className="social-icon">f</span>
                <span>Facebook</span>
              </a>

              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="social-btn instagram"
                aria-label="Instagram"
              >
                <span className="social-icon">📷</span>
                <span>Instagram</span>
              </a>

              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer" 
                className="social-btn youtube"
                aria-label="YouTube"
              >
                <span className="social-icon">▶</span>
                <span>YouTube</span>
              </a>

              <a 
                href="https://whatsapp.com" 
                target="_blank" 
                rel="noreferrer" 
                className="social-btn whatsapp"
                aria-label="WhatsApp"
              >
                <span className="social-icon">💬</span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © 2026 <strong>Little Champs Kids School</strong>. All Rights Reserved.
          </p>

          <div className="footer-legal-links">
            <button 
              className="legal-link-btn"
              onClick={onOpenPrivacy}
            >
              Privacy Policy
            </button>
            <span className="legal-sep">•</span>
            <button 
              className="legal-link-btn"
              onClick={onOpenTerms}
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
