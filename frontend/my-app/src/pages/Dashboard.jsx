import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpenCheck,
  BriefcaseBusiness,
  Compass,
  FileText,
  FileUp,
  LogOut,
  Mail,
  Menu,
  ScanSearch,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const container =
  'mx-auto w-[calc(100%-36px)] max-w-[1180px] sm:w-[calc(100%-48px)]';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyses, setAnalyses] = useState([]);
  const [mcqStats, setMcqStats] = useState(null);
  const [platformOverview, setPlatformOverview] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = sessionStorage.getItem('token');

      if (!token) {
        navigate('/login', { replace: true });
        return;
      }

      try {
        const response = await fetch(`${API_BASE}/api/users/me`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          sessionStorage.removeItem('token');
          sessionStorage.removeItem('user');
          navigate('/login', { replace: true });
          return;
        }

        setUser(data.user);
        sessionStorage.setItem('user', JSON.stringify(data.user));

        // Fetch supplemental dashboard stats in parallel without blocking profile load
        const [historyRes, mcqRes, overviewRes] = await Promise.allSettled([
          fetch(`${API_BASE}/api/resume/history`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${API_BASE}/api/mcq/stats`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${API_BASE}/api/platform/overview`),
        ]);

        if (historyRes.status === 'fulfilled' && historyRes.value.ok) {
          const historyData = await historyRes.value.json();
          setAnalyses(historyData.analyses || []);
        }

        if (mcqRes.status === 'fulfilled' && mcqRes.value.ok) {
          const mcqData = await mcqRes.value.json();
          setMcqStats(mcqData.stats || null);
        }

        if (overviewRes.status === 'fulfilled' && overviewRes.value.ok) {
          const overviewData = await overviewRes.value.json();
          setPlatformOverview(overviewData.platform || null);
        }
      } catch (error) {
        console.error('Dashboard Error:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/login', { replace: true });
  };

  if (loading) {
    return (
      <div className="dashboard-page flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f8f9fc] px-4 text-[#12243b]">
        <div className="h-11 w-11 animate-spin rounded-full border-4 border-[#dce4ff] border-t-[#4367ef]" />
        <p className="text-sm font-bold text-[#5c697c]">
          Loading your CareerLens workspace...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="dashboard-page flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f8f9fc] px-4 text-center text-[#12243b]">
        <div className="max-w-md rounded-3xl border-1 border-[#e1e7ef] bg-white p-8 shadow-sm">
          <h1 className="text-xl font-extrabold text-[#12243b]">
            Unable to load your profile
          </h1>
          <p className="mt-2 text-sm text-[#66758a]">
            Your session may have expired. Please sign in again to continue.
          </p>
          <Link
            to="/login"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#304dc9] hover:text-white"
          >
            Go to Login
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const latestAnalysis = analyses[0] || null;
  const roadmapState = latestAnalysis
    ? {
        jobRole: latestAnalysis.jobRole,
        missingSkills: latestAnalysis.missingSkills || [],
        matchedSkills: latestAnalysis.matchedSkills || [],
      }
    : undefined;

  const features = [
    {
      number: '01',
      title: 'Resume Analysis',
      description:
        'Upload your PDF resume to extract skills and evaluate role match percentages.',
      link: '/resume-analyzer',
      action: 'Analyze Resume',
      Icon: FileUp,
      accent: 'bg-[#eaf0ff] text-[#4367ef]',
    },
    {
      number: '02',
      title: 'Job Recommendations',
      description:
        'Discover open career roles ranked by how closely they match your skill profile.',
      link: '/job-recommendations',
      action: 'Browse Jobs',
      Icon: BriefcaseBusiness,
      accent: 'bg-[#e6f7f1] text-[#198b6b]',
    },
    {
      number: '03',
      title: 'Learning Roadmap',
      description:
        'Follow a personalized step-by-step path to close skill gaps for your target role.',
      link: '/learning-roadmap',
      state: roadmapState,
      action: 'View Roadmap',
      Icon: Compass,
      accent: 'bg-[#fff1e8] text-[#d58544]',
    },
    {
      number: '04',
      title: 'MCQ Preparation',
      description:
        'Practice role-specific multiple-choice questions across Easy, Medium, and Hard tiers.',
      link: '/mcq-preparation',
      action: 'Start Practice',
      Icon: BookOpenCheck,
      accent: 'bg-[#f1ecff] text-[#855bd3]',
    },
    {
      number: '05',
      title: 'Quiz History',
      description:
        'Review past quiz attempts, inspect performance trends, and track improvement.',
      link: '/quiz-history',
      action: 'View History',
      Icon: BarChart3,
      accent: 'bg-[#eaf0ff] text-[#4367ef]',
    },
  ];

  const navLinks = [
    ['Resume Analyzer', '/resume-analyzer'],
    ['Jobs', '/job-recommendations'],
    ['Roadmap', '/learning-roadmap'],
    ['MCQ Prep', '/mcq-preparation'],
    ['Quiz History', '/quiz-history'],
  ];

  const statCards = [
    {
      label: 'Resume Analyses',
      value: analyses.length,
      helper: latestAnalysis
        ? `Latest: ${latestAnalysis.jobRole}`
        : 'Upload a PDF to start',
      Icon: FileText,
      accent: 'bg-[#eaf0ff] text-[#4367ef]',
    },
    {
      label: 'Latest Role Match',
      value: latestAnalysis ? `${latestAnalysis.matchPercentage}%` : '—',
      helper: latestAnalysis
        ? `${latestAnalysis.matchedSkills?.length || 0} matched skills`
        : 'No analysis recorded yet',
      Icon: TrendingUp,
      accent: 'bg-[#e6f7f1] text-[#198b6b]',
    },
    {
      label: 'Quizzes Completed',
      value: mcqStats?.totalQuizzes ?? 0,
      helper:
        mcqStats && mcqStats.totalQuizzes > 0
          ? `Avg ${mcqStats.averageScore}% · Best ${mcqStats.bestScore}%`
          : 'Try an MCQ session',
      Icon: Award,
      accent: 'bg-[#f1ecff] text-[#855bd3]',
    },
    {
      label: 'Active Job Roles',
      value: platformOverview?.activeJobs ?? 8,
      helper: `${platformOverview?.supportedRolesCount ?? 8} target tracks`,
      Icon: BriefcaseBusiness,
      accent: 'bg-[#fff1e8] text-[#d58544]',
    },
  ];

  return (
    <div className="dashboard-page flex min-h-screen flex-col bg-[#f8f9fc] text-[#12243b]">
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

          <nav
            aria-label="Workspace navigation"
            className="hidden items-center gap-5 text-sm font-bold text-[#5c697c] lg:flex"
          >
            {navLinks.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                className="text-[#5c697c] transition hover:text-[#4367ef]"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2.5 rounded-full border-1 border-[#e1e7ef] bg-[#f8f9fc] py-1.5 pl-1.5 pr-3.5 sm:flex">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#4367ef] text-[11px] font-extrabold text-white">
                {getInitials(user.name)}
              </span>
              <span className="text-xs font-bold text-[#12243b]">
                {user.name}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border-1 border-[#f1cfd4] bg-white px-3.5 py-2 text-xs font-bold text-[#b42318] transition hover:border-[#e59aa2] hover:bg-[#fff5f6]"
            >
              <LogOut size={14} aria-hidden="true" />
              <span>Logout</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="dashboard-mobile-nav"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="rounded-lg p-2 text-[#12243b] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <nav
          id="dashboard-mobile-nav"
          aria-label="Mobile workspace navigation"
          className={`border-t border-[#e1e7ef] bg-white px-6 pb-5 pt-4 lg:hidden ${
            mobileMenuOpen ? 'flex flex-col gap-3' : 'hidden'
          }`}
        >
          {navLinks.map(([label, to]) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-[#12243b]"
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 sm:py-10">
        <div className={`${container} space-y-8`}>
          {/* Welcome Banner */}
          <section
            aria-labelledby="dashboard-welcome-title"
            className="relative overflow-hidden rounded-[25px] bg-[#162b57] px-6 py-8 text-white shadow-[0_24px_60px_rgba(22,43,87,.16)] sm:px-10 sm:py-10"
          >
            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-[640px]">
                <span className="inline-flex items-center gap-2 rounded-full border-1 border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.12em] text-[#cdd9ff]">
                  <Sparkles size={13} aria-hidden="true" />
                  Your Personal Workspace
                </span>

                <h1
                  id="dashboard-welcome-title"
                  className="mt-4 text-[28px] font-extrabold leading-tight tracking-[-.04em] text-white sm:text-[38px]"
                >
                  Welcome back, {user.name}!
                </h1>

                <p className="mt-3 text-sm leading-7 text-[#bfcae4] sm:text-base">
                  Manage your resume insights, bridge skill gaps, practice
                  role-specific MCQs, and explore tailored opportunities.
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-xl border-1 border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-[#e6ecff]">
                  <Mail size={14} aria-hidden="true" />
                  <span>{user.email}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/resume-analyzer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-1 border-white bg-white px-5 py-3.5 text-sm font-bold text-[#233d92] transition hover:-translate-y-0.5 hover:bg-[#edf1ff] hover:text-[#233d92]"
                >
                  Analyze Resume
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/job-recommendations"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-1 border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20 hover:text-white"
                >
                  Explore Jobs
                </Link>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-36 h-[380px] w-[380px] rounded-full border-1 border-white/10 shadow-[0_0_0_55px_rgba(255,255,255,.025),0_0_0_110px_rgba(255,255,255,.025)]"
            />
          </section>

          {/* Metrics Overview */}
          <section aria-label="Workspace summary">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {statCards.map(({ label, value, helper, Icon: StatIcon, accent }) => (
                <div
                  key={label}
                  className="rounded-[19px] border-1 border-[#e1e7ef] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#66758a]">
                      {label}
                    </span>
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-xl ${accent}`}
                    >
                      <StatIcon size={18} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="heading-font mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#12243b]">
                    {value}
                  </div>
                  <p className="mt-1 mb-0 truncate text-xs font-medium text-[#66758a]">
                    {helper}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Workspace Tools */}
          <section aria-labelledby="workspace-tools-title">
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1 text-xs font-extrabold uppercase tracking-[.13em] text-[#4367ef]">
                  Career Tools
                </p>
                <h2
                  id="workspace-tools-title"
                  className="m-0 text-2xl font-extrabold tracking-[-.04em] text-[#12243b] sm:text-[30px]"
                >
                  Explore Your Workspace
                </h2>
              </div>
              <p className="m-0 text-sm text-[#66758a]">
                Choose a tool below to continue your preparation.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(
                ({
                  number,
                  title,
                  description,
                  link,
                  state,
                  action,
                  Icon: FeatureIcon,
                  accent,
                }) => (
                  <Link
                    key={title}
                    to={link}
                    state={state}
                    className="group flex min-h-[215px] flex-col justify-between rounded-[19px] border-1 border-[#e1e7ef] bg-white p-6 text-[#12243b] transition hover:-translate-y-1 hover:border-[#cbd7f6] hover:shadow-xl"
                  >
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <span
                          className={`grid h-11 w-11 place-items-center rounded-[13px] ${accent}`}
                        >
                          <FeatureIcon size={21} aria-hidden="true" />
                        </span>
                        <span className="heading-font text-xs font-extrabold text-[#8390a2]">
                          {number}
                        </span>
                      </div>

                      <h3 className="mb-2 text-lg font-extrabold tracking-tight text-[#12243b]">
                        {title}
                      </h3>
                      <p className="mb-0 text-[13px] leading-6 text-[#66758a]">
                        {description}
                      </p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#4367ef] group-hover:underline">
                      {action}
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                )
              )}
            </div>
          </section>

          {/* Recent Resume Analyses */}
          <section aria-labelledby="recent-analyses-title">
            <div className="rounded-3xl border-1 border-[#e1e7ef] bg-white p-6 shadow-sm">
              <div className="mb-5 flex flex-col justify-between gap-3 border-b border-[#edf0f5] pb-4 sm:flex-row sm:items-center">
                <div>
                  <h2
                    id="recent-analyses-title"
                    className="m-0 text-lg font-extrabold text-[#12243b]"
                  >
                    Recent Resume Analyses
                  </h2>
                  <p className="mt-1 mb-0 text-xs text-[#66758a]">
                    Your latest uploaded resume evaluations saved to your
                    account.
                  </p>
                </div>
                <Link
                  to="/resume-analyzer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4367ef] hover:underline"
                >
                  New analysis
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              {analyses.length === 0 ? (
                <div className="rounded-2xl border-1 border-dashed border-[#cfd8e7] bg-[#f8f9fc] p-6 text-center">
                  <p className="mb-3 text-sm font-semibold text-[#5c697c]">
                    You haven&apos;t saved any resume analyses in this session
                    yet.
                  </p>
                  <Link
                    to="/resume-analyzer"
                    className="inline-flex items-center gap-2 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#304dc9] hover:text-white"
                  >
                    Upload Resume PDF
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <div className="grid gap-3">
                  {analyses.slice(0, 3).map((item) => (
                    <div
                      key={item._id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border-1 border-[#edf0f5] bg-[#f8f9fc] p-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-sm font-extrabold text-[#12243b]">
                            {item.jobRole}
                          </span>
                          <span className="rounded-full bg-[#e9f8f0] px-2.5 py-0.5 text-[11px] font-extrabold text-[#168a5f]">
                            {item.matchPercentage}% match
                          </span>
                        </div>
                        <p className="mt-1 mb-0 truncate text-xs text-[#66758a]">
                          {item.filename} · {item.totalSkills} skills extracted ·{' '}
                          {item.missingSkills?.length || 0} missing skills
                        </p>
                      </div>

                      <Link
                        to="/learning-roadmap"
                        state={{
                          jobRole: item.jobRole,
                          missingSkills: item.missingSkills || [],
                          matchedSkills: item.matchedSkills || [],
                        }}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border-1 border-[#cfd8e7] bg-white px-3.5 py-2 text-xs font-bold text-[#12243b] transition hover:border-[#4367ef] hover:text-[#4367ef]"
                      >
                        View Roadmap
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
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
              to="/resume-analyzer"
              className="text-[#647187] hover:text-[#4367ef]"
            >
              Resume Analyzer
            </Link>
            <Link
              to="/job-recommendations"
              className="text-[#647187] hover:text-[#4367ef]"
            >
              Jobs
            </Link>
            <Link
              to="/quiz-history"
              className="text-[#647187] hover:text-[#4367ef]"
            >
              Quiz History
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;
