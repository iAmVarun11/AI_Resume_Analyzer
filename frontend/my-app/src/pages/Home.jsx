
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const features = [
    {
      number: '01',
      title: 'Resume Analysis',
      description:
        'Upload your resume and let AI identify your skills, experience and professional strengths.',
      path: '/resume-analyzer',
      label: 'Analyze Resume',
    },
    {
      number: '02',
      title: 'Job Recommendations',
      description:
        'Discover suitable career opportunities based on your skills and professional profile.',
      path: '/job-recommendations',
      label: 'Find Jobs',
    },
    {
      number: '03',
      title: 'Learning Roadmap',
      description:
        'Identify missing skills and follow a personalized roadmap to reach your career goals.',
      path: '/learning-roadmap',
      label: 'Explore Roadmap',
    },
    {
      number: '04',
      title: 'MCQ Preparation',
      description:
        'Strengthen your technical knowledge with role-specific multiple-choice practice.',
      path: '/mcq-preparation',
      label: 'Start Practicing',
    },
  ];

  return (
    <div className="home-page">

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg home-navbar">
        <div className="container">
          <Link className="navbar-brand brand-name" to="/">
            Resume<span>AI</span>
          </Link>

          <div className="d-flex align-items-center gap-3">
            <Link to="/login" className="nav-login">
              Login
            </Link>

            <Link to="/register" className="btn btn-primary nav-register">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-7">
              <div className="hero-content">

                <div className="hero-tag">
                  AI-POWERED CAREER PLATFORM
                </div>

                <h1>
                  Your Career Journey,
                  <span> Powered by AI.</span>
                </h1>

                <p className="hero-description">
                  Analyze your resume, discover suitable job opportunities,
                  identify skill gaps and build the skills you need to succeed.
                </p>

                <div className="hero-buttons">
                  <Link
                    to="/resume-analyzer"
                    className="btn btn-primary hero-primary-btn"
                  >
                    Analyze My Resume
                  </Link>

                  <Link
                    to="/register"
                    className="hero-secondary-btn"
                  >
                    Create Free Account
                  </Link>
                </div>

                <p className="hero-note">
                  Start exploring your career potential today.
                </p>

              </div>
            </div>

            <div className="col-lg-5">
              <div className="hero-visual">

                <div className="visual-card">
                  <div className="visual-header">
                    <div>
                      <span className="visual-label">CAREER INSIGHTS</span>
                      <h5>Resume Overview</h5>
                    </div>
                    <div className="visual-icon">AI</div>
                  </div>

                  <div className="score-section">
                    <div className="score-circle">
                      <div>
                        <strong>85%</strong>
                        <small>Match</small>
                      </div>
                    </div>

                    <div className="score-info">
                      <strong>Profile Analysis</strong>
                      <p>Your career profile is ready for improvement.</p>
                    </div>
                  </div>

                  <div className="visual-divider"></div>

                  <p className="visual-label">SKILL OVERVIEW</p>

                  <div className="skill-item">
                    <span>React.js</span>
                    <div className="skill-track">
                      <div className="skill-progress progress-one"></div>
                    </div>
                  </div>

                  <div className="skill-item">
                    <span>JavaScript</span>
                    <div className="skill-track">
                      <div className="skill-progress progress-two"></div>
                    </div>
                  </div>

                  <div className="skill-item">
                    <span>Node.js</span>
                    <div className="skill-track">
                      <div className="skill-progress progress-three"></div>
                    </div>
                  </div>

                  <div className="visual-footer">
                    AI-driven insights for better career decisions
                  </div>
                </div>

                <div className="floating-label">
                  Intelligent Career Guidance
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">

          <div className="section-heading text-center">
            <span>WHAT WE OFFER</span>
            <h2>Everything You Need to Grow</h2>
            <p>
              Smart tools to help you understand your skills,
              prepare for opportunities and build your future.
            </p>
          </div>

          <div className="row g-4">
            {features.map((feature) => (
              <div className="col-md-6 col-lg-3" key={feature.number}>
                <div className="feature-card">

                  <div className="feature-number">
                    {feature.number}
                  </div>

                  <h5>{feature.title}</h5>

                  <p>{feature.description}</p>

                  <Link to={feature.path} className="feature-link">
                    {feature.label} <span>→</span>
                  </Link>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container text-center">
          <h2>Ready to Take the Next Step?</h2>

          <p>
            Discover your strengths, bridge your skill gaps
            and move closer to your dream career.
          </p>

          <Link to="/register" className="btn cta-button">
            Get Started Today
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="container text-center">
          <Link to="/" className="footer-brand">
            ResumeAI
          </Link>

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

export default Home;
