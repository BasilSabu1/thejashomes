import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Real experiences from happy homeowners</p>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "This company is the best! I've had several companies quote, and Thejas was always the most reasonable. I appreciate all the hard work put into my project - I'd definitely recommend them."
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4 className="author-name">Dr. Johny Cyriac</h4>
                </div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Overall I am happy with the service. My home was completed quickly and professionally. The site was clean and ready."
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4 className="author-name">Abhilash V</h4>
                </div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Thejas Homes offers great customer service. They guided me through all aspects - building construction, roof choice, material selections – and made the whole journey smooth."
              </p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4 className="author-name">Iqbal O M</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
