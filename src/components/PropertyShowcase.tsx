import React from 'react';

const PropertyShowcase: React.FC = () => {
  return (
    <section className="property-showcase">
      <div className="container">
        <div className="property-grid">
          <div className="property-card">
            <div className="property-image">
              <img src="villa1.jpg" />
              {/* <div className="property-badge">3 BHK</div> */}
            </div>
          </div>

          <div className="property-card">
            <div className="property-image">
              <img src="villa2.jpg" />
              {/* <div className="property-badge">Premium</div> */}
            </div>
          </div>

          <div className="property-card">
            <div className="property-image">
              <img src="villa3.jpg" />
              {/* <div className="property-badge">Ready</div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertyShowcase;