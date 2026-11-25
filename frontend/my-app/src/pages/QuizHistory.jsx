import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function QuizHistory() {
  const [results, setResults] = useState([]);
  const [stats, setStats] = useState(null);
  const [trend, setTrend] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      const token = sessionStorage.getItem('token');

      if (!token) {
        setMessage('Please log in to view your quiz history.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          'http://localhost:5000/api/mcq/history',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load quiz history.');
        }

        setResults(data.results || []);

        // Fetch quiz performance analytics
        const statsResponse = await fetch(
          'http://localhost:5000/api/mcq/stats',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const statsData = await statsResponse.json();

        if (statsResponse.ok) {
          setStats(statsData.stats);
        }

        // Fetch quiz performance trend
        const trendResponse = await fetch(
          'http://localhost:5000/api/mcq/trend',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const trendData = await trendResponse.json();

        if (trendResponse.ok) {
          setTrend(trendData.trend || []);
        }

      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const chartPoints = trend.map((item, index) => ({
    x: trend.length === 1 ? 300 : 45 + index * (510 / (trend.length - 1)),
    y: 200 - (item.score * 1.6),
    ...item
  }));

  const chartLine = chartPoints
    .map((point) => `${point.x},${point.y}`)
    .join(' ');

  return (
    <div className="min-vh-100 bg-light">

      <nav className="navbar bg-white border-bottom px-4 py-3">
        <div className="container">
          <Link to="/dashboard" className="navbar-brand fw-bold">
            Resume<span className="text-primary">AI</span>
          </Link>

          <Link to="/dashboard" className="btn btn-outline-primary">
            Back to Dashboard
          </Link>
        </div>
      </nav>

      <section className="container py-5">

        <div className="text-center mb-5">
          <h1 className="fw-bold">Quiz History</h1>
          <p className="text-secondary">
            Review your previous practice test results.
          </p>
        </div>

        {loading && (
          <p className="text-center">Loading quiz history...</p>
        )}

        {!loading && message && (
          <div className="alert alert-danger">
            {message}
          </div>
        )}

        {!loading && !message && results.length === 0 && (
          <div className="card border-0 shadow-sm text-center">
            <div className="card-body p-5">
              <h4>No Quiz History Yet</h4>
              <p className="text-secondary">
                Complete a practice test to see your results here.
              </p>

              <Link
                to="/mcq-preparation"
                className="btn btn-primary"
              >
                Start Practicing
              </Link>
            </div>
          </div>
        )}

        {!loading && stats && (
          <div className="row g-4 mb-4">

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <h6 className="text-secondary">Total Quizzes</h6>
                  <h2 className="fw-bold text-primary">
                    {stats.totalQuizzes}
                  </h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <h6 className="text-secondary">Average Score</h6>
                  <h2 className="fw-bold text-success">
                    {stats.averageScore}%
                  </h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <h6 className="text-secondary">Highest Score</h6>
                  <h2 className="fw-bold text-warning">
                    {stats.bestScore}%
                  </h2>
                </div>
              </div>
            </div>

          </div>
        )}

        {!loading && stats && stats.roleStats?.length > 0 && (
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">

              <h4 className="fw-bold mb-4">
                Performance by Job Role
              </h4>

              {stats.roleStats.map((role) => (
                <div className="mb-4" key={role.jobRole}>

                  <div className="d-flex justify-content-between mb-2">
                    <strong>{role.jobRole}</strong>
                    <span className="text-secondary">
                      {role.averageScore}% average
                    </span>
                  </div>

                  <div className="progress" style={{ height: '10px' }}>
                    <div
                      className="progress-bar bg-primary"
                      role="progressbar"
                      style={{ width: `${role.averageScore}%` }}
                      aria-valuenow={role.averageScore}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>

                  <small className="text-secondary">
                    {role.attempts} quiz attempts
                  </small>

                </div>
              ))}

            </div>
          </div>
        )}

        {!loading && trend.length > 0 && (
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">

              <h4 className="fw-bold mb-2">
                Quiz Performance Trend
              </h4>

              <p className="text-secondary small">
                Your scores across your last 10 quiz attempts.
              </p>

              <div style={{ width: '100%', overflowX: 'auto' }}>
                <svg
                  viewBox="0 0 600 260"
                  style={{ width: '100%', minWidth: '320px' }}
                  role="img"
                  aria-label="Line chart showing quiz scores over time"
                >

                  {[0, 25, 50, 75, 100].map((value) => {
                    const y = 200 - value * 1.6;

                    return (
                      <g key={value}>
                        <line
                          x1="45"
                          y1={y}
                          x2="555"
                          y2={y}
                          stroke="#dee2e6"
                          strokeDasharray="4 4"
                        />

                        <text
                          x="35"
                          y={y + 4}
                          fontSize="11"
                          textAnchor="end"
                          fill="currentColor"
                        >
                          {value}%
                        </text>
                      </g>
                    );
                  })}

                  {chartPoints.length > 1 && (
                    <polyline
                      points={chartLine}
                      fill="none"
                      stroke="#0d6efd"
                      strokeWidth="3"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  )}

                  {chartPoints.map((point, index) => (
                    <g key={point._id || index}>
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r="5"
                        fill="#0d6efd"
                      />

                      <text
                        x={point.x}
                        y="225"
                        fontSize="11"
                        textAnchor="middle"
                        fill="currentColor"
                      >
                        {index + 1}
                      </text>
                    </g>
                  ))}

                  <text
                    x="300"
                    y="250"
                    fontSize="12"
                    textAnchor="middle"
                    fill="currentColor"
                  >
                    Quiz Attempt
                  </text>

                </svg>
              </div>

              <p className="text-secondary small mb-0">
                Each point represents your score in one completed quiz.
              </p>

            </div>
          </div>
        )}

        {!loading && results.length > 0 && (
          <div className="row g-4">

            {results.map((result) => (
              <div className="col-md-6 col-lg-4" key={result._id}>
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body p-4">

                    <h5 className="fw-bold">
                      {result.jobRole}
                    </h5>

                    <span className="badge bg-primary mb-3">
                      {result.difficulty}
                    </span>

                    <h2 className="text-primary fw-bold">
                      {result.scorePercentage}%
                    </h2>

                    <p className="text-secondary mb-2">
                      Correct Answers: {result.correctAnswers} / {result.totalQuestions}
                    </p>

                    <p className="text-secondary small mb-0">
                      Attempted on:{' '}
                      {new Date(result.createdAt).toLocaleString()}
                    </p>

                  </div>
                </div>
              </div>
            ))}

          </div>
        )}

      </section>
    </div>
  );
}

export default QuizHistory;