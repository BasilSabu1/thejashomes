import React, { useState, useEffect } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your inquiry! We will contact you within 24 hours.');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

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
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <div className="brand-logo">TH</div>
            <div className="brand-text">
              <div className="brand-name">Thejus Homes</div>
              <div className="brand-tagline">Vastu Designed Realty</div>
            </div>
          </div>

          <div className="navbar-menu">
            <a href="tel:+917559013399" className="btn btn-outline">📞 Call Now</a>
            <a href="https://wa.me/917559013399" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">💬 WhatsApp</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-image"></div>
          <div className="hero-overlay"></div>
        </div>

        <div className="container">
          <div className="hero-content">
            <div className="hero-left">
              {/* Location Badge */}
              <div className="location-badge">📍 KOCHI • PANANGAD</div>

              {/* Main Headline */}
              <h1 className="hero-title">
                A home with your character;{' '}
                <span className="highlight"> Built just for you</span>
              </h1>

              <p className="hero-subtitle">
                With well over two decades of experience, Thejas Homes is your right partner to make your dream home a reality.              </p>

              {/* Features */}
              <div className="features">
                <div className="feature-item">
                  <div className="feature-icon">3</div>
                  <div className="feature-label">BHK Villas</div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🏘️</div>
                  <div className="feature-label">Gated Community</div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-label">Ready to Move</div>
                </div>
              </div>

              {/* Price Range */}
              <div className="price-card">
                <div className="price-content">
                  <div className="price-info">
                    <div className="price-label">Starting from</div>
                    <div className="price-range">
                      <span className="price-main">₹89L</span>
                      <span className="price-to">to ₹1.4Cr</span>
                    </div>
                  </div>
                  <div className="status-indicator"></div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="contact-info">
                <div className="contact-address">
                  <span className="contact-icon">📍</span>
                  <span>Panangad, Near Lakeshore Hospital, Maradu</span>
                </div>
                <div className="contact-phones">
                  <a href="tel:+917559013399" className="phone-link">📞 +91 75590 13399</a>
                  <a href="tel:+919895402060" className="phone-link">📞 +91 98954 02060</a>
                </div>
              </div>
            </div>

            <div className="hero-right">
              {/* Lead Capture Form */}
              <div className="form-card">
                <div className="form-header">
                  <h3 className="form-title">Get Your Dream Home</h3>
                  <p className="form-subtitle">
                    Fill out the form below and our expert will contact you within 24 hours
                  </p>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your full name"
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your.email@example.com"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Your Requirements</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Tell us about your requirements, budget, preferred location, etc."
                      className="form-input form-textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner"></span>
                        Sending...
                      </>
                    ) : (
                      '🏠 Get Free Consultation'
                    )}
                  </button>

                  <div className="form-footer">
                    🔒 Your information is 100% secure and confidential
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">We help you create a safe haven for your family</h2>
            <p className="section-subtitle">Our uncompromising quality and inclusive process ensure your home is built just the way you envisioned it. Thejas Homes is a well-established and reputable developer in Kerala, specializing in homes that respect both modern aesthetics and traditional values. We integrate Vastu-compliant design principles to foster peace, harmony, and a nurturing ambience in every space.</p>
          </div>
        </div>
      </section>

      {/* Property Showcase */}
      <section className="property-showcase">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">MoonLight Villa</h2>
            {/* <p className="section-subtitle">Discover our premium collection of Vastu-compliant homes</p> */}
          </div>

          <div className="property-grid">
            <div className="property-card">
              <div className="property-image">
                <img src="villa1.jpg" />
                <div className="property-badge">3 BHK</div>
              </div>
              <div className="property-content">
                <h3 className="property-title">Luxury Villa - Type A</h3>
                <p className="property-location">📍 Panangad, Kochi</p>
                <div className="property-features">
                  <span className="feature">🏠 3 BHK</span>
                  <span className="feature">🚗 2 Parking</span>
                  <span className="feature">🌳 Garden</span>
                </div>
                <div className="property-price">₹89L - ₹1.1Cr</div>
              </div>
            </div>

            <div className="property-card">
              <div className="property-image">
                <img src="villa2.jpg" />
                <div className="property-badge">Premium</div>
              </div>
              <div className="property-content">
                <h3 className="property-title">Premium Villa - Type B</h3>
                <p className="property-location">📍 Panangad, Kochi</p>
                <div className="property-features">
                  <span className="feature">🏠 3 BHK</span>
                  <span className="feature">🚗 2 Parking</span>
                  <span className="feature">🏊 Pool</span>
                </div>
                <div className="property-price">₹1.1Cr - ₹1.4Cr</div>
              </div>
            </div>

            <div className="property-card">
              <div className="property-image">
              <img src="villa3.jpg" />
              <div className="property-badge">Ready</div>
              </div>
              <div className="property-content">
                <h3 className="property-title">Ready Villa - Type C</h3>
                <p className="property-location">📍 Panangad, Kochi</p>
                <div className="property-features">
                  <span className="feature">🏠 3 BHK</span>
                  <span className="feature">🚗 2 Parking</span>
                  <span className="feature">🌿 Vastu</span>
                </div>
                <div className="property-price">₹95L - ₹1.2Cr</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="amenities-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Values / Vastu Philosophy</h2>
            <p className="section-subtitle">Vastu Shastra isn’t just about layouts or measurements—it’s about creating positivity, balance, and wellness in your home. Thejas Homes leads the way in Vastu-compliant homes that enhance convenience, utility, and spiritual well-being.</p>
          </div>

          <div className="amenities-grid">
            <div className="amenity-card">
              <div className="amenity-image">
              <img src="villa5.jpg" />
              </div>
              {/* <h3 className="amenity-title">Swimming Pool</h3>
              <p className="amenity-description">Olympic-size pool with modern filtration system</p> */}
            </div>

            <div className="amenity-card">
              <div className="amenity-image">
              <img src="villa4.jpg" />
              </div>
              {/* <h3 className="amenity-title">Fitness Center</h3>
              <p className="amenity-description">State-of-the-art gym with modern equipment</p> */}
            </div>

            <div className="amenity-card">
              <div className="amenity-image">
              <img src="villa6.jpg" />
              </div>
              {/* <h3 className="amenity-title">Kids Play Area</h3>
              <p className="amenity-description">Safe and fun playground for children</p> */}
            </div>

            {/* <div className="amenity-card">
              <div className="amenity-image">
                <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" alt="Garden Park" />
              </div>
              <h3 className="amenity-title">Landscaped Gardens</h3>
              <p className="amenity-description">Beautifully designed green spaces and walking paths</p>
            </div> */}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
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
                    {/* <p className="author-title">Doctor</p> */}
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
                    {/* <p className="author-title">Homeowner</p> */}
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
                    {/* <p className="author-title">Homeowner</p> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="cta-section">
        <div className="cta-bg">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Beautiful Home Exterior" />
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
              <a href="tel:+917559013399" className="btn btn-primary">📞 Call Now</a>
              <a href="https://wa.me/917559013399" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">💬 WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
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

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2025 Thejus Homes - Vastu Designed Realty. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <div className="whatsapp-float">
        <a href="https://wa.me/917559013399" target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
          💬
        </a>
      </div>

      <style >{`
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
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          z-index: 1000;
          transition: all 0.3s ease;
        }

        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.98);
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }

        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 20px;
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
          background: linear-gradient(135deg, #2c5530, #4a7c59);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 18px;
        }

        .brand-name {
          color: #2c5530;
          font-size: 20px;
          font-weight: 700;
        }

        .brand-tagline {
          color: #6c757d;
          font-size: 12px;
        }

        .navbar-menu {
          display: flex;
          gap: 12px;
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
          color: #2c5530;
          border: 2px solid #2c5530;
        }

        .btn-outline:hover {
          background: #2c5530;
          color: white;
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
          background: linear-gradient(135deg, #f8fffe 0%, #e8f5e8 100%);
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

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(44, 85, 48, 0.7) 0%, rgba(74, 124, 89, 0.5) 100%);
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
          background: rgba(44, 85, 48, 0.1);
          color: #2c5530;
          border: 1px solid rgba(44, 85, 48, 0.2);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 24px;
          display: inline-block;
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 24px;
          color: white;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .highlight {
          background: linear-gradient(135deg, #2c5530, #4a7c59);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: rgba(255, 255, 255, 0.9);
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
          background: linear-gradient(135deg, #2c5530, #4a7c59);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 24px;
          font-weight: bold;
          margin: 0 auto 8px;
        }

        .feature-label {
          font-size: 14px;
          color: #666;
        }

        .price-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(44, 85, 48, 0.1);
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
          color: #2c5530;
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
          color: #2c5530;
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
          color: #2c5530;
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
          border-color: #2c5530;
          box-shadow: 0 0 0 4px rgba(44, 85, 48, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .submit-btn {
          width: 100%;
          background: linear-gradient(135deg, #2c5530, #4a7c59);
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
          box-shadow: 0 8px 25px rgba(44, 85, 48, 0.3);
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
          color: #2c5530;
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
          color: #2c5530;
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
          background: #2c5530;
          color: white;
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
          color: #2c5530;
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
          background: #f0f8f0;
          color: #2c5530;
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }

        .property-price {
          font-size: 1.25rem;
          font-weight: 700;
          color: #2c5530;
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
          color: #2c5530;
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
          color: #2c5530;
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
          color: #2c5530;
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
          background: linear-gradient(135deg, rgba(44, 85, 48, 0.8) 0%, rgba(74, 124, 89, 0.6) 100%);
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
          color: #2c5530;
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
          color: #2c5530;
          margin-bottom: 8px;
        }

        .trust-label {
          color: #666;
          font-size: 16px;
        }

        /* Footer */
        .footer {
          background: #2c5530;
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
    </div>
  );
};

export default App;