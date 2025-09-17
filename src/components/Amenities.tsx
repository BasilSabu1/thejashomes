import React from 'react';

const Amenities: React.FC = () => {
  return (
    <section className="amenities-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Values / Vastu Philosophy</h2>
          <p className="section-subtitle">Vastu Shastra isn't just about layouts or measurements—it's about creating positivity, balance, and wellness in your home. Thejas Homes leads the way in Vastu-compliant homes that enhance convenience, utility, and spiritual well-being.</p>
        </div>

        <div className="amenities-grid">
          <div className="amenity-card">
            <div className="amenity-image">
              <img src="villa5.jpg" />
            </div>
          </div>

          <div className="amenity-card">
            <div className="amenity-image">
              <img src="villa4.jpg" />
            </div>
          </div>

          <div className="amenity-card">
            <div className="amenity-image">
              <img src="villa6.jpg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
