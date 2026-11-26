import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  DollarSign,
  FileUp,
  MapPin,
  Plus,
  ScanSearch,
  Search,
  Sparkles,
  X,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const container =
  'mx-auto w-[calc(100%-36px)] max-w-[1180px] sm:w-[calc(100%-48px)]';

const SUGGESTED_SKILLS = [
  'React.js',
  'JavaScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Python',
  'SQL',
  'HTML',
  'CSS',
  'Git',
  'Docker',
  'AWS',
  'Machine Learning',
];

function flattenSkillsInput(skillsInput) {
  if (!skillsInput) return [];
  if (Array.isArray(skillsInput)) return skillsInput;
  if (typeof skillsInput === 'object') {
    return Object.values(skillsInput).flat().filter(Boolean);
  }
  return [];
}

function JobRecommendations() {
  const location = useLocation();
  const navigate = useNavigate();

  const stateRole = location.state?.jobRole || '';
  const initialStateSkills = useMemo(
    () => flattenSkillsInput(location.state?.skills),
    [location.state]
  );

  const isAuthenticated = Boolean(sessionStorage.getItem('token'));

  const [jobs, setJobs] = useState([]);
  const [activeSkills, setActiveSkills] = useState(initialStateSkills);
  const [preferredRole, setPreferredRole] = useState(stateRole);
  const [skillInput, setSkillInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Optional job posting modal state (for signed-in users)
  const [showPostModal, setShowPostModal] = useState(false);
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState('');
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: 'Remote',
    employmentType: 'Full-time',
    jobRole: 'Full Stack Developer',
    description: '',
    requiredSkills: '',
    experienceLevel: '1-3 years',
    salaryRange: 'Competitive',
  });

  useEffect(() => {
    let active = true;

    const loadRecommendations = async () => {
      setLoading(true);
      setError('');

      try {
        let response;
        const token = sessionStorage.getItem('token');

        if (activeSkills.length > 0) {
          response = await fetch(`${API_BASE}/api/jobs/recommendations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              skills: activeSkills,
              jobRole: preferredRole,
            }),
          });
        } else {
          response = await fetch(`${API_BASE}/api/jobs/recommendations`, {
            headers: token ? { Authorization: `Bearer ${token}` } : undefined,
          });
        }

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to load job recommendations.');
        }

        if (active) {
          setJobs(data.recommendations || []);
          if (
            activeSkills.length === 0 &&
            Array.isArray(data.skillsUsed) &&
            data.skillsUsed.length > 0
          ) {
            setActiveSkills(data.skillsUsed);
          }
          if (!preferredRole && data.jobRole) {
            setPreferredRole(data.jobRole);
          }
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Failed to load job recommendations.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadRecommendations();
    return () => {
      active = false;
    };
  }, [activeSkills, preferredRole]);

  const handleAddSkill = (skillToAdd) => {
    const cleaned = skillToAdd.trim();
    if (!cleaned) return;
    const exists = activeSkills.some(
      (s) => s.toLowerCase() === cleaned.toLowerCase()
    );
    if (!exists) {
      setActiveSkills((prev) => [...prev, cleaned]);
    }
    setSkillInput('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    setActiveSkills((prev) => prev.filter((s) => s !== skillToRemove));
  };

  const handlePostJob = async (event) => {
    event.preventDefault();
    const token = sessionStorage.getItem('token');
    if (!token) {
      setPostError('Please sign in to create a job posting.');
      return;
    }

    setPosting(true);
    setPostError('');

    try {
      const response = await fetch(`${API_BASE}/api/jobs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newJob),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to create job posting.');
      }

      setShowPostModal(false);
      setNewJob({
        title: '',
        company: '',
        location: 'Remote',
        employmentType: 'Full-time',
        jobRole: 'Full Stack Developer',
        description: '',
        requiredSkills: '',
        experienceLevel: '1-3 years',
        salaryRange: 'Competitive',
      });
      // Trigger refresh
      setActiveSkills((prev) => [...prev]);
    } catch (err) {
      setPostError(err.message || 'Failed to create job posting.');
    } finally {
      setPosting(false);
    }
  };

  const availableRoles = useMemo(() => {
    const unique = new Set(jobs.map((job) => job.jobRole).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesRole = roleFilter === 'All' || job.jobRole === roleFilter;
      const matchesSearch =
        !query ||
        job.title?.toLowerCase().includes(query) ||
        job.company?.toLowerCase().includes(query) ||
        job.jobRole?.toLowerCase().includes(query) ||
        job.description?.toLowerCase().includes(query) ||
        (job.requiredSkills || []).some((s) => s.toLowerCase().includes(query));
      return matchesRole && matchesSearch;
    });
  }, [jobs, roleFilter, searchQuery]);

  return (
    <div className="jobs-page flex min-h-screen flex-col bg-[#f8f9fc] text-[#12243b]">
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

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to={isAuthenticated ? '/dashboard' : '/'}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5c697c] transition hover:text-[#4367ef]"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>{isAuthenticated ? 'Back to Dashboard' : 'Back to Home'}</span>
            </Link>

            {isAuthenticated && (
              <button
                type="button"
                onClick={() => setShowPostModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border-1 border-[#cfd8e7] bg-white px-3.5 py-2 text-xs font-bold text-[#12243b] transition hover:border-[#4367ef] hover:text-[#4367ef]"
              >
                <Plus size={14} aria-hidden="true" />
                <span>Post Job</span>
              </button>
            )}

            <Link
              to="/resume-analyzer"
              className="hidden items-center gap-1.5 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#304dc9] hover:text-white sm:inline-flex"
            >
              <FileUp size={14} aria-hidden="true" />
              Analyze Resume
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[radial-gradient(circle_at_78%_20%,#e6ebff_0,transparent_40%),linear-gradient(180deg,#ffffff_0%,#f8f9fc_100%)] py-12 sm:py-14">
        <div className={`${container} text-center`}>
          <span className="inline-flex items-center gap-2 rounded-full border-1 border-[#dce4ff] bg-[#e9eeff] px-3 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#405cdb]">
            <Sparkles size={13} aria-hidden="true" />
            Skill-Matched Opportunities
          </span>

          <h1 className="mx-auto mt-5 max-w-[700px] text-[34px] font-extrabold leading-[1.15] tracking-[-.05em] text-[#12243b] sm:text-[48px]">
            Job Recommendations<span className="text-[#4367ef]">.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-[620px] text-sm leading-7 text-[#66758a] sm:text-base">
            Explore curated openings ranked against your skill profile, inspect
            missing requirements, and jump straight into your learning roadmap.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 pb-16">
        <div className={`${container} space-y-6`}>
          {/* Skill Profile & Filter Bar */}
          <div className="rounded-3xl border-1 border-[#e1e7ef] bg-white p-5 shadow-sm sm:p-6">
            <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
              {/* Active Skills Builder */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#4367ef]">
                    Your Matching Skills ({activeSkills.length})
                  </span>
                  {activeSkills.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveSkills([])}
                      className="text-xs font-bold text-[#66758a] hover:text-[#b42318]"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAddSkill(skillInput);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="Add a skill (e.g., React.js, Python, SQL)"
                    className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] px-3.5 py-2.5 text-sm text-[#12243b] placeholder-[#8b98aa] focus:border-[#4367ef] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#4367ef]/15"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#304dc9]"
                  >
                    <Plus size={15} aria-hidden="true" />
                    Add
                  </button>
                </form>

                {/* Active Skill Pills */}
                {activeSkills.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#e9eeff] px-2.5 py-1 text-xs font-bold text-[#405cdb]"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          aria-label={`Remove ${skill}`}
                          className="rounded hover:text-[#12243b]"
                        >
                          <X size={13} aria-hidden="true" />
                        </button>
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 mb-0 text-xs text-[#66758a]">
                    Add skills above, pick quick tags below, or{' '}
                    <Link
                      to="/resume-analyzer"
                      className="font-bold text-[#4367ef] hover:underline"
                    >
                      analyze your resume
                    </Link>{' '}
                    to rank jobs automatically.
                  </p>
                )}

                {/* Quick Add Suggestions */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[11px] font-bold text-[#8390a2]">
                    Quick add:
                  </span>
                  {SUGGESTED_SKILLS.filter(
                    (s) =>
                      !activeSkills.some(
                        (a) => a.toLowerCase() === s.toLowerCase()
                      )
                  )
                    .slice(0, 6)
                    .map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleAddSkill(skill)}
                        className="rounded-md border-1 border-[#e1e7ef] bg-[#f8f9fc] px-2 py-1 text-[11px] font-semibold text-[#5c697c] transition hover:border-[#4367ef] hover:text-[#4367ef]"
                      >
                        + {skill}
                      </button>
                    ))}
                </div>
              </div>

              {/* Search & Role Filter */}
              <div className="flex flex-col justify-between gap-3 rounded-2xl border-1 border-[#edf0f5] bg-[#f8f9fc] p-4">
                <div>
                  <label
                    htmlFor="job-search"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#45556c]"
                  >
                    Search Openings
                  </label>
                  <div className="relative">
                    <Search
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8390a2]"
                    />
                    <input
                      id="job-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Role, company, or skill..."
                      className="w-full rounded-xl border-1 border-[#cfd8e7] bg-white py-2.5 pl-10 pr-4 text-sm text-[#12243b] placeholder-[#8b98aa] focus:border-[#4367ef] focus:outline-none focus:ring-3 focus:ring-[#4367ef]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="role-filter"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#45556c]"
                  >
                    Filter by Track
                  </label>
                  <select
                    id="role-filter"
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="w-full rounded-xl border-1 border-[#cfd8e7] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#12243b] focus:border-[#4367ef] focus:outline-none focus:ring-3 focus:ring-[#4367ef]/15"
                  >
                    {availableRoles.map((role) => (
                      <option key={role} value={role}>
                        {role === 'All' ? 'All Career Tracks' : role}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results Status */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-2xl border-1 border-[#f5c2c7] bg-[#fff5f6] px-4 py-3 text-sm font-semibold text-[#b42318]"
            >
              <AlertCircle
                size={18}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              />
              <span>{error}</span>
            </div>
          )}

          {/* Jobs List */}
          {loading ? (
            <div className="grid gap-4 md:grid-cols-2">
              {[1, 2, 3, 4].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-64 animate-pulse rounded-3xl border-1 border-[#e1e7ef] bg-white p-6"
                />
              ))}
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="rounded-3xl border-1 border-[#e1e7ef] bg-white p-10 text-center">
              <p className="mb-3 text-base font-bold text-[#12243b]">
                No job openings match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setRoleFilter('All');
                }}
                className="inline-flex items-center gap-2 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#304dc9]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {filteredJobs.map((job) => {
                const match = job.matchPercentage ?? 0;
                const hasSkills = activeSkills.length > 0;
                const badgeStyle =
                  match >= 70
                    ? 'bg-[#e9f8f0] text-[#168a5f]'
                    : match >= 40
                    ? 'bg-[#e9eeff] text-[#4367ef]'
                    : 'bg-[#fff0e8] text-[#b66a31]';

                return (
                  <article
                    key={job._id || job.title}
                    className="flex flex-col justify-between rounded-3xl border-1 border-[#e1e7ef] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#cbd7f6] hover:shadow-xl"
                  >
                    <div>
                      {/* Card Top Row */}
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="inline-block rounded-full bg-[#f0f3fb] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4367ef]">
                            {job.jobRole}
                          </span>
                          <h2 className="mt-2.5 mb-1 text-xl font-extrabold text-[#12243b]">
                            {job.title}
                          </h2>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#66758a]">
                            <span className="inline-flex items-center gap-1">
                              <Building2 size={13} aria-hidden="true" />
                              {job.company}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin size={13} aria-hidden="true" />
                              {job.location}
                            </span>
                          </div>
                        </div>

                        {hasSkills && (
                          <span
                            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-extrabold ${badgeStyle}`}
                          >
                            {match}% Match
                          </span>
                        )}
                      </div>

                      {/* Metadata Chips */}
                      <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-bold text-[#45556c]">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#f8f9fc] px-2.5 py-1">
                          <BriefcaseBusiness size={12} aria-hidden="true" />
                          {job.employmentType}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#f8f9fc] px-2.5 py-1">
                          <Clock size={12} aria-hidden="true" />
                          {job.experienceLevel}
                        </span>
                        {job.salaryRange && (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-[#f8f9fc] px-2.5 py-1">
                            <DollarSign size={12} aria-hidden="true" />
                            {job.salaryRange}
                          </span>
                        )}
                      </div>

                      <p className="mt-4 mb-0 text-sm leading-6 text-[#66758a]">
                        {job.description}
                      </p>

                      {/* Required Skills */}
                      <div className="mt-4 border-t border-[#edf0f5] pt-4">
                        <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#66758a]">
                          Required Skills
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(job.requiredSkills || []).map((skill) => {
                            const isMatched = (job.matchedSkills || []).includes(
                              skill
                            );
                            return (
                              <span
                                key={skill}
                                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold ${
                                  !hasSkills
                                    ? 'border-1 border-[#e1e7ef] bg-[#f8f9fc] text-[#12243b]'
                                    : isMatched
                                    ? 'bg-[#e9f8f0] text-[#16845d]'
                                    : 'bg-[#fff0e8] text-[#b66a31]'
                                }`}
                              >
                                {hasSkills && isMatched && (
                                  <CheckCircle2 size={11} aria-hidden="true" />
                                )}
                                {skill}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#edf0f5] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          navigate('/learning-roadmap', {
                            state: {
                              jobRole: job.jobRole,
                              missingSkills:
                                hasSkills && Array.isArray(job.missingSkills)
                                  ? job.missingSkills
                                  : job.requiredSkills || [],
                              matchedSkills: job.matchedSkills || [],
                            },
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#304dc9]"
                      >
                        <Compass size={14} aria-hidden="true" />
                        Learning Roadmap
                      </button>

                      <Link
                        to="/mcq-preparation"
                        className="inline-flex items-center gap-1.5 rounded-xl border-1 border-[#cfd8e7] bg-white px-4 py-2.5 text-xs font-bold text-[#12243b] transition hover:border-[#4367ef] hover:text-[#4367ef]"
                      >
                        <BookOpenCheck size={14} aria-hidden="true" />
                        Practice MCQs
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Post New Job Modal */}
      {showPostModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="post-job-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12243b]/50 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-1 border-[#e1e7ef] bg-white p-6 shadow-2xl sm:p-7">
            <div className="mb-4 flex items-center justify-between">
              <h2
                id="post-job-title"
                className="m-0 text-xl font-extrabold text-[#12243b]"
              >
                Create Job Posting
              </h2>
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#66758a] hover:bg-[#f0f3fb] hover:text-[#12243b]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handlePostJob} className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#45556c]">
                    Job Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newJob.title}
                    onChange={(e) =>
                      setNewJob({ ...newJob, title: e.target.value })
                    }
                    placeholder="e.g. React Frontend Engineer"
                    className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] px-3 py-2 text-sm text-[#12243b]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#45556c]">
                    Company
                  </label>
                  <input
                    type="text"
                    required
                    value={newJob.company}
                    onChange={(e) =>
                      setNewJob({ ...newJob, company: e.target.value })
                    }
                    placeholder="e.g. CareerLens Labs"
                    className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] px-3 py-2 text-sm text-[#12243b]"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#45556c]">
                    Target Career Track
                  </label>
                  <input
                    type="text"
                    required
                    value={newJob.jobRole}
                    onChange={(e) =>
                      setNewJob({ ...newJob, jobRole: e.target.value })
                    }
                    className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] px-3 py-2 text-sm text-[#12243b]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#45556c]">
                    Location
                  </label>
                  <input
                    type="text"
                    value={newJob.location}
                    onChange={(e) =>
                      setNewJob({ ...newJob, location: e.target.value })
                    }
                    className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] px-3 py-2 text-sm text-[#12243b]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#45556c]">
                  Required Skills (comma-separated)
                </label>
                <input
                  type="text"
                  required
                  value={newJob.requiredSkills}
                  onChange={(e) =>
                    setNewJob({ ...newJob, requiredSkills: e.target.value })
                  }
                  placeholder="React.js, JavaScript, HTML, CSS, Git"
                  className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] px-3 py-2 text-sm text-[#12243b]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#45556c]">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={newJob.description}
                  onChange={(e) =>
                    setNewJob({ ...newJob, description: e.target.value })
                  }
                  placeholder="Describe the role responsibilities..."
                  className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] px-3 py-2 text-sm text-[#12243b]"
                />
              </div>

              {postError && (
                <p className="mb-0 text-xs font-semibold text-[#b42318]">
                  {postError}
                </p>
              )}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="rounded-xl border-1 border-[#cfd8e7] bg-white px-4 py-2.5 text-xs font-bold text-[#5c697c]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={posting}
                  className="rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#304dc9] disabled:opacity-60"
                >
                  {posting ? 'Saving...' : 'Publish Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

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

export default JobRecommendations;
