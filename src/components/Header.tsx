import React, { useEffect } from 'react';
import { FaWhatsapp } from "react-icons/fa";



const Header: React.FC = () => {
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar');
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="navbar">
     <div className="navbar-container">
        <div className="navbar-brand">
          <img src="/favicon.png" alt="Your New Image" className="brand-image" />
          <img src="/thejuslogotext.png" alt="Thejus Homes" className="brand-image" />
        </div>
        <div className="navbar-menu">
          <a href="tel:+91 75590 13399" className="btn btn-outline">📞 Call Now</a>
   <a
        href="https://wa.me/917559013399"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp"
      >
        <FaWhatsapp size={20} style={{ marginRight: "8px" }} />
        WhatsApp
      </a>             </div>
      </div>
    </nav>
  );
};

export default Header;
