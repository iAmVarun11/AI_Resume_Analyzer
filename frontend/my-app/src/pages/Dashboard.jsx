import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = sessionStorage.getItem('token');

      if (!token) {
        navigate('/login', { replace: true });
        return;
      }

      try {
        const response = await fetch(
          'http://localhost:5000/api/users/me',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          sessionStorage.removeItem('token');
          sessionStorage.removeItem('user');
          navigate('/login', { replace: true });
          return;
        }

        setUser(data.user);
        sessionStorage.setItem('user', JSON.stringify(data.user));

      } catch (error) {
        console.error('Dashboard Error:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/login', { replace: true });
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="dashboard-loading">
        <p>Unable to load your profile. Please try logging in again.</p>
        <Link to="/login" className="btn btn-primary">
          Go to Login
        </Link>
      </div>
    );
  }

  const features = [
    {
      title: 'Resume Analysis',
      description: 'Upload your resume and discover your skills.',
      link: '/resume-analyzer',
      icon: '01'
    },
    {
      title: 'Job Recommendations',
      description: 'Discover job roles matching your skill set.',
      link: '/job-recommendations',
      icon: '02'
    },
    {
      title: 'Learning Roadmap',
      description: 'Build a personalized path to improve your skills.',
      link: '/learning-roadmap',
      icon: '03'
    },
    {
      title: 'MCQ Preparation',
      description: 'Practice role-specific multiple-choice questions.',
      link: '/mcq-preparation',
      icon: '04'
    },
    {
      title: 'Quiz History',
      description: 'Review your previous quiz attempts and track your scores.',
      link: '/quiz-history',
      icon: '05'
    }
  ];

  return (
    <div className="dashboard-page">

      <nav className="navbar dashboard-navbar">
        <div className="container">
          <Link to="/" className="navbar-brand dashboard-brand">
            Resume<span>AI</span>
          </Link>

          <div className="d-flex align-items-center gap-3">
            <span className="dashboard-user-name">
              {user.name}
            </span>

            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="container dashboard-main">

        <section className="dashboard-welcome">
          <span className="dashboard-label">YOUR PERSONAL WORKSPACE</span>

          <h1>Welcome back, {user.name}!</h1>

          <p>
            Manage your resume, explore career opportunities and
            prepare for your professional journey.
          </p>

          <div className="dashboard-profile">
            <strong>Account Email:</strong> {user.email}
          </div>
        </section>

        <section className="dashboard-features">

          <div className="dashboard-section-heading">
            <h2>Explore Your Workspace</h2>
            <p>Choose a feature to continue.</p>
          </div>

          <div className="row g-4">
            {features.map((feature) => (
              <div className="col-12 col-md-6 col-lg-3" key={feature.title}>
                <div className="dashboard-feature-card">

                  <div className="dashboard-feature-icon">
                    {feature.icon}
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <Link
                    to={feature.link}
                    className="dashboard-feature-link"
                  >
                    Explore Feature →
                  </Link>

                </div>
              </div>
            ))}
          </div>

        </section>

      </main>

      <footer className="dashboard-footer">
        <p>
          AI-Powered Resume Analyzer and Job Recommendation Platform
        </p>
        <span>© 2026 ResumeAI. All rights reserved.</span>
      </footer>

    </div>
  );
}

export default Dashboard;