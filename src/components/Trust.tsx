import React from 'react';

const Trust: React.FC = () => {
  return (
    <section className="trust-section">
      <div className="container">
        <div className="trust-grid">
          <div className="trust-item">
            <div className="trust-number">10+</div>
            <div className="trust-label">Years Experience</div>
          </div>
          <div className="trust-item">
            <div className="trust-number">100+</div>
            <div className="trust-label">Happy Families</div>
          </div>
          <div className="trust-item">
            <div className="trust-number">50+</div>
            <div className="trust-label">Projects Completed</div>
          </div>
          <div className="trust-item">
            <div className="trust-number">24/7</div>
            <div className="trust-label">Customer Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trust;
