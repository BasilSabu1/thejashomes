import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          line-height: 1.6;
          color: #333;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        /* Navigation */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: #121d31; /* deep navy like screenshot */
          border-bottom: 4px solid #f2a61a; /* gold accent line */
          z-index: 1000;
          transition: background 0.3s ease;
        }

        .navbar.scrolled {
          background: #16233c;
        }

        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 20px; /* subtle vertical padding like screenshot */
          max-width: 1200px;
          margin: 0 auto;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-logo {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #1A233B, #2C3E50);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFC107;
          font-weight: bold;
          font-size: 18px;
        }

        .brand-image {
          height: 56px; /* closer to screenshot visual size */
          width: auto;
          display: block;
        }

        .brand-name {
          color: #1A233B;
          font-size: 20px;
          font-weight: 700;
        }

        .brand-tagline {
          color: #6c757d;
          font-size: 12px;
        }

        .navbar-menu {
          display: flex;
          gap: 20px;
        }

        .btn {
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 500;
          font-size: 14px;
          transition: all 0.3s ease;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .btn-outline {
          background: transparent;
          color: #f2a61a;
          border: 2px solid #f2a61a; /* gold outline like active menu */
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 700;
        }

        .btn-outline:hover {
          background: #f2a61a;
          color: #121d31;
        }

        .btn-whatsapp {
          background: #25D366;
          color: white;
        }

        .btn-whatsapp:hover {
          background: #20b85a;
          transform: translateY(-2px);
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          padding-top: 100px;
          position: relative;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1;
        }

        .hero-image {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url('https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          min-height: calc(100vh - 100px);
          position: relative;
          z-index: 2;
        }

        .location-badge {
          background: rgba(26, 35, 59, 0.1);
          color: #1A233B;
          border: 1px solid rgba(26, 35, 59, 0.2);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 24px;
          margin-top:30px;
          display: inline-block;
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 24px;
          color: #1A233B;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .highlight {
          background: linear-gradient(135deg, #FFC107, #FFD700);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: #1A233B;
          margin-bottom: 40px;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 32px;
        }

        .feature-item {
          text-align: center;
        }

        .feature-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #1A233B, #2C3E50);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFC107;
          font-size: 24px;
          font-weight: bold;
          margin: 0 auto 8px;
        }

        .feature-label {
          font-size: 14px;
          color: #666;
        }

        .price-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(26, 35, 59, 0.1);
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 32px;
        }

        .price-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .price-label {
          font-size: 14px;
          color: #666;
          margin-bottom: 4px;
        }

        .price-range {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .price-main {
          font-size: 28px;
          font-weight: 700;
          color: #1A233B;
        }

        .price-to {
          font-size: 20px;
          color: #666;
        }

        .status-indicator {
          width: 8px;
          height: 8px;
          background: #25D366;
          border-radius: 50%;
        }

        .contact-info {
          margin-bottom: 40px;
        }

        .contact-address {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          font-size: 14px;
          color: #666;
        }

        .contact-phones {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
        }

        .phone-link {
          color: #1A233B;
          text-decoration: none;
          font-weight: 500;
          font-size: 16px;
        }

        .phone-link:hover {
          text-decoration: underline;
        }

        /* Form Card */
        .form-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
        }

        .form-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .form-title {
          font-size: 28px;
          font-weight: 700;
          color: #1A233B;
          margin-bottom: 8px;
        }

        .form-subtitle {
          color: #666;
          line-height: 1.5;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .form-group {
          margin-bottom: 24px;
        }

        .form-label {
          display: block;
          color: #333;
          font-weight: 500;
          font-size: 14px;
          margin-bottom: 8px;
        }

        .form-input {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e0e0e0;
          border-radius: 12px;
          font-size: 16px;
          transition: border-color 0.3s ease;
          background: white;
        }

        .form-input:focus {
          outline: none;
          border-color: #1A233B;
          box-shadow: 0 0 0 4px rgba(26, 35, 59, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .submit-btn {
          width: 100%;
          background: linear-gradient(135deg, #1A233B, #2C3E50);
          color: white;
          border: none;
          padding: 16px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(26, 35, 59, 0.3);
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid transparent;
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .form-footer {
          text-align: center;
          margin-top: 16px;
          font-size: 14px;
          color: #666;
        }

        /* Section Headers */
        .section-header {
          text-align: center;
          margin-bottom: 0px;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          color: #1A233B;
          margin-bottom: 16px;
        }

        .section-subtitle {
          font-size: 1.2rem;
          color: #666;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
          text-align: center;
        }

        /* About Section */
        .about-section {
          padding: 80px 0 40px 0;
          background: white;
        }

        .about-section .section-header {
          text-align: center;
          margin-bottom: 0;
        }

        .about-section .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          color: #1A233B;
          margin-bottom: 24px;
        }

        .about-section .section-subtitle {
          font-size: 1.1rem;
          color: #666;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.7;
          text-align: center;
        }

        /* Property Showcase */
        .property-showcase {
          padding: 40px 0 100px 0;
          background: #f8f9fa;
        }

        .property-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 40px;
        }

        .property-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .property-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .property-image {
          position: relative;
          height: 250px;
          overflow: hidden;
        }

        .property-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .property-card:hover .property-image img {
          transform: scale(1.05);
        }

        .property-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          background: #1A233B;
          color: #FFC107;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .property-content {
          padding: 24px;
        }

        .property-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1A233B;
          margin-bottom: 8px;
        }

        .property-location {
          color: #666;
          margin-bottom: 16px;
          font-size: 14px;
        }

        .property-features {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 16px;
        }

        .feature {
          background: rgba(26, 35, 59, 0.1);
          color: #1A233B;
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }

        .property-price {
          font-size: 1.25rem;
          font-weight: 700;
          color: #1A233B;
        }

        /* Amenities Section */
        .amenities-section {
          padding: 100px 0;
          background: white;
        }

        .amenities-section .section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .amenities-section .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          color: #1A233B;
          margin-bottom: 24px;
        }

        .amenities-section .section-subtitle {
          font-size: 1.1rem;
          color: #666;
          max-width: 100%;
          margin: 0 auto;
          line-height: 1.7;
          text-align: center;
          padding: 0 20px;
        }

        .amenities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 40px;
        }

        .amenity-card {
          text-align: center;
          transition: transform 0.3s ease;
        }

        .amenity-card:hover {
          transform: translateY(-5px);
        }

        .amenity-image {
          height: 200px;
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 20px;
        }

        .amenity-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .amenity-card:hover .amenity-image img {
          transform: scale(1.05);
        }

        .amenity-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: #1A233B;
          margin-bottom: 12px;
        }

        .amenity-description {
          color: #666;
          line-height: 1.6;
        }

        /* Testimonials Section */
        .testimonials-section {
          padding: 100px 0;
          background: #f8f9fa;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 40px;
        }

        .testimonial-card {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }

        .testimonial-card:hover {
          transform: translateY(-5px);
        }

        .stars {
          font-size: 1.2rem;
          margin-bottom: 20px;
        }

        .testimonial-text {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #333;
          margin-bottom: 24px;
          font-style: italic;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .author-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: #1A233B;
          margin-bottom: 4px;
        }

        .author-title {
          color: #666;
          font-size: 14px;
        }

        /* CTA Section */
        .cta-section {
          padding: 100px 0;
          position: relative;
          overflow: hidden;
        }

        .cta-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1;
        }

        .cta-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cta-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(26, 35, 59, 0.8) 0%, rgba(44, 62, 80, 0.6) 100%);
        }

        .cta-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: white;
          max-width: 800px;
          margin: 0 auto;
        }

        .cta-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          margin-bottom: 24px;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .cta-subtitle {
          font-size: 1.2rem;
          margin-bottom: 40px;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .cta-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary {
          background: white;
          color: #1A233B;
          border: 2px solid white;
        }

        .btn-primary:hover {
          background: transparent;
          color: white;
        }

        /* Trust Section */
        .trust-section {
          background: #f8f9fa;
          padding: 60px 0;
        }

        .trust-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          text-align: center;
        }

        .trust-number {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1A233B;
          margin-bottom: 8px;
        }

        .trust-label {
          color: #666;
          font-size: 16px;
        }

        /* Footer */
        .footer {
          background: #1A233B;
          color: white;
          padding: 32px 0;
          text-align: center;
        }

        /* Floating WhatsApp */
        .whatsapp-float {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 1000;
        }

        .whatsapp-btn {
          width: 60px;
          height: 60px;
          background: #25D366;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          font-size: 24px;
          box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
          animation: pulse 2s infinite;
          transition: all 0.3s ease;
        }

        .whatsapp-btn:hover {
          transform: scale(1.1);
          color: white;
        }

        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .navbar-container {
            padding: 12px 20px;
          }

          .brand-name {
            font-size: 18px;
          }

          .navbar-menu {
            gap: 8px;
          }

          .btn {
            padding: 8px 12px;
            font-size: 12px;
          }

          .hero {
            padding-top: 80px;
          }

          .hero-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .features {
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
          }

          .feature-icon {
            width: 50px;
            height: 50px;
            font-size: 20px;
          }

          .form-card {
            padding: 24px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          /* New sections responsive */
          .property-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .amenities-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }

          .amenities-section .section-title {
            font-size: 1.8rem;
            margin-bottom: 20px;
          }

          .amenities-section .section-subtitle {
            font-size: 1rem;
            padding: 0 10px;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }

          .trust-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }

          .trust-number {
            font-size: 2rem;
          }

          .contact-phones {
            flex-direction: column;
            gap: 8px;
          }
        }

        @media (max-width: 480px) {
          .container {
            padding: 0 16px;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-subtitle {
            font-size: 1.1rem;
          }

          .features {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .form-title {
            font-size: 24px;
          }

          .price-range {
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
          }

          .price-main {
            font-size: 24px;
          }

          .price-to {
            font-size: 16px;
          }

          /* New sections mobile */
          .about-section {
            padding: 60px 0 30px 0;
          }

          .about-section .section-title {
            font-size: 1.8rem;
            margin-bottom: 20px;
          }

          .about-section .section-subtitle {
            font-size: 1rem;
            max-width: 100%;
            padding: 0 20px;
          }
          
          .property-showcase,
          .amenities-section,
          .testimonials-section,
          .cta-section {
            padding: 30px 0 60px 0;
          }

          .section-header {
            margin-bottom: 40px;
          }

          .section-title {
            font-size: 1.8rem;
          }

          .section-subtitle {
            font-size: 1rem;
          }

          .amenities-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .amenities-section .section-title {
            font-size: 1.6rem;
            margin-bottom: 16px;
          }

          .amenities-section .section-subtitle {
            font-size: 0.95rem;
            padding: 0 16px;
          }

          .amenity-image {
            height: 150px;
          }

          .testimonial-card {
            padding: 24px;
          }

          .cta-title {
            font-size: 1.8rem;
          }

          .cta-subtitle {
            font-size: 1rem;
          }

          .trust-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }
      `}</style>
    </Router>
  );
};

export default App;