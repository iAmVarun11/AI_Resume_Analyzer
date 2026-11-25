import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './ResumeAnalyzer.css';

function ResumeAnalyzer() {
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [jobRole, setJobRole] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (
      file.type !== 'application/pdf' ||
      !file.name.toLowerCase().endsWith('.pdf')
    ) {
      setSelectedFile(null);
      setAnalysisResult(null);
      setMessage('Please upload a PDF file only.');
      event.target.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setSelectedFile(null);
      setAnalysisResult(null);
      setMessage('File size must not exceed 10 MB.');
      event.target.value = '';
      return;
    }

    setSelectedFile(file);
    setAnalysisResult(null);
    setMessage('');
  };

  const handleAnalyze = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setMessage('Please upload your resume first.');
      return;
    }

    if (!jobRole) {
      setMessage('Please select your desired job role.');
      return;
    }

    setLoading(true);
    setMessage('');
    setAnalysisResult(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('job_role', jobRole);

      const response = await fetch(
        'http://localhost:5000/api/resume/analyze',
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Resume analysis failed.');
      }

      setAnalysisResult(data);
      setMessage('Your resume has been analyzed successfully!');

    } catch (error) {
      console.error('Resume analysis error:', error);
      setMessage(
        error.message || 'Unable to analyze your resume. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analyzer-page">

      {/* Navbar */}
      <nav className="navbar analyzer-navbar">
        <div className="container">
          <Link to="/" className="navbar-brand brand-name">
            Resume<span>AI</span>
          </Link>

          <Link to="/" className="analyzer-back-link">
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Page Heading */}
      <section className="analyzer-heading text-center">
        <div className="container">
          <span className="analyzer-tag">AI-POWERED ANALYSIS</span>

          <h1>Analyze Your Resume</h1>

          <p>
            Upload your resume and select your desired career role
            to begin understanding your professional profile.
          </p>
        </div>
      </section>

      {/* Upload Section */}
      <section className="analyzer-content">
        <div className="container">

          <div className="analyzer-card">

            <form onSubmit={handleAnalyze}>

              <h4>Upload Your Resume</h4>

              <p className="analyzer-description">
                Supported format: PDF. Maximum file size: 10 MB.
              </p>

              <label htmlFor="resume-upload" className="upload-area">
                <div className="upload-icon">↑</div>

                <h5>Choose your resume</h5>

                <p>
                  Click here to browse files from your computer.
                </p>

                <span className="upload-browse">
                  Browse Files
                </span>

                <input
                  type="file"
                  id="resume-upload"
                  accept=".pdf,application/pdf"
                  onChange={handleFileChange}
                  hidden
                />
              </label>

              {selectedFile && (
                <div className="selected-file">
                  <div>
                    <strong>{selectedFile.name}</strong>
                    <small>
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </small>
                  </div>

                  <button
                    type="button"
                    className="remove-file"
                    disabled={loading}
                    onClick={() => {
                      setSelectedFile(null);
                      setAnalysisResult(null);
                      setMessage('');
                      document.getElementById('resume-upload').value = '';
                    }}
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="role-selection">
                <label htmlFor="job-role">
                  Select Your Desired Job Role
                </label>

                <select
                  id="job-role"
                  className="form-select"
                  value={jobRole}
                  disabled={loading}
                  onChange={(event) => {
                    setJobRole(event.target.value);
                    setAnalysisResult(null);
                    setMessage('');
                  }}
                >
                  <option value="">Choose a job role</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="Software Engineer">Software Engineer</option>
                  <option value="Data Analyst">Data Analyst</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="Machine Learning Engineer">Machine Learning Engineer</option>
                  <option value="DevOps Engineer">DevOps Engineer</option>
                </select>
              </div>

              {message && (
                <div
                  className={`analyzer-message ${
                    analysisResult ? 'alert alert-success' : 'alert alert-info'
                  }`}
                  role="status"
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary analyze-button"
                disabled={loading}
              >
                {loading ? 'Analyzing Resume...' : 'Analyze Resume'}
              </button>

            </form>

            {/* Analysis Results */}
            {analysisResult && (
              <div className="mt-5">

                <hr />

                <h3 className="mb-3">Resume Analysis Results</h3>

                {/* Job Match Results */}
                {analysisResult.job_match && (
                  <div className="card mb-4">
                    <div className="card-body">

                      <h4>Job Role Match Analysis</h4>

                      <h2 className="text-primary">
                        {analysisResult.job_match.match_percentage}% Match
                      </h2>

                      <p>
                        Target Role: {analysisResult.job_match.job_role}
                      </p>

                      <p>
                        Matched Skills: {analysisResult.job_match.matched_count}
                      </p>

                      <p>
                        Missing Skills: {analysisResult.job_match.missing_count}
                      </p>

                      <hr />

                      <h5>Skills You Already Have</h5>

                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {analysisResult.job_match.matched_skills.map((skill) => (
                          <span key={skill} className="badge bg-success">
                            {skill}
                          </span>
                        ))}
                      </div>

                      <h5>Skills You Need to Learn</h5>

                      <div className="d-flex flex-wrap gap-2">
                        {analysisResult.job_match.missing_skills.map((skill) => (
                          <span key={skill} className="badge bg-danger">
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                )}

                {/* Build My Learning Roadmap Button */}
                {analysisResult.job_match && (
                  <div className="text-center my-4">
                    <button
                      type="button"
                      className="btn btn-primary btn-lg"
                      onClick={() =>
                        navigate('/learning-roadmap', {
                          state: {
                            jobRole: analysisResult.job_match.job_role || jobRole,
                            missingSkills: analysisResult.job_match.missing_skills || [],
                            matchedSkills: analysisResult.job_match.matched_skills || [],
                          },
                        })
                      }
                    >
                      Build My Learning Roadmap
                    </button>
                  </div>
                )}

                <div className="alert alert-success">
                  <strong>Analysis completed successfully!</strong>
                  <br />
                  File: {analysisResult.filename}
                  <br />
                  Total Pages: {analysisResult.total_pages}
                  <br />
                  Total Skills Identified: {analysisResult.total_skills}
                </div>

                <h4 className="mt-4 mb-3">Extracted Skills</h4>

                {Object.entries(analysisResult.skills || {}).map(
                  ([category, skills]) => (
                    <div className="card mb-3" key={category}>
                      <div className="card-body">
                        <h5 className="card-title">{category}</h5>

                        <div className="d-flex flex-wrap gap-2">
                          {skills.map((skill) => (
                            <span
                              key={skill}
                              className="badge bg-primary"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                )}

                <h4 className="mt-4 mb-3">Extracted Resume Text</h4>

                <div
                  className="border rounded p-3 bg-light"
                  style={{
                    whiteSpace: 'pre-wrap',
                    maxHeight: '400px',
                    overflowY: 'auto',
                  }}
                >
                  {analysisResult.extracted_text}
                </div>

              </div>
            )}

            <div className="privacy-note">
              Your resume is processed temporarily for analysis.
              Uploaded files are not permanently stored by this endpoint.
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer analyzer-footer">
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

export default ResumeAnalyzer;