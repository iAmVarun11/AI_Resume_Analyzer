
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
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

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed.');
      }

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
    <div className="login-page">

      <nav className="navbar login-navbar">
        <div className="container">
          <Link to="/" className="navbar-brand brand-name">
            Resume<span>AI</span>
          </Link>

          <Link to="/" className="login-back-link">
            Back to Home
          </Link>
        </div>
      </nav>

      <section className="login-section">
        <div className="login-card">

          <div className="login-heading">
            <span className="login-tag">WELCOME BACK</span>

            <h1>Login to ResumeAI</h1>

            <p>
              Continue your journey towards your dream career.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="login-field">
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

            <div className="login-field">
              <label htmlFor="password">Password</label>

              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {message && (
              <div className="login-message" role="alert">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary login-button"
              disabled={loading}
            >
              {loading ? 'Logging In...' : 'Login'}
            </button>

          </form>

          <div className="login-register">
            Don't have an account?
            {' '}
            <Link to="/register">Create Account</Link>
          </div>

          <div className="login-guest">
            Want to try ResumeAI first?
            {' '}
            <Link to="/resume-analyzer">Continue as Guest</Link>
          </div>

        </div>
      </section>

      <footer className="home-footer login-footer">
        <div className="container text-center">
          <Link to="/" className="footer-brand">ResumeAI</Link>

          <p>
            AI-Powered Resume Analyzer and Job Recommendation Platform
          </p>

          <div className="footer-bottom">
            © 2026 ResumeAI. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}

export default Login;
