import React from 'react';
import './AboutModal.css';

export default function PolicyModal({ isOpen, onClose, type }) {
  if (!isOpen) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="about-modal-card" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="about-modal-hero">
          <h3>{isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}</h3>
          <p className="modal-tag">Little Champs Kids School • Sivakasi</p>
        </div>

        <div className="about-modal-body">
          {isPrivacy ? (
            <>
              <div className="modal-section-block">
                <h4>1. Information Collection</h4>
                <p>
                  Little Champs Kids School collects parental contact information, child developmental history, and health updates solely for educational, safety, and administrative purposes.
                </p>
              </div>
              <div className="modal-section-block">
                <h4>2. Student Safety & Media Rights</h4>
                <p>
                  Photographs and artwork shared on the school website or publications are strictly used with parental consent to celebrate student achievements and campus milestones.
                </p>
              </div>
              <div className="modal-section-block">
                <h4>3. Data Security</h4>
                <p>
                  We implement robust digital encryption and physical access controls to ensure your family's personal data is kept confidential and never shared with third parties.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="modal-section-block">
                <h4>1. Admissions & Enrollment</h4>
                <p>
                  Admissions to Little Champs are granted based on age readiness, seat availability, and completion of required documentation.
                </p>
              </div>
              <div className="modal-section-block">
                <h4>2. Code of Conduct & Respect</h4>
                <p>
                  We foster a loving, respectful, and inclusive community for children, educators, and guardians. Bullying, discrimination, or abusive conduct are strictly prohibited.
                </p>
              </div>
              <div className="modal-section-block">
                <h4>3. Fee Policy & Attendance</h4>
                <p>
                  School fee schedules must be respected as per the academic calendar. Regular attendance is encouraged to ensure unbroken educational and social development.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="about-modal-actions">
          <button className="btn-primary-purple" onClick={onClose}>
            Understood & Close
          </button>
        </div>
      </div>
    </div>
  );
}
