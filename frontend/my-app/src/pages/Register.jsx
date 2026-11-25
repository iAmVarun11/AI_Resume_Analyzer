
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });

    setMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    if (formData.password.length < 8) {
      setMessage('Password must contain at least 8 characters.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed.');
      }

      // Store token for this browser session
      sessionStorage.setItem('token', data.token);
      sessionStorage.setItem('user', JSON.stringify(data.user));

      navigate('/dashboard');

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <nav className="navbar register-navbar">
        <div className="container">
          <Link to="/" className="navbar-brand brand-name">
            Resume<span>AI</span>
          </Link>

          <Link to="/" className="register-back-link">
            Back to Home
          </Link>
        </div>
      </nav>

      <section className="register-section">
        <div className="register-card">

          <div className="register-heading">
            <span className="register-tag">JOIN RESUMEAI</span>
            <h1>Create Your Account</h1>
            <p>
              Start building your career with intelligent resume analysis.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="register-field">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Minimum 8 characters"
                value={formData.password}
                onChange={handleChange}
                minLength="8"
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            {message && (
              <div className="register-message" role="alert">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary register-button"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

          </form>

          <div className="register-login">
            Already have an account?
            {' '}
            <Link to="/login">Login</Link>
          </div>

          <div className="register-guest">
            Want to try ResumeAI first?
            {' '}
            <Link to="/resume-analyzer">Continue as Guest</Link>
          </div>

        </div>
      </section>

      <footer className="home-footer register-footer">
        <div className="container text-center">
          <Link to="/" className="footer-brand">ResumeAI</Link>
          <p>AI-Powered Resume Analyzer and Job Recommendation Platform</p>
          <div className="footer-bottom">
            © 2026 ResumeAI. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}

export default Register;
