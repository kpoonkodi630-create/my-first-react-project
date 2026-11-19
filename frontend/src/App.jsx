import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Programs from './components/Programs';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

// Modals
import EnrollModal from './components/EnrollModal';
import LoginModal from './components/LoginModal';
import GalleryModal from './components/GalleryModal';
import AboutModal from './components/AboutModal';
import PolicyModal from './components/PolicyModal';

import './App.css';

function App() {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState('playschool');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [galleryInitialIndex, setGalleryInitialIndex] = useState(0);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [policyModalType, setPolicyModalType] = useState(null); // 'privacy' | 'terms' | null

  const handleOpenEnroll = (programId = 'playschool') => {
    setSelectedProgram(programId);
    setEnrollModalOpen(true);
  };

  const handleOpenGallery = (index = 0) => {
    setGalleryInitialIndex(index);
    setGalleryModalOpen(true);
  };

  const handleOpenPrivacy = () => {
    setPolicyModalType('privacy');
  };

  const handleOpenTerms = () => {
    setPolicyModalType('terms');
  };

  return (
    <div className="app-main-layout">
      {/* 1. Full-width Navigation Bar */}
      <Navbar 
        onOpenLogin={() => setLoginModalOpen(true)}
        onOpenEnroll={() => handleOpenEnroll('playschool')}
      />
      

      <main className="main-content-flow">
        {/* 2. Hero Section */}
        <Hero 
          onOpenEnroll={() => handleOpenEnroll('playschool')}
        />

        {/* 3. School Statistics Section */}
        <Stats />

        {/* 4. About Our School Section */}
        <About 
          onOpenAbout={() => setAboutModalOpen(true)}
        />

        {/* 5. Our Programs Section */}
        <Programs 
          onOpenEnroll={() => handleOpenEnroll('playschool')}
          onSelectProgram={(prog) => handleOpenEnroll(prog.id)}
        />

        {/* 6. Our Gallery Section */}
        <Gallery 
          onOpenGallery={(index) => handleOpenGallery(index)}
        />
      </main>

      {/* 7. Footer Section */}
      <Footer 
        onOpenPrivacy={handleOpenPrivacy}
        onOpenTerms={handleOpenTerms}
      />

      {/* Floating Quick Action: Enroll Button for Easy Access */}
      <button 
        className="floating-quick-enroll"
        onClick={() => handleOpenEnroll('playschool')}
        aria-label="Quick Admissions Enquiry"
      >
        <span className="float-badge">Admissions Open</span>
        <span className="float-btn-content">
          <span className="float-icon">🎒</span>
          <span className="float-text">Enroll Now</span>
        </span>
      </button>

      {/* Interactive Modals */}
      <EnrollModal 
        isOpen={enrollModalOpen}
        onClose={() => setEnrollModalOpen(false)}
        preselectedProgram={selectedProgram}
      />

      <LoginModal 
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />

      <GalleryModal 
        isOpen={galleryModalOpen}
        onClose={() => setGalleryModalOpen(false)}
        initialIndex={galleryInitialIndex}
      />

      <AboutModal 
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        onOpenEnroll={() => handleOpenEnroll('playschool')}
      />

      <PolicyModal 
        isOpen={policyModalType !== null}
        onClose={() => setPolicyModalType(null)}
        type={policyModalType}
      />
    </div>
  );
}

export default App;
