import React from 'react';
import { FaWhatsapp } from "react-icons/fa";


const CTA: React.FC = () => {
  return (
    <section className="cta-section">
      <div className="cta-bg">
        <img src="/villa2.jpg" />
        <div className="cta-overlay"></div>
      </div>

      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Make This Your Home?</h2>
          <p className="cta-subtitle">
            Join 100+ happy families who have already made Thejus Homes their dream destination.
            Schedule a site visit today and experience luxury living firsthand.
          </p>
          <div className="cta-buttons">
            <a href="tel:+91 75590 13399" target="_blank" className="btn btn-primary">📞 Call Now</a>
            <a
        href="https://wa.me/917559013399"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp"
      >
        <FaWhatsapp size={20} style={{ marginRight: "8px" }} />
        WhatsApp
      </a>          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
