import React, { useState } from 'react';
import axiosInstance from './api_config/axios.ts';
import { API_URLS } from './api_config/api_urls.ts';

interface FormData {
  full_name: string;
  email: string;
  phone_number: string;
}

interface FormErrors {
  full_name: string;
  email: string;
  phone_number: string;
}

const Hero: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    full_name: '',
    email: '',
    phone_number: ''
  });
  const [errors, setErrors] = useState<FormErrors>({
    full_name: '',
    email: '',
    phone_number: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation functions
  const validateFullName = (name: string): string => {
    if (!name.trim()) {
      return 'Full name is required';
    }
    if (name.trim().length < 2) {
      return 'Full name must be at least 2 characters long';
    }
    if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
      return 'Full name should only contain letters and spaces';
    }
    return '';
  };

  const validateEmail = (email: string): string => {
    if (!email.trim()) {
      return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address';
    }
    return '';
  };

  const validatePhoneNumber = (phone: string): string => {
    if (!phone.trim()) {
      return 'Phone number is required';
    }
    // Remove all non-digit characters for validation
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      return 'Phone number must be exactly 10 digits';
    }
    if (!/^[6-9]/.test(cleanPhone)) {
      return 'Phone number should start with 6, 7, 8, or 9';
    }
    return '';
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    let processedValue = value;
    
    // For phone number, only allow digits and limit to 10
    if (name === 'phone_number') {
      processedValue = value.replace(/\D/g, '').slice(0, 10);
    }
    
    setFormData(prev => ({ ...prev, [name]: processedValue }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let error = '';

    switch (name) {
      case 'full_name':
        error = validateFullName(value);
        break;
      case 'email':
        error = validateEmail(value);
        break;
      case 'phone_number':
        error = validatePhoneNumber(value);
        break;
    }

    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const validateForm = (): boolean => {
    const newErrors = {
      full_name: validateFullName(formData.full_name),
      email: validateEmail(formData.email),
      phone_number: validatePhoneNumber(formData.phone_number)
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await axiosInstance.post(API_URLS.FORM.POST_FORM, {
        full_name: formData.full_name.trim(),
        email: formData.email.trim(),
        phone_number: formData.phone_number,
      });
      alert('Thank you! We will contact you within 24 hours.');
      setFormData({ full_name: '', email: '', phone_number: '' });
      setErrors({ full_name: '', email: '', phone_number: '' });
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Failed to submit. Please try again.';
      alert(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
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
              With well over two decades of experience, Thejas Homes is your right partner to make your dream home a reality.
            </p>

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
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      required
                      placeholder="Enter your full name"
                      className={`form-input ${errors.full_name ? 'error' : ''}`}
                    />
                    {errors.full_name && (
                      <span className="error-message" style={{color: '#ef4444'}}>{errors.full_name}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      required
                      placeholder="Enter 10-digit mobile number"
                      className={`form-input ${errors.phone_number ? 'error' : ''}`}
                      maxLength={10}
                    />
                    {errors.phone_number && (
                      <span className="error-message" style={{color: '#ef4444'}}>{errors.phone_number}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    required
                    placeholder="Enter your email"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                  />
                  {errors.email && (
                    <span className="error-message" style={{color: '#ef4444'}}>{errors.email}</span>
                  )}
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
  );
};

export default Hero;