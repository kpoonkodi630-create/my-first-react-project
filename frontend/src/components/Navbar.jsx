import React, { useState, useEffect } from 'react';
import './Navbar.css';
import logoImg from '../assets/logo.jpg';

export default function Navbar({ onOpenLogin, onOpenEnroll }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand Logo & Name */}
        <div className="navbar-brand" onClick={() => scrollToSection('home')}>
          <div className="logo-wrapper">
            <img 
              src={logoImg} 
              alt="Little Champs Logo" 
              className="navbar-logo-img"
              onError={(e) => {
                e.target.style.display = 'none';
              }} 
            />
          </div>
          <div className="brand-text-container">
            <div className="brand-school-title">
              <span className="brand-main">Little Champs</span>
              <span className="brand-sub">Kids School</span>
            </div>
            <span className="brand-tagline">Play • Learn • Grow</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="navbar-menu">
          <button 
            className="nav-link-btn" 
            onClick={() => scrollToSection('home')}
          >
            Home
          </button>

          <button 
            className="nav-link-btn" 
            onClick={() => scrollToSection('about')}
          >
            About Us
          </button>

          {/* Admissions Dropdown */}
          <div 
            className={`nav-dropdown ${activeDropdown === 'admissions' ? 'open' : ''}`}
            onMouseEnter={() => setActiveDropdown('admissions')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button 
              className="nav-link-btn dropdown-toggle"
              onClick={() => toggleDropdown('admissions')}
            >
              Admissions
              <svg className="dropdown-caret" viewBox="0 0 24 24" width="16" height="16">
                <path fill="currentColor" d="M7 10l5 5 5-5z" />
              </svg>
            </button>
            <div className="dropdown-menu">
              <a 
                href="#admissions" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  setActiveDropdown(null); 
                  if (onOpenEnroll) onOpenEnroll(); 
                }}
                className="dropdown-item highlight"
              >
                <span className="item-icon">📝</span>
                <div>
                  <strong>Apply Online</strong>
                  <small>Start your child's journey</small>
                </div>
              </a>
              <a 
                href="#process" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  scrollToSection('about'); 
                }}
                className="dropdown-item"
              >
                <span className="item-icon">🎯</span>
                <div>
                  <strong>Admission Process</strong>
                  <small>Step-by-step guidance</small>
                </div>
              </a>
              <a 
                href="#criteria" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  scrollToSection('programs'); 
                }}
                className="dropdown-item"
              >
                <span className="item-icon">👶</span>
                <div>
                  <strong>Age & Eligibility</strong>
                  <small>Grade-wise age criteria</small>
                </div>
              </a>
              <a 
                href="#fees" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  if (onOpenEnroll) onOpenEnroll(); 
                }}
                className="dropdown-item"
              >
                <span className="item-icon">💳</span>
                <div>
                  <strong>Fee Structure</strong>
                  <small>Transparent & affordable</small>
                </div>
              </a>
            </div>
          </div>

          {/* Our Programs Dropdown */}
          <div 
            className={`nav-dropdown ${activeDropdown === 'programs' ? 'open' : ''}`}
            onMouseEnter={() => setActiveDropdown('programs')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button 
              className="nav-link-btn dropdown-toggle"
              onClick={() => toggleDropdown('programs')}
            >
              Our Programs
              <svg className="dropdown-caret" viewBox="0 0 24 24" width="16" height="16">
                <path fill="currentColor" d="M7 10l5 5 5-5z" />
              </svg>
            </button>
            <div className="dropdown-menu">
              <a 
                href="#programs" 
                onClick={(e) => { e.preventDefault(); scrollToSection('programs'); }}
                className="dropdown-item"
              >
                <span className="item-icon">🧸</span>
                <div>
                  <strong>Play School</strong>
                  <small>Age: 1.5 - 2.5 Years</small>
                </div>
              </a>
              <a 
                href="#programs" 
                onClick={(e) => { e.preventDefault(); scrollToSection('programs'); }}
                className="dropdown-item"
              >
                <span className="item-icon">🎨</span>
                <div>
                  <strong>Nursery</strong>
                  <small>Age: 2.5 - 3.5 Years</small>
                </div>
              </a>
              <a 
                href="#programs" 
                onClick={(e) => { e.preventDefault(); scrollToSection('programs'); }}
                className="dropdown-item"
              >
                <span className="item-icon">🔢</span>
                <div>
                  <strong>LKG (Junior KG)</strong>
                  <small>Age: 3.5 - 4.5 Years</small>
                </div>
              </a>
              <a 
                href="#programs" 
                onClick={(e) => { e.preventDefault(); scrollToSection('programs'); }}
                className="dropdown-item"
              >
                <span className="item-icon">📚</span>
                <div>
                  <strong>UKG (Senior KG)</strong>
                  <small>Age: 4.5 - 5.5 Years</small>
                </div>
              </a>
              <a 
                href="#programs" 
                onClick={(e) => { e.preventDefault(); scrollToSection('programs'); }}
                className="dropdown-item"
              >
                <span className="item-icon">🎓</span>
                <div>
                  <strong>Primary School</strong>
                  <small>Grade 1 to Grade 5</small>
                </div>
              </a>
            </div>
          </div>

          <button 
            className="nav-link-btn" 
            onClick={() => scrollToSection('gallery')}
          >
            Gallery
          </button>

          <button 
            className="nav-link-btn" 
            onClick={() => scrollToSection('contact')}
          >
            Contact
          </button>
        </nav>

        {/* Right Action: Login Button */}
        <div className="navbar-actions">
          <button 
            className="navbar-login-btn"
            onClick={onOpenLogin}
            aria-label="Login to portal"
          >
            <svg 
              className="user-icon" 
              viewBox="0 0 24 24" 
              width="18" 
              height="18" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Login</span>
          </button>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button 
            className={`hamburger-btn ${mobileMenuOpen ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-content">
          <button 
            className="mobile-nav-link" 
            onClick={() => scrollToSection('home')}
          >
            🏡 Home
          </button>
          <button 
            className="mobile-nav-link" 
            onClick={() => scrollToSection('about')}
          >
            🌟 About Us
          </button>
          
          <div className="mobile-dropdown-group">
            <div 
              className="mobile-nav-link mobile-dropdown-title"
              onClick={() => toggleDropdown('mobile-admissions')}
            >
              <span>📋 Admissions</span>
              <span>{activeDropdown === 'mobile-admissions' ? '▲' : '▼'}</span>
            </div>
            {activeDropdown === 'mobile-admissions' && (
              <div className="mobile-sublinks">
                <button onClick={() => { setMobileMenuOpen(false); onOpenEnroll(); }}>
                  📝 Online Admission Form
                </button>
                <button onClick={() => scrollToSection('about')}>
                  🎯 Admission Process
                </button>
                <button onClick={() => scrollToSection('programs')}>
                  👶 Age Criteria
                </button>
              </div>
            )}
          </div>

          <div className="mobile-dropdown-group">
            <div 
              className="mobile-nav-link mobile-dropdown-title"
              onClick={() => toggleDropdown('mobile-programs')}
            >
              <span>🎒 Our Programs</span>
              <span>{activeDropdown === 'mobile-programs' ? '▲' : '▼'}</span>
            </div>
            {activeDropdown === 'mobile-programs' && (
              <div className="mobile-sublinks">
                <button onClick={() => scrollToSection('programs')}>🧸 Play School (1.5-2.5y)</button>
                <button onClick={() => scrollToSection('programs')}>🎨 Nursery (2.5-3.5y)</button>
                <button onClick={() => scrollToSection('programs')}>🔢 LKG (3.5-4.5y)</button>
                <button onClick={() => scrollToSection('programs')}>📚 UKG (4.5-5.5y)</button>
                <button onClick={() => scrollToSection('programs')}>🎓 Primary (Grades 1-5)</button>
              </div>
            )}
          </div>

          <button 
            className="mobile-nav-link" 
            onClick={() => scrollToSection('gallery')}
          >
            🎨 Gallery
          </button>
          <button 
            className="mobile-nav-link" 
            onClick={() => scrollToSection('contact')}
          >
            📞 Contact
          </button>

          <div className="mobile-action-buttons">
            <button 
              className="navbar-login-btn mobile-login-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
            >
              <svg className="user-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>Login to Portal</span>
            </button>
            <button 
              className="btn-primary-pink mobile-enroll-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnroll();
              }}
            >
              ✨ Enroll Now
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
