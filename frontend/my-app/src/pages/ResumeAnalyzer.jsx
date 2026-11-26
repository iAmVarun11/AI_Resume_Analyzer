import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  FileText,
  FileUp,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const container =
  'mx-auto w-[calc(100%-36px)] max-w-[1180px] sm:w-[calc(100%-48px)]';

const DEFAULT_ROLES = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Software Engineer',
  'Data Analyst',
  'Data Scientist',
  'Machine Learning Engineer',
  'DevOps Engineer',
];

function ResumeAnalyzer() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [jobRole, setJobRole] = useState('');
  const [roles, setRoles] = useState(DEFAULT_ROLES);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const isAuthenticated = Boolean(sessionStorage.getItem('token'));

  useEffect(() => {
    let active = true;

    const loadRoles = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/resume/roles`);
        if (!response.ok) return;
        const data = await response.json();
        if (active && data?.success && Array.isArray(data.roles)) {
          setRoles(data.roles.map((item) => item.role));
        }
      } catch {
        // Keep DEFAULT_ROLES fallback if backend is unavailable
      }
    };

    loadRoles();
    return () => {
      active = false;
    };
  }, []);

  const validateAndSelectFile = (file) => {
    if (!file) return;

    if (
      file.type !== 'application/pdf' ||
      !file.name.toLowerCase().endsWith('.pdf')
    ) {
      setSelectedFile(null);
      setAnalysisResult(null);
      setIsError(true);
      setMessage('Please upload a PDF file only.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setSelectedFile(null);
      setAnalysisResult(null);
      setIsError(true);
      setMessage('File size must not exceed 10 MB.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setSelectedFile(file);
    setAnalysisResult(null);
    setIsError(false);
    setMessage('');
  };

  const handleFileChange = (event) => {
    validateAndSelectFile(event.target.files?.[0]);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    if (loading) return;
    validateAndSelectFile(event.dataTransfer.files?.[0]);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setAnalysisResult(null);
    setIsError(false);
    setMessage('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAnalyze = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setIsError(true);
      setMessage('Please upload your resume first.');
      return;
    }

    if (!jobRole) {
      setIsError(true);
      setMessage('Please select your desired job role.');
      return;
    }

    setLoading(true);
    setIsError(false);
    setMessage('');
    setAnalysisResult(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('job_role', jobRole);

      const token = sessionStorage.getItem('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : undefined;

      const response = await fetch(`${API_BASE}/api/resume/analyze`, {
        method: 'POST',
        headers,
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Resume analysis failed.');
      }

      setAnalysisResult(data);
      setIsError(false);
      setMessage('Your resume has been analyzed successfully!');
    } catch (error) {
      console.error('Resume analysis error:', error);
      setIsError(true);
      setMessage(
        error.message || 'Unable to analyze your resume. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyText = async () => {
    if (!analysisResult?.extracted_text) return;
    try {
      await navigator.clipboard.writeText(analysisResult.extracted_text);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const matchPercentage = analysisResult?.job_match?.match_percentage ?? 0;

  return (
    <div className="analyzer-page flex min-h-screen flex-col bg-[#f8f9fc] text-[#12243b]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#e1e7ef] bg-white/95 backdrop-blur-xl">
        <div
          className={`${container} flex h-[74px] items-center justify-between gap-4`}
        >
          <Link
            to="/"
            aria-label="CareerLens home"
            className="heading-font flex items-center gap-3 whitespace-nowrap text-xl font-extrabold tracking-[-.055em] text-[#12243b]"
          >
            <span className="grid h-9 w-9 -rotate-[8deg] place-items-center rounded-xl bg-[#4367ef] text-white">
              <ScanSearch size={21} aria-hidden="true" />
            </span>
            <span>
              CareerLens<span className="text-[#4367ef]">.</span>
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              to={isAuthenticated ? '/dashboard' : '/'}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5c697c] transition hover:text-[#4367ef]"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>{isAuthenticated ? 'Back to Dashboard' : 'Back to Home'}</span>
            </Link>

            {!isAuthenticated && (
              <Link
                to="/login"
                className="hidden rounded-xl border-1 border-[#cfd8e7] bg-white px-4 py-2 text-xs font-bold text-[#12243b] transition hover:border-[#4367ef] hover:text-[#4367ef] sm:inline-flex"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Hero Heading */}
      <section className="bg-[radial-gradient(circle_at_78%_20%,#e6ebff_0,transparent_40%),linear-gradient(180deg,#ffffff_0%,#f8f9fc_100%)] py-12 sm:py-14">
        <div className={`${container} text-center`}>
          <span className="inline-flex items-center gap-2 rounded-full border-1 border-[#dce4ff] bg-[#e9eeff] px-3 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#405cdb]">
            <Sparkles size={13} aria-hidden="true" />
            AI-Powered Analysis
          </span>

          <h1 className="mx-auto mt-5 max-w-[680px] text-[34px] font-extrabold leading-[1.15] tracking-[-.05em] text-[#12243b] sm:text-[48px]">
            Analyze Your Resume<span className="text-[#4367ef]">.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-[600px] text-sm leading-7 text-[#66758a] sm:text-base">
            Upload your PDF resume and select your target career role to extract
            skills, evaluate your match percentage, and identify skill gaps.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 pb-16">
        <div className={`${container} space-y-8`}>
          {/* Upload & Configuration Card */}
          <div className="mx-auto max-w-[820px] rounded-3xl border-1 border-[#e1e7ef] bg-white p-6 shadow-[0_24px_60px_rgba(30,51,105,.08)] sm:p-9">
            <form onSubmit={handleAnalyze} className="space-y-6">
              <div>
                <h2 className="m-0 text-xl font-extrabold text-[#12243b]">
                  Upload Your Resume
                </h2>
                <p className="mt-1 mb-0 text-sm text-[#66758a]">
                  Supported format: PDF only. Maximum file size: 10 MB.
                </p>
              </div>

              <label
                htmlFor="resume-upload"
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
                  isDragging
                    ? 'border-[#4367ef] bg-[#eef2ff]'
                    : 'border-[#b9cbed] bg-[#f8faff] hover:border-[#4367ef] hover:bg-[#eff4ff]'
                }`}
              >
                <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#e7efff] text-[#4367ef]">
                  <FileUp size={26} aria-hidden="true" />
                </span>

                <span className="heading-font text-base font-extrabold text-[#12243b]">
                  Choose or drop your resume PDF
                </span>
                <span className="mt-1 text-xs text-[#66758a]">
                  Click here to browse files from your computer
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-xl border-1 border-[#cfd8e7] bg-white px-4 py-2 text-xs font-bold text-[#4367ef] shadow-sm">
                  Browse Files
                </span>

                <input
                  ref={fileInputRef}
                  type="file"
                  id="resume-upload"
                  accept=".pdf,application/pdf"
                  onChange={handleFileChange}
                  disabled={loading}
                  hidden
                />
              </label>

              {selectedFile && (
                <div className="flex items-center justify-between gap-4 rounded-2xl border-1 border-[#dce8ff] bg-[#f0f5ff] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#4367ef] shadow-sm">
                      <FileText size={19} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <strong className="block truncate text-sm font-bold text-[#12243b]">
                        {selectedFile.name}
                      </strong>
                      <small className="block text-xs text-[#66758a]">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB ·
                        PDF Ready
                      </small>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleRemoveFile}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border-1 border-[#f1cfd4] bg-white px-3 py-2 text-xs font-bold text-[#b42318] transition hover:bg-[#fff5f6] disabled:opacity-50"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    Remove
                  </button>
                </div>
              )}

              <div>
                <label
                  htmlFor="job-role"
                  className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#45556c]"
                >
                  Select Your Desired Job Role
                </label>

                <select
                  id="job-role"
                  value={jobRole}
                  disabled={loading}
                  onChange={(event) => {
                    setJobRole(event.target.value);
                    setAnalysisResult(null);
                    setMessage('');
                    setIsError(false);
                  }}
                  className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] px-4 py-3 text-sm font-medium text-[#12243b] transition focus:border-[#4367ef] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#4367ef]/15"
                >
                  <option value="">Choose a job role</option>
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              {message && (
                <div
                  role={isError ? 'alert' : 'status'}
                  className={`flex items-start gap-2.5 rounded-xl border-1 px-4 py-3 text-xs font-semibold ${
                    isError
                      ? 'border-[#f5c2c7] bg-[#fff5f6] text-[#b42318]'
                      : 'border-[#bce3d1] bg-[#edf9f3] text-[#16794f]'
                  }`}
                >
                  {isError ? (
                    <AlertCircle
                      size={16}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0"
                    />
                  ) : (
                    <CheckCircle2
                      size={16}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0"
                    />
                  )}
                  <span>{message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#304dc9] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Analyzing Resume...
                  </>
                ) : (
                  <>
                    Analyze Resume
                    <ArrowRight size={17} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 border-t border-[#edf0f5] pt-5 text-center text-xs text-[#8390a2]">
              <ShieldCheck size={15} aria-hidden="true" className="shrink-0" />
              <span>
                Your resume is processed temporarily for analysis. Uploaded PDF
                files are not permanently stored.
              </span>
            </div>
          </div>

          {/* Analysis Results */}
          {analysisResult && (
            <div className="mx-auto max-w-[820px] space-y-6">
              {/* Summary Metrics Strip */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border-1 border-[#e1e7ef] bg-white p-5 shadow-sm">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#66758a]">
                    Analyzed File
                  </span>
                  <p className="mt-2 mb-0 truncate text-sm font-extrabold text-[#12243b]">
                    {analysisResult.filename}
                  </p>
                </div>
                <div className="rounded-2xl border-1 border-[#e1e7ef] bg-white p-5 shadow-sm">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#66758a]">
                    Total Pages
                  </span>
                  <p className="heading-font mt-1.5 mb-0 text-2xl font-extrabold text-[#12243b]">
                    {analysisResult.total_pages}
                  </p>
                </div>
                <div className="rounded-2xl border-1 border-[#e1e7ef] bg-white p-5 shadow-sm">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#66758a]">
                    Skills Identified
                  </span>
                  <p className="heading-font mt-1.5 mb-0 text-2xl font-extrabold text-[#4367ef]">
                    {analysisResult.total_skills}
                  </p>
                </div>
              </div>

              {/* Job Role Match Card */}
              {analysisResult.job_match && (
                <div className="rounded-3xl border-1 border-[#e1e7ef] bg-white p-6 shadow-[0_24px_60px_rgba(30,51,105,.08)] sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0f5] pb-4">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#4367ef]">
                        Job Role Match Analysis
                      </span>
                      <h2 className="mt-1 mb-0 text-xl font-extrabold text-[#12243b]">
                        {analysisResult.job_match.job_role}
                      </h2>
                    </div>
                    <span className="rounded-full bg-[#e9f8f0] px-3 py-1 text-xs font-extrabold text-[#168a5f]">
                      {analysisResult.job_match.matched_count} matched ·{' '}
                      {analysisResult.job_match.missing_count} missing
                    </span>
                  </div>

                  <div className="grid items-center gap-6 py-6 sm:grid-cols-[160px_1fr]">
                    <div
                      className="mx-auto grid h-[142px] w-[142px] place-items-center rounded-full"
                      style={{
                        background: `conic-gradient(#4367ef 0% ${matchPercentage}%, #e8edfa ${matchPercentage}% 100%)`,
                      }}
                    >
                      <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                        <strong className="heading-font text-3xl font-extrabold tracking-tighter text-[#12243b]">
                          {matchPercentage}%
                        </strong>
                        <span className="text-[11px] font-semibold text-[#66758a]">
                          Match Score
                        </span>
                      </div>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <h3 className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#16845d]">
                          <CheckCircle2 size={15} aria-hidden="true" />
                          Skills You Already Have (
                          {analysisResult.job_match.matched_skills.length})
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {analysisResult.job_match.matched_skills.length ===
                          0 ? (
                            <span className="text-xs text-[#66758a]">
                              No required role skills matched yet.
                            </span>
                          ) : (
                            analysisResult.job_match.matched_skills.map(
                              (skill) => (
                                <span
                                  key={skill}
                                  className="rounded-lg bg-[#e9f8f0] px-3 py-1.5 text-xs font-bold text-[#16845d]"
                                >
                                  {skill}
                                </span>
                              )
                            )
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#b66a31]">
                          <AlertTriangle size={15} aria-hidden="true" />
                          Skills You Need to Learn (
                          {analysisResult.job_match.missing_skills.length})
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {analysisResult.job_match.missing_skills.length ===
                          0 ? (
                            <span className="text-xs font-semibold text-[#16845d]">
                              All identified role requirements are covered!
                            </span>
                          ) : (
                            analysisResult.job_match.missing_skills.map(
                              (skill) => (
                                <span
                                  key={skill}
                                  className="rounded-lg bg-[#fff0e8] px-3 py-1.5 text-xs font-bold text-[#b66a31]"
                                >
                                  {skill}
                                </span>
                              )
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Next Step Actions */}
                  <div className="flex flex-wrap gap-3 border-t border-[#edf0f5] pt-5">
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/learning-roadmap', {
                          state: {
                            jobRole:
                              analysisResult.job_match.job_role || jobRole,
                            missingSkills:
                              analysisResult.job_match.missing_skills || [],
                            matchedSkills:
                              analysisResult.job_match.matched_skills || [],
                          },
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#304dc9]"
                    >
                      <Compass size={17} aria-hidden="true" />
                      Build My Learning Roadmap
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        navigate('/job-recommendations', {
                          state: {
                            jobRole:
                              analysisResult.job_match.job_role || jobRole,
                            skills: analysisResult.skills || {},
                            missingSkills:
                              analysisResult.job_match.missing_skills || [],
                            matchedSkills:
                              analysisResult.job_match.matched_skills || [],
                          },
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-xl border-1 border-[#cfd8e7] bg-white px-5 py-3 text-sm font-bold text-[#12243b] transition hover:border-[#4367ef] hover:text-[#4367ef]"
                    >
                      <BriefcaseBusiness size={17} aria-hidden="true" />
                      Find Matching Jobs
                    </button>
                  </div>
                </div>
              )}

              {/* Extracted Skills by Category */}
              <div className="rounded-3xl border-1 border-[#e1e7ef] bg-white p-6 shadow-sm sm:p-8">
                <h2 className="mb-4 text-lg font-extrabold text-[#12243b]">
                  Extracted Skills by Category
                </h2>
                {Object.keys(analysisResult.skills || {}).length === 0 ? (
                  <p className="mb-0 text-sm text-[#66758a]">
                    No categorized skills were extracted from this PDF.
                  </p>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {Object.entries(analysisResult.skills || {}).map(
                      ([category, skills]) => (
                        <div
                          key={category}
                          className="rounded-2xl border-1 border-[#edf0f5] bg-[#f8f9fc] p-4"
                        >
                          <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#4367ef]">
                            {category}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-lg border-1 border-[#dce4ff] bg-white px-2.5 py-1 text-xs font-bold text-[#12243b]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>

              {/* Extracted Resume Text */}
              <div className="rounded-3xl border-1 border-[#e1e7ef] bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h2 className="m-0 text-lg font-extrabold text-[#12243b]">
                    Extracted Resume Text
                  </h2>
                  <button
                    type="button"
                    onClick={handleCopyText}
                    className="inline-flex items-center gap-1.5 rounded-xl border-1 border-[#cfd8e7] bg-white px-3 py-1.5 text-xs font-bold text-[#5c697c] transition hover:border-[#4367ef] hover:text-[#4367ef]"
                  >
                    {copiedText ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        Copy Text
                      </>
                    )}
                  </button>
                </div>

                <div className="max-h-[380px] overflow-y-auto whitespace-pre-wrap rounded-2xl border-1 border-[#e1e7ef] bg-[#f8f9fc] p-4 font-mono text-xs leading-6 text-[#334155]">
                  {analysisResult.extracted_text}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e1e7ef] bg-white py-6">
        <div
          className={`${container} flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left`}
        >
          <p className="m-0 text-xs text-[#66758a]">
            © 2026 CareerLens. AI-Powered Resume Analyzer and Job Recommendation
            Platform.
          </p>
          <div className="flex flex-wrap justify-center gap-5 text-xs font-bold text-[#647187]">
            <Link to="/" className="text-[#647187] hover:text-[#4367ef]">
              Home
            </Link>
            <Link
              to="/job-recommendations"
              className="text-[#647187] hover:text-[#4367ef]"
            >
              Jobs
            </Link>
            <Link
              to="/learning-roadmap"
              className="text-[#647187] hover:text-[#4367ef]"
            >
              Roadmap
            </Link>
            <Link
              to="/mcq-preparation"
              className="text-[#647187] hover:text-[#4367ef]"
            >
              MCQ Prep
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ResumeAnalyzer;
