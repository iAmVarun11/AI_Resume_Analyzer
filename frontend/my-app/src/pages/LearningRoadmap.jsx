import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  Compass,
  Flag,
  Lightbulb,
  MapPin,
  ScanSearch,
  Sparkles,
  Trophy,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const container =
  'mx-auto w-[calc(100%-36px)] max-w-[1180px] sm:w-[calc(100%-48px)]';

const DEFAULT_ROLES = [
  {
    role: 'Frontend Developer',
    requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Git'],
  },
  {
    role: 'Backend Developer',
    requiredSkills: [
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'SQL',
      'Git',
    ],
  },
  {
    role: 'Full Stack Developer',
    requiredSkills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Git',
    ],
  },
  {
    role: 'Software Engineer',
    requiredSkills: [
      'Python',
      'Java',
      'Data Structures and Algorithms',
      'DBMS',
      'Operating Systems',
      'Git',
    ],
  },
  {
    role: 'Data Analyst',
    requiredSkills: [
      'Python',
      'SQL',
      'Excel',
      'Statistics',
      'Data Visualization',
    ],
  },
  {
    role: 'Data Scientist',
    requiredSkills: [
      'Python',
      'SQL',
      'Statistics',
      'Machine Learning',
      'Data Visualization',
    ],
  },
  {
    role: 'Machine Learning Engineer',
    requiredSkills: [
      'Python',
      'Machine Learning',
      'SQL',
      'Data Structures and Algorithms',
    ],
  },
  {
    role: 'DevOps Engineer',
    requiredSkills: ['Linux', 'Git', 'Docker', 'AWS', 'Python', 'CI/CD'],
  },
];

const FALLBACK_RESOURCES = {
  HTML: 'Learn semantic HTML5 elements, forms, accessibility, and document structure.',
  CSS: 'Master Flexbox, Grid, responsive design, and modern utility styling with Tailwind CSS.',
  JavaScript:
    'Strengthen ES6+ fundamentals, closures, async/await, and DOM manipulation.',
  'React.js':
    'Learn components, hooks, state management, and React Router navigation.',
  React:
    'Learn components, hooks, state management, and React Router navigation.',
  'Node.js':
    'Build backend services with Node.js runtime, modules, streams, and async patterns.',
  'Express.js':
    'Design RESTful APIs, middleware pipelines, validation, and authentication.',
  MongoDB:
    'Model schemas, indexes, and aggregation pipelines with MongoDB and Mongoose.',
  Python:
    'Learn Python fundamentals, functions, OOP, and practical data/backend scripting.',
  Java: 'Practice object-oriented programming, collections, and backend fundamentals in Java.',
  SQL: 'Master queries, joins, indexing, schema design, and analytical aggregations.',
  Excel:
    'Build pivot tables, lookup formulas, data cleaning workflows, and summary charts.',
  Statistics:
    'Study probability, distributions, hypothesis testing, and A/B test evaluation.',
  'Data Visualization':
    'Communicate insights clearly with dashboards, charts, and storytelling.',
  'Machine Learning':
    'Learn data preprocessing, supervised/unsupervised models, and evaluation metrics.',
  'Data Structures and Algorithms':
    'Practice arrays, trees, graphs, recursion, and complexity analysis.',
  DBMS: 'Understand normalization, ACID transactions, indexing, and query optimization.',
  'Operating Systems':
    'Review processes, threads, scheduling, memory management, and concurrency.',
  Linux:
    'Get comfortable with shell commands, permissions, services, and process monitoring.',
  AWS: 'Learn cloud fundamentals including S3, EC2, IAM, and deployment workflows.',
  Docker:
    'Build container images, Dockerfiles, and multi-service compose environments.',
  'CI/CD':
    'Automate testing, linting, and deployments using modern CI/CD pipelines.',
  TypeScript:
    'Learn static types, interfaces, generics, and type-safe React patterns.',
  Git: 'Learn version control, branching, pull requests, and merge workflows.',
};

function buildLocalSteps(skills) {
  return skills.map((skill, index) => ({
    step: index + 1,
    skill,
    summary:
      FALLBACK_RESOURCES[skill] ||
      `Build your knowledge of ${skill} through structured lessons and practical exercises.`,
    recommendedActivity:
      'Complete a beginner-to-intermediate tutorial and build a small hands-on project.',
  }));
}

function StepConnectorArrow({ label }) {
  return (
    <div
      className="flex flex-col items-center py-1"
      aria-hidden="true"
    >
      <div className="h-5 w-0.5 bg-[#cbd7f6]" />
      <div className="flex items-center gap-1.5 rounded-full border-1 border-[#dce4ff] bg-white px-3 py-1 text-[11px] font-extrabold text-[#4367ef] shadow-sm">
        <ArrowDown size={14} strokeWidth={2.5} />
        {label && <span>{label}</span>}
      </div>
      <div className="h-5 w-0.5 bg-[#cbd7f6]" />
    </div>
  );
}

function LearningRoadmap() {
  const location = useLocation();
  const stateJobRole = location.state?.jobRole || '';
  const hasStateMissing = Array.isArray(location.state?.missingSkills);
  const stateMissingSkills = hasStateMissing
    ? location.state.missingSkills
    : null;
  const stateMatchedSkills = Array.isArray(location.state?.matchedSkills)
    ? location.state.matchedSkills
    : [];

  const isAuthenticated = Boolean(sessionStorage.getItem('token'));

  const [rolesData, setRolesData] = useState(DEFAULT_ROLES);
  const [selectedRole, setSelectedRole] = useState(
    stateJobRole || DEFAULT_ROLES[0].role
  );
  const [matchedSkills, setMatchedSkills] = useState(stateMatchedSkills);
  const [missingSkills, setMissingSkills] = useState(
    stateMissingSkills ?? DEFAULT_ROLES[0].requiredSkills
  );
  const [fromAnalysis, setFromAnalysis] = useState(Boolean(stateJobRole));
  const [apiSteps, setApiSteps] = useState(null);
  const [learningTip, setLearningTip] = useState(
    'Focus on one skill at a time. Combine theoretical learning with hands-on projects to strengthen your knowledge.'
  );
  const [completedSkills, setCompletedSkills] = useState({});

  const roleEntry = rolesData.find((r) => r.role === selectedRole);
  const activeSkills =
    fromAnalysis && missingSkills.length === 0
      ? []
      : missingSkills.length > 0
        ? missingSkills
        : roleEntry?.requiredSkills || [];

  const steps = apiSteps ?? buildLocalSteps(activeSkills);

  // Load supported roles and optional latest user analysis when opened directly
  useEffect(() => {
    let active = true;

    const loadContext = async () => {
      try {
        const rolesRes = await fetch(`${API_BASE}/api/resume/roles`);
        if (rolesRes.ok) {
          const rolesJson = await rolesRes.json();
          if (active && rolesJson?.success && Array.isArray(rolesJson.roles)) {
            setRolesData(rolesJson.roles);
          }
        }
      } catch {
        // Keep DEFAULT_ROLES fallback
      }

      if (!stateJobRole && isAuthenticated) {
        try {
          const token = sessionStorage.getItem('token');
          const historyRes = await fetch(`${API_BASE}/api/resume/history`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (historyRes.ok) {
            const historyJson = await historyRes.json();
            const latest = historyJson?.analyses?.[0];
            if (active && latest) {
              setSelectedRole(latest.jobRole);
              setMatchedSkills(latest.matchedSkills || []);
              setMissingSkills(latest.missingSkills || []);
              setFromAnalysis(true);
            }
          }
        } catch {
          // Keep default role exploration mode
        }
      }
    };

    loadContext();
    return () => {
      active = false;
    };
  }, [stateJobRole, isAuthenticated]);

  // Generate structured roadmap steps via backend (falling back to derived local steps)
  useEffect(() => {
    let active = true;

    const skillsForRequest =
      fromAnalysis && missingSkills.length === 0
        ? []
        : missingSkills.length > 0
          ? missingSkills
          : rolesData.find((r) => r.role === selectedRole)?.requiredSkills || [];

    const fetchRoadmap = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/roadmap/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jobRole: selectedRole,
            missingSkills: skillsForRequest,
            matchedSkills,
          }),
        });
        if (!response.ok) return;
        const data = await response.json();
        if (active && data?.success && data.roadmap) {
          setApiSteps(data.roadmap.steps || []);
          if (data.roadmap.learningTip) {
            setLearningTip(data.roadmap.learningTip);
          }
        }
      } catch {
        // Derived local steps already displayed
      }
    };

    fetchRoadmap();
    return () => {
      active = false;
    };
  }, [selectedRole, missingSkills, matchedSkills, fromAnalysis, rolesData]);

  const handleRoleSwitch = (roleName) => {
    const found = rolesData.find((r) => r.role === roleName);
    setSelectedRole(roleName);
    setFromAnalysis(false);
    setMatchedSkills([]);
    setMissingSkills(found?.requiredSkills || []);
    setApiSteps(null);
    setCompletedSkills({});
  };

  const toggleSkillDone = (skill) => {
    setCompletedSkills((prev) => ({
      ...prev,
      [skill]: !prev[skill],
    }));
  };

  const completedCount = steps.filter((s) => completedSkills[s.skill]).length;
  const progressPct =
    steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 100;

  return (
    <div className="roadmap-page flex min-h-screen flex-col bg-[#f8f9fc] text-[#12243b]">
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

            <Link
              to="/resume-analyzer"
              className="hidden items-center gap-1.5 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#304dc9] hover:text-white sm:inline-flex"
            >
              Analyze Resume
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[radial-gradient(circle_at_78%_20%,#e6ebff_0,transparent_40%),linear-gradient(180deg,#ffffff_0%,#f8f9fc_100%)] py-12 sm:py-14">
        <div className={`${container} text-center`}>
          <span className="inline-flex items-center gap-2 rounded-full border-1 border-[#dce4ff] bg-[#e9eeff] px-3 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#405cdb]">
            <Sparkles size={13} aria-hidden="true" />
            Personalized Learning Map
          </span>

          <h1 className="mx-auto mt-5 max-w-[700px] text-[34px] font-extrabold leading-[1.15] tracking-[-.05em] text-[#12243b] sm:text-[48px]">
            Your Step-by-Step Learning Roadmap
            <span className="text-[#4367ef]">.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-[620px] text-sm leading-7 text-[#66758a] sm:text-base">
            Follow the connected skill path from your current profile to full
            readiness for your target career role.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 pb-16">
        <div className={`${container} space-y-8`}>
          {/* Target Role & Progress Summary Card */}
          <div className="rounded-3xl border-1 border-[#e1e7ef] bg-white p-6 shadow-[0_20px_50px_rgba(30,51,105,.07)] sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#e9eeff] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4367ef]">
                    Target Career Role
                  </span>
                  <span className="rounded-full bg-[#e9f8f0] px-3 py-1 text-[11px] font-extrabold text-[#168a5f]">
                    {fromAnalysis
                      ? 'Synced from Resume Analysis'
                      : 'Role Track Preview'}
                  </span>
                </div>

                <h2 className="mt-3 mb-2 text-2xl font-extrabold text-[#12243b] sm:text-3xl">
                  {selectedRole}
                </h2>

                <p className="mb-0 text-sm text-[#66758a]">
                  {steps.length === 0
                    ? 'Your resume currently meets all identified requirements for this role.'
                    : `${steps.length} milestone${steps.length === 1 ? '' : 's'
                    } mapped · ${completedCount} completed (${progressPct}%)`}
                </p>

                {/* Progress Bar */}
                <div className="mt-4 h-2.5 w-full max-w-md overflow-hidden rounded-full bg-[#e9eeff]">
                  <div
                    className="h-full rounded-full bg-[#4367ef] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border-1 border-[#edf0f5] bg-[#f8f9fc] p-4">
                <label
                  htmlFor="roadmap-role-select"
                  className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#45556c]"
                >
                  Explore or Switch Target Role
                </label>
                <select
                  id="roadmap-role-select"
                  value={selectedRole}
                  onChange={(e) => handleRoleSwitch(e.target.value)}
                  className="w-full rounded-xl border-1 border-[#cfd8e7] bg-white px-4 py-2.5 text-sm font-bold text-[#12243b] transition focus:border-[#4367ef] focus:outline-none focus:ring-3 focus:ring-[#4367ef]/15"
                >
                  {rolesData.map((item) => (
                    <option key={item.role} value={item.role}>
                      {item.role}
                    </option>
                  ))}
                </select>

                {matchedSkills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {matchedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 rounded-md bg-[#e9f8f0] px-2 py-1 text-[11px] font-bold text-[#16845d]"
                      >
                        <CheckCircle2 size={12} aria-hidden="true" />
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Horizontal Connected Route Map Strip */}
          {steps.length > 0 && (
            <div className="rounded-3xl border-1 border-[#e1e7ef] bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-[.12em] text-[#4367ef]">
                  Roadmap Overview Map
                </span>
                <span className="text-xs font-semibold text-[#66758a]">
                  Click any step below to mark complete
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Start Node */}
                <span className="inline-flex items-center gap-1.5 rounded-xl border-1 border-[#dce4ff] bg-[#eef2ff] px-3 py-2 text-xs font-extrabold text-[#405cdb]">
                  <MapPin size={14} aria-hidden="true" />
                  Start
                </span>

                {steps.map((item) => {
                  const done = Boolean(completedSkills[item.skill]);
                  return (
                    <div
                      key={item.skill}
                      className="flex items-center gap-2"
                    >
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="shrink-0 text-[#4367ef]"
                      />
                      <a
                        href={`#roadmap-step-${item.step}`}
                        className={`inline-flex items-center gap-1.5 rounded-xl border-1 px-3 py-2 text-xs font-bold transition ${done
                          ? 'border-[#bce3d1] bg-[#e9f8f0] text-[#16845d]'
                          : 'border-[#e1e7ef] bg-[#f8f9fc] text-[#12243b] hover:border-[#4367ef] hover:text-[#4367ef]'
                          }`}
                      >
                        <span
                          className={`grid h-5 w-5 place-items-center rounded-md text-[10px] font-extrabold ${done
                            ? 'bg-[#168a5f] text-white'
                            : 'bg-[#4367ef] text-white'
                            }`}
                        >
                          {done ? (
                            <Check size={12} aria-hidden="true" />
                          ) : (
                            item.step
                          )}
                        </span>
                        <span>{item.skill}</span>
                      </a>
                    </div>
                  );
                })}

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-[#168a5f]"
                />

                {/* Goal Node */}
                <span className="inline-flex items-center gap-1.5 rounded-xl border-1 border-[#162b57] bg-[#162b57] px-3 py-2 text-xs font-extrabold text-white">
                  <Trophy size={14} aria-hidden="true" />
                  {selectedRole}
                </span>
              </div>
            </div>
          )}

          {/* Real Step-by-Step Visual Map with Arrows */}
          {steps.length === 0 ? (
            <div className="rounded-3xl border-1 border-[#bce3d1] bg-[#edf9f3] p-8 text-center">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#168a5f] shadow-sm">
                <Trophy size={26} aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#12243b]">
                You&apos;re Ready for {selectedRole}!
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[#16794f]">
                No missing skills were identified for this role. Put your skills
                to the test with MCQ practice or explore matching job openings.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  to="/mcq-preparation"
                  className="inline-flex items-center gap-2 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#304dc9] hover:text-white"
                >
                  <BookOpenCheck size={17} aria-hidden="true" />
                  Practice MCQs
                </Link>
                <Link
                  to="/job-recommendations"
                  className="inline-flex items-center gap-2 rounded-xl border-1 border-[#cfd8e7] bg-white px-5 py-3 text-sm font-bold text-[#12243b] transition hover:border-[#4367ef] hover:text-[#4367ef]"
                >
                  <BriefcaseBusiness size={17} aria-hidden="true" />
                  Browse Jobs
                </Link>
              </div>
            </div>
          ) : (
            <section aria-labelledby="visual-map-title">
              <div className="mb-5 text-center">
                <p className="mb-1 text-xs font-extrabold uppercase tracking-[.13em] text-[#4367ef]">
                  Interactive Skill Path
                </p>
                <h2
                  id="visual-map-title"
                  className="m-0 text-2xl font-extrabold tracking-[-.04em] text-[#12243b] sm:text-3xl"
                >
                  Step-by-Step Route Map
                </h2>
              </div>

              <div className="mx-auto flex max-w-[880px] flex-col items-center">
                {/* START NODE */}
                <div className="w-full max-w-[540px] rounded-2xl border-1 border-[#dce4ff] bg-white p-5 text-center shadow-sm">
                  <div className="mx-auto mb-2 grid h-11 w-11 place-items-center rounded-xl bg-[#e9eeff] text-[#4367ef]">
                    <Flag size={20} aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#4367ef]">
                    Starting Point
                  </span>
                  <h3 className="mt-1 mb-1 text-base font-extrabold text-[#12243b]">
                    Current Profile → {selectedRole}
                  </h3>
                  <p className="mb-0 text-xs text-[#66758a]">
                    {matchedSkills.length > 0
                      ? `${matchedSkills.length} foundation skill${matchedSkills.length === 1 ? '' : 's'
                      } already verified`
                      : `Complete all ${steps.length} milestones along the path below`}
                  </p>
                </div>

                {/* Arrow from Start to Step 1 */}
                <StepConnectorArrow label="Begin Step 1" />

                {/* MILESTONE NODES WITH ARROWS TO NEXT STEP */}
                {steps.map((item, index) => {
                  const isDone = Boolean(completedSkills[item.skill]);
                  const isLast = index === steps.length - 1;
                  const nextSkill = !isLast ? steps[index + 1].skill : null;
                  const alignRight = index % 2 === 1;

                  return (
                    <div
                      key={item.skill}
                      id={`roadmap-step-${item.step}`}
                      className="flex w-full flex-col items-center scroll-mt-24"
                    >
                      <div
                        className={`relative grid w-full items-center gap-4 md:grid-cols-[1fr_auto_1fr]`}
                      >
                        {/* Left column on desktop (even steps) */}
                        <div
                          className={
                            alignRight ? 'hidden md:block' : 'order-2 md:order-1'
                          }
                        >
                          {!alignRight && (
                            <MilestoneCard
                              item={item}
                              isDone={isDone}
                              onToggle={() => toggleSkillDone(item.skill)}
                            />
                          )}
                        </div>

                        {/* Center Node Pin */}
                        <div className="order-1 flex flex-col items-center md:order-2">
                          <div
                            className={`grid h-14 w-14 place-items-center rounded-2xl border-4 border-white text-base font-extrabold shadow-[0_12px_30px_rgba(30,51,105,.15)] transition ${isDone
                              ? 'bg-[#168a5f] text-white'
                              : 'bg-[#4367ef] text-white'
                              }`}
                          >
                            {isDone ? (
                              <Check size={22} aria-hidden="true" />
                            ) : (
                              String(item.step).padStart(2, '0')
                            )}
                          </div>
                        </div>

                        {/* Right column on desktop (odd steps, and mobile fallback for even? No: mobile uses single col) */}
                        <div
                          className={
                            alignRight ? 'order-2 md:order-3' : 'hidden md:block'
                          }
                        >
                          {alignRight && (
                            <MilestoneCard
                              item={item}
                              isDone={isDone}
                              onToggle={() => toggleSkillDone(item.skill)}
                            />
                          )}
                        </div>
                      </div>

                      {/* Arrow pointing directly to next step or goal */}
                      <StepConnectorArrow
                        label={
                          nextSkill
                            ? `Next: ${nextSkill}`
                            : `Finish: ${selectedRole}`
                        }
                      />
                    </div>
                  );
                })}

                {/* DESTINATION / GOAL NODE */}
                <div className="w-full max-w-[600px] rounded-3xl bg-[#162b57] p-7 text-center text-white shadow-[0_24px_60px_rgba(22,43,87,.2)]">
                  <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-[#cdd9ff]">
                    <Trophy size={24} aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#9db4ff]">
                    Destination Reached
                  </span>
                  <h3 className="mt-1 mb-2 text-xl font-extrabold text-white sm:text-2xl">
                    {selectedRole} Job Ready
                  </h3>
                  <p className="mx-auto max-w-md text-xs leading-6 text-[#bfcae4] sm:text-sm">
                    Validate your knowledge with role-specific MCQs or explore
                    open roles matched to your updated skill profile.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <Link
                      to="/mcq-preparation"
                      className="inline-flex items-center gap-2 rounded-xl border-1 border-white bg-white px-4 py-2.5 text-xs font-bold text-[#233d92] transition hover:bg-[#edf1ff] hover:text-[#233d92]"
                    >
                      <BookOpenCheck size={15} aria-hidden="true" />
                      Practice MCQs
                    </Link>
                    <Link
                      to="/job-recommendations"
                      className="inline-flex items-center gap-2 rounded-xl border-1 border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20 hover:text-white"
                    >
                      <BriefcaseBusiness size={15} aria-hidden="true" />
                      View Matching Jobs
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Learning Tip Card */}
          <div className="rounded-3xl border-1 border-[#dce4ff] bg-[#eef2ff] p-6 sm:p-7">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-[#4367ef] shadow-sm">
                <Lightbulb size={21} aria-hidden="true" />
              </span>
              <div>
                <h3 className="mb-1 text-base font-extrabold text-[#12243b]">
                  Learning Strategy Tip
                </h3>
                <p className="mb-0 text-sm leading-6 text-[#45556c]">
                  {learningTip}
                </p>
              </div>
            </div>
          </div>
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

function MilestoneCard({ item, isDone, onToggle }) {
  return (
    <article
      className={`rounded-2xl border-1 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${isDone
        ? 'border-[#bce3d1] bg-[#f4fbf7]'
        : 'border-[#e1e7ef] bg-white'
        }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${isDone
            ? 'bg-[#e9f8f0] text-[#168a5f]'
            : 'bg-[#e9eeff] text-[#4367ef]'
            }`}
        >
          <Compass size={12} aria-hidden="true" />
          Step {item.step}
        </span>

        <button
          type="button"
          onClick={onToggle}
          className={`inline-flex items-center gap-1.5 rounded-lg border-1 px-2.5 py-1 text-[11px] font-bold transition ${isDone
            ? 'border-[#bce3d1] bg-white text-[#168a5f]'
            : 'border-[#cfd8e7] bg-[#f8f9fc] text-[#5c697c] hover:border-[#4367ef] hover:text-[#4367ef]'
            }`}
        >
          <CheckCircle2 size={13} aria-hidden="true" />
          {isDone ? 'Completed' : 'Mark Done'}
        </button>
      </div>

      <h3 className="mb-2 text-lg font-extrabold text-[#12243b]">
        {item.skill}
      </h3>

      <p className="mb-3 text-xs leading-6 text-[#66758a] sm:text-[13px]">
        {item.summary}
      </p>

      <div className="rounded-xl border-1 border-[#edf0f5] bg-[#f8f9fc] px-3.5 py-2.5 text-xs text-[#45556c]">
        <strong className="text-[#12243b]">Recommended activity:</strong>{' '}
        {item.recommendedActivity}
      </div>
    </article>
  );
}

export default LearningRoadmap;
