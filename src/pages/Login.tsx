import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../components/api_config/axios.ts';
import { API_URLS } from '../components/api_config/api_urls.ts';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    new_password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isForgotMode) {
        const response = await axiosInstance.post(API_URLS.AUTHENTICATION.FORGOT_PASSWORD, {
          email: formData.email,
          new_password: formData.new_password,
        });
        const { success: ok, message } = response.data || {};
        if (ok) {
          setSuccess(message || 'Password updated. You can now sign in.');
          setTimeout(() => {
            setIsForgotMode(false);
            setShowNewPassword(false);
            setFormData(prev => ({ ...prev, new_password: '' }));
          }, 1000);
        } else {
          setError(message || 'Failed to reset password. Please try again.');
        }
      } else {
        const response = await axiosInstance.post(API_URLS.AUTHENTICATION.LOGIN, {
          email: formData.email,
          password: formData.password,
        });
        const { success, message, data } = response.data || {};
        if (success && data?.token) {
          localStorage.setItem('auth_token', data.token);
          localStorage.setItem('auth_user', JSON.stringify(data.user || {}));
          localStorage.setItem('isLogin', 'true');
          navigate('/dashboard');
        } else {
          setError(message || 'Login failed. Please try again.');
        }
      }
    } catch (err: any) {
      const apiMessage = err?.response?.data?.message || err?.message || (isForgotMode ? 'Failed to reset password. Please try again.' : 'Login failed. Please try again.');
      setError(apiMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <img src="/thejuslogotext.png" alt="Thejus Homes" className="login-logo" />
            <p className="login-subtitle">{isForgotMode ? 'Reset your password' : 'Sign in to your account'}</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email"
                className="form-input"
              />
            </div>

            {!isForgotMode && (
              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="password-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your password"
                    className="form-input password-input"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="eye-btn"
                    onClick={() => setShowPassword(prev => !prev)}
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a21.77 21.77 0 0 1 5.06-7.36" />
                        <path d="M1 1l22 22" />
                        <path d="M9.88 9.88A3 3 0 0 0 12 15a3 3 0 0 0 2.12-.88" />
                        <path d="M6.1 6.1A10.94 10.94 0 0 1 12 4c7 0 10 8 10 8a21.77 21.77 0 0 1-3.06 4.5" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s3-8 11-8 11 8 11 8-3 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            )}

            {isForgotMode && (
              <div className="form-group">
                <label className="form-label">New Password</label>
                <div className="password-wrapper">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    name="new_password"
                    value={formData.new_password}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter new password"
                    className="form-input password-input"
                  />
                  <button
                    type="button"
                    aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                    className="eye-btn"
                    onClick={() => setShowNewPassword(prev => !prev)}
                    title={showNewPassword ? 'Hide new password' : 'Show new password'}
                  >
                    {showNewPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-10-8-10-8a21.77 21.77 0 0 1 5.06-7.36" />
                        <path d="M1 1l22 22" />
                        <path d="M9.88 9.88A3 3 0 0 0 12 15a3 3 0 0 0 2.12-.88" />
                        <path d="M6.1 6.1A10.94 10.94 0 0 1 12 4c7 0 10 8 10 8a21.77 21.77 0 0 1-3.06 4.5" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s3-8 11-8 11 8 11 8-3 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`login-btn ${isLoading ? 'loading' : ''}`}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  {isForgotMode ? 'Updating...' : 'Signing In...'}
                </>
              ) : (
                isForgotMode ? 'Reset Password' : 'Sign In'
              )}
            </button>
          </form>

          <div className="login-footer">
            <p>
              {!isForgotMode ? (
                <button className="back-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer' }} onClick={() => { setIsForgotMode(true); setShowPassword(false); setError(''); setSuccess(''); }}>Forgot password?</button>
              ) : (
                <button className="back-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer' }} onClick={() => { setIsForgotMode(false); setShowNewPassword(false); setError(''); setSuccess(''); }}>← Back to Sign In</button>
              )}
            </p>
            <a href="/" className="back-link">Back to Home</a>
          </div>
        </div>
      </div>

      <style>{`
        .login-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #1A233B 0%, #2C3E50 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .login-container {
          width: 100%;
          max-width: 400px;
        }

        .login-card {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .login-logo {
          height: 60px;
          width: auto;
          margin-bottom: 20px;
        }

        .login-subtitle {
          color: #666;
          font-size: 16px;
        }

        .login-form {
          margin-bottom: 24px;
        }

        .form-group {
          margin-bottom: 20px;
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

        .error-message {
          background: #fee;
          color: #c33;
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 16px;
          font-size: 14px;
        }

        .success-message {
          background: #effaf0;
          color: #2e7d32;
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 16px;
          font-size: 14px;
          border: 1px solid #a5d6a7;
        }

        .login-btn {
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

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(26, 35, 59, 0.3);
        }

        .login-btn:disabled {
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

        .login-footer {
          text-align: center;
          border-top: 1px solid #e0e0e0;
          padding-top: 20px;
        }

        .login-footer p {
          color: #666;
          font-size: 14px;
          margin-bottom: 12px;
        }

        .back-link {
          color: #1A233B;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .back-link:hover {
          color: #2C3E50;
          text-decoration: underline;
        }

        .password-wrapper { position: relative; }
        .password-input { padding-right: 44px; }
        .eye-btn {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          cursor: pointer;
          font-size: 18px;
          line-height: 1;
          color: #555;
        }

        @media (max-width: 480px) {
          .login-card { padding: 24px; }
        }
      `}</style>
    </div>
  );
};

export default Login;
