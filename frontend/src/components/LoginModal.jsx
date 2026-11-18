import React, { useState } from 'react';
import './LoginModal.css';

export default function LoginModal({ isOpen, onClose }) {
  const [role, setRole] = useState('parent'); // 'parent' or 'staff'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoggedIn(true);
  };

  const fillDemo = () => {
    if (role === 'parent') {
      setEmail('parent@littlechamps.in');
      setPassword('champs2026');
    } else {
      setEmail('staff@littlechamps.in');
      setPassword('teacher2026');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="login-modal-card" onClick={e => e.stopPropagation()}>
        {/* Close button */}
        <button 
          className="modal-close-btn" 
          onClick={onClose}
          aria-label="Close dialog"
        >
          ✕
        </button>

        {!isLoggedIn ? (
          <>
            <div className="login-header">
              <div className="login-logo-box">
                <img 
                  src="/assets/logo.webp" 
                  alt="Little Champs Logo" 
                  className="login-school-logo"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
              <h3 className="login-title">Portal Login</h3>
              <p className="login-subtitle">
                Access student reports, attendance, fees & teacher communications
              </p>
            </div>

            {/* Role Switcher Tabs */}
            <div className="login-role-tabs">
              <button 
                type="button"
                className={`role-tab ${role === 'parent' ? 'active' : ''}`}
                onClick={() => setRole('parent')}
              >
                <span>👨‍👩‍👧 Parent / Student</span>
              </button>
              <button 
                type="button"
                className={`role-tab ${role === 'staff' ? 'active' : ''}`}
                onClick={() => setRole('staff')}
              >
                <span>👩‍🏫 Teacher / Staff</span>
              </button>
            </div>

            <form onSubmit={handleLogin} className="login-form">
              <div className="form-group">
                <label htmlFor="loginEmail">
                  {role === 'parent' ? 'Student ID or Parent Email' : 'Staff Email / Username'}
                </label>
                <input 
                  type="text" 
                  id="loginEmail"
                  placeholder={role === 'parent' ? 'e.g. parent@littlechamps.in' : 'e.g. staff@littlechamps.in'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <div className="label-with-link">
                  <label htmlFor="loginPass">Password</label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Password reset link sent to your registered mobile number.'); }} className="forgot-pass-link">
                    Forgot?
                  </a>
                </div>
                <input 
                  type="password" 
                  id="loginPass"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="login-meta-row">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember my login</span>
                </label>
                
                <button type="button" className="btn-demo-fill" onClick={fillDemo}>
                  Auto-fill Demo 🔑
                </button>
              </div>

              <button type="submit" className="btn-primary-purple login-submit-btn">
                <span>Sign In</span>
                <span>→</span>
              </button>
            </form>

            <div className="login-footer-help">
              <span>New to Little Champs?</span>
              <a href="#contact" onClick={(e) => { e.preventDefault(); onClose(); const el = document.getElementById('contact'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }}>
                Contact School Admin for Credentials
              </a>
            </div>
          </>
        ) : (
          <div className="login-success-state">
            <div className="success-badge-icon">✅</div>
            <h3 className="login-title">Welcome back!</h3>
            <p className="login-subtitle">
              You are signed in as <strong>{email}</strong> ({role.toUpperCase()})
            </p>
            <div className="demo-dashboard-preview">
              <p>📊 <strong>Student:</strong> Aarav Sharma (UKG-A)</p>
              <p>📅 <strong>Today's Attendance:</strong> Present (98.4%)</p>
              <p>🎨 <strong>Upcoming Activity:</strong> Finger Painting Contest (Friday)</p>
            </div>
            <button className="btn-primary-purple" onClick={handleLogout}>
              Logout / Close Portal
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
