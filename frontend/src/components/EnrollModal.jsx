import React, { useState } from 'react';
import './EnrollModal.css';

export default function EnrollModal({ isOpen, onClose, preselectedProgram }) {
  const [formData, setFormData] = useState({
    childName: '',
    dob: '',
    parentName: '',
    email: '',
    phone: '',
    program: preselectedProgram || 'playschool',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.childName || !formData.parentName || !formData.phone) {
      setErrorMsg('Please fill in all required fields (Child Name, Parent Name, Phone).');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      childName: '',
      dob: '',
      parentName: '',
      email: '',
      phone: '',
      program: 'playschool',
      message: ''
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="enroll-modal-card" onClick={e => e.stopPropagation()}>
        {/* Close Button */}
        <button 
          className="modal-close-btn" 
          onClick={onClose}
          aria-label="Close dialog"
        >
          ✕
        </button>

        {!submitted ? (
          <>
            <div className="enroll-header">
              <div className="enroll-icon-badge">🎒</div>
              <h3 className="enroll-title">Admission Enquiry</h3>
              <p className="enroll-subtitle">
                Take the first step to your child's joyful learning adventure at <strong>Little Champs Kids School</strong>.
              </p>
            </div>

            {errorMsg && (
              <div className="enroll-error-alert">
                ⚠️ {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="enroll-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="childName">Child's Full Name *</label>
                  <input 
                    type="text" 
                    id="childName"
                    name="childName"
                    placeholder="e.g. Aarav Sharma"
                    value={formData.childName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="dob">Date of Birth / Age</label>
                  <input 
                    type="date" 
                    id="dob"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="parentName">Parent / Guardian Name *</label>
                  <input 
                    type="text" 
                    id="parentName"
                    name="parentName"
                    placeholder="e.g. Priya Sharma"
                    value={formData.parentName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    placeholder="parent@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="program">Program Applying For *</label>
                  <select 
                    id="program"
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                  >
                    <option value="playschool">Play School (1.5 - 2.5 yrs)</option>
                    <option value="nursery">Nursery (2.5 - 3.5 yrs)</option>
                    <option value="lkg">LKG (3.5 - 4.5 yrs)</option>
                    <option value="ukg">UKG (4.5 - 5.5 yrs)</option>
                    <option value="primary">Primary (Class 1 to 5)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Questions or Specific Notes (Optional)</label>
                <textarea 
                  id="message"
                  name="message"
                  rows="3"
                  placeholder="Tell us about your child or any special requirements..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-pink btn-submit-enroll">
                  <span>Submit Application</span>
                  <span>✨</span>
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="enroll-success-state">
            <div className="success-icon-box">🎉</div>
            <h3 className="success-title">Enquiry Received!</h3>
            <p className="success-message">
              Thank you, <strong>{formData.parentName}</strong>! We have received your admission enquiry for <strong>{formData.childName}</strong>.
            </p>
            <div className="success-details-card">
              <p>📍 <strong>Campus:</strong> Sivakasi, Tamil Nadu</p>
              <p>📞 <strong>Follow-up:</strong> Our Admissions Director will call you at <strong>{formData.phone}</strong> within 24 hours.</p>
              <p>🎒 <strong>Selected Program:</strong> {formData.program.toUpperCase()}</p>
            </div>
            <button className="btn-primary-purple" onClick={handleReset}>
              Done & Return to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
