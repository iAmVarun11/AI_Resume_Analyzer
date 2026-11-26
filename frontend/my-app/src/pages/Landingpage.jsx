import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Check,
  CircleCheck,
  FileText,
  FileUp,
  Menu,
  Play,
  ScanSearch,
  ScanText,
  Settings2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

const container =
  'mx-auto w-[calc(100%-36px)] max-w-[1180px] sm:w-[calc(100%-48px)]';
const primary =
  'inline-flex items-center justify-center gap-2 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#304dc9] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4367ef]';
const secondary =
  'inline-flex items-center gap-2 rounded-xl border-1 border-[#cfd8e7] bg-white px-5 py-3.5 text-sm font-bold text-[#12243b] transition hover:border-[#4367ef] hover:text-[#4367ef]';

const features = [
  {
    Icon: ShieldCheck,
    title: 'User authentication',
    description:
      'Candidate access with registration and login supported by JWT-based authentication.',
    to: '/login',
    action: 'Sign in',
  },
  {
    Icon: FileUp,
    title: 'PDF upload & storage',
    description:
      'Upload resume PDFs with cloud file storage and associated resume metadata.',
    to: '/resume-analyzer',
    action: 'Upload resume',
  },
  {
    Icon: FileText,
    title: 'Resume text extraction',
    description:
      'Convert resume PDFs into readable text for deeper, structured analysis.',
    to: '/resume-analyzer',
    action: 'Extract text',
  },
  {
    Icon: ScanText,
    title: 'Skill & entity extraction',
    description:
      'Identify skills, experience, and tools mentioned throughout a resume.',
    to: '/resume-analyzer',
    action: 'Analyze skills',
  },
  {
    Icon: ScanSearch,
    title: 'Semantic job matching',
    description:
      'Compare a candidate profile with a selected job description by meaning, not just keywords.',
    to: '/resume-analyzer',
    action: 'Compare roles',
  },
  {
    Icon: ChartNoAxesCombined,
    title: 'Skill-gap analysis',
    description:
      'See a match percentage alongside present and missing skills for a target role.',
    to: '/learning-roadmap',
    action: 'View roadmap',
  },
  {
    Icon: BriefcaseBusiness,
    title: 'Job recommendations',
    description:
      "Surface relevant openings based on the candidate's analyzed skills profile.",
    to: '/job-recommendations',
    action: 'Browse jobs',
  },
  {
    Icon: Settings2,
    title: 'MCQ & workspace tools',
    description:
      'Practice role-specific MCQs, review quiz history, and manage your career workspace.',
    to: '/mcq-preparation',
    action: 'Practice MCQs',
  },
];

const candidateSteps = [
  [
    '01 / ACCESS',
    'Create your profile',
    'Register or sign in to access the candidate experience.',
  ],
  [
    '02 / ANALYZE',
    'Upload your resume',
    'Add a PDF so its text, skills, experience, and tools can be identified.',
  ],
  [
    '03 / COMPARE',
    'Choose a target job',
    'Compare your profile semantically against a job description.',
  ],
  [
    '04 / DISCOVER',
    'Review your next steps',
    'Explore your match score, skill gaps, and recommended jobs.',
  ],
];

const adminSteps = [
  [
    '01 / PREPARE',
    'Create job postings',
    'Add the roles candidates can explore and compare against.',
  ],
  [
    '02 / ORGANIZE',
    'Manage job details',
    'Maintain descriptions and metadata for accurate matching.',
  ],
  [
    '03 / SUPPORT',
    'Keep listings current',
    'Manage the job collection that powers recommendations.',
  ],
  [
    '04 / REVIEW',
    'View statistics',
    'See user and job statistics within the admin workflow.',
  ],
];

function Heading({ kicker, title, description, id }) {
  return (
    <div className="mx-auto mb-12 max-w-[680px] text-center">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[.13em] text-[#4367ef]">
        {kicker}
      </p>
      <h2
        id={id}
        className="mb-4 text-[30px] font-extrabold leading-tight tracking-[-.05em] text-[#12243b] sm:text-[42px]"
      >
        {title}
      </h2>
      <p className="text-[#66758a]">{description}</p>
    </div>
  );
}

function Header({ isAuthenticated }) {
  const [open, setOpen] = useState(false);
  const links = [
    ['Capabilities', '#capabilities'],
    ['Insights', '#insights'],
    ['How it works', '#how-it-works'],
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#e1e7ef] bg-white/95 backdrop-blur-xl">
      <div
        className={`${container} flex h-[76px] items-center justify-between gap-6 max-sm:h-[66px]`}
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
          aria-label="Main navigation"
          className="hidden items-center gap-6 text-sm font-bold text-[#5c697c] lg:flex"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-[#5c697c] hover:text-[#4367ef]">
              {label}
            </a>
          ))}
          <Link to="/resume-analyzer" className="text-[#5c697c] hover:text-[#4367ef]">
            Resume Analyzer
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to={isAuthenticated ? '/dashboard' : '/login'}
            className="text-sm font-bold text-[#5c697c] hover:text-[#4367ef]"
          >
            {isAuthenticated ? 'Dashboard' : 'Login'}
          </Link>
          <Link
            to={isAuthenticated ? '/resume-analyzer' : '/register'}
            className="inline-flex items-center justify-center gap-2 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#304dc9] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4367ef]"
          >
            {isAuthenticated ? 'Analyze resume' : 'Explore platform'}{' '}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <button
          id="menu-toggle"
          className="rounded-lg p-2 text-[#12243b] lg:hidden"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        className={`border-t border-[#e1e7ef] bg-white px-6 pb-5 pt-4 lg:hidden ${
          open ? 'flex flex-col gap-4' : 'hidden'
        }`}
      >
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="text-sm font-bold text-[#12243b]"
          >
            {label}
          </a>
        ))}
        <Link
          to="/resume-analyzer"
          onClick={() => setOpen(false)}
          className="text-sm font-bold text-[#12243b]"
        >
          Resume Analyzer
        </Link>
        <Link
          to={isAuthenticated ? '/dashboard' : '/login'}
          onClick={() => setOpen(false)}
          className="text-sm font-bold text-[#4367ef]"
        >
          {isAuthenticated ? 'Dashboard' : 'Login / Register'}
        </Link>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      className="overflow-hidden bg-[radial-gradient(circle_at_78%_23%,#e6ebff_0,transparent_37%),linear-gradient(180deg,#fff_0%,#f8f9fc_100%)] py-14 sm:py-20 lg:py-24"
      aria-labelledby="hero-title"
    >
      <div
        className={`${container} grid items-center gap-10 lg:grid-cols-[1fr_1.04fr] lg:gap-16`}
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border-1 border-[#dce4ff] bg-[#e9eeff] px-3 py-2 text-xs font-extrabold uppercase tracking-widest text-[#405cdb]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#5876ef]"></span>
            A smarter path to your next role
          </span>
          <h1
            id="hero-title"
            className="my-6 text-[39px] font-extrabold leading-[1.13] tracking-[-.065em] text-[#12243b] sm:text-5xl lg:text-[64px]"
          >
            AI-Powered Resume Analyzer and Job Recommendation Platform
            <span className="text-[#4367ef]">.</span>
          </h1>
          <p className="mb-8 max-w-[540px] text-base leading-8 text-[#66758a] sm:text-lg">
            Turn a resume into actionable career insight. Understand your
            strengths, discover missing skills, and find jobs that fit your
            experience.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link className={primary} to="/resume-analyzer">
              Analyze your resume <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a className={secondary} href="#how-it-works">
              See how it works <Play size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-7 flex items-center gap-2 text-[13px] text-[#8390a2]">
            <Sparkles size={15} aria-hidden="true" /> From uploaded PDF to
            relevant opportunities
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] pb-8 pt-6 lg:max-w-none">
          <img
            id="hero-resume-image"
            className="block h-[300px] w-full rounded-[25px] object-cover shadow-[0_28px_55px_rgba(27,48,92,.14)] sm:h-[400px] lg:h-[465px]"
            src="https://images.pexels.com/photos/590044/pexels-photo-590044.jpeg"
            alt="Top view of a desk with resume, coffee cup, and laptop on a wooden surface, ideal for business concepts."
            loading="lazy"
          />
          <div className="absolute left-0 top-12 flex items-center gap-3 rounded-2xl border-1 border-[#edf0f6] bg-white px-4 py-3 text-xs font-bold shadow-[0_18px_45px_rgba(30,47,90,.17)]">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e5f7ed] text-[#178858]">
              <Check size={18} aria-hidden="true" />
            </span>
            <span>
              Skills identified
              <br />
              <span className="font-medium text-[#7b8797]">
                Ready for matching
              </span>
            </span>
          </div>
          <div className="absolute -bottom-0 right-0 w-[180px] rounded-2xl border-1 border-[#edf0f6] bg-white p-4 shadow-[0_18px_45px_rgba(30,47,90,.17)] sm:w-56">
            <div className="text-xs font-bold text-[#66758a]">
              Illustrative job match
            </div>
            <div className="heading-font my-2 text-[29px] font-extrabold tracking-[-.05em] text-[#12243b]">
              86%{' '}
              <span className="text-sm font-bold tracking-normal text-[#249675]">
                Strong fit
              </span>
            </div>
            <div className="h-[7px] overflow-hidden rounded-full bg-[#e9eeff]">
              <div className="h-full w-[86%] rounded-full bg-[#4367ef]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const colors = [
    'bg-[#eaf0ff] text-[#4367ef]',
    'bg-[#e6f7f1] text-[#198b6b]',
    'bg-[#fff1e8] text-[#d58544]',
    'bg-[#f1ecff] text-[#855bd3]',
  ];

  return (
    <section
      id="capabilities"
      className="py-20 lg:py-24"
      aria-labelledby="capabilities-title"
    >
      <div className={container}>
        <Heading
          id="capabilities-title"
          kicker="Platform capabilities"
          title="Everything behind a better match."
          description="One connected experience for analyzing resumes, understanding opportunities, and managing job listings."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ Icon: FeatureIcon, title, description, to, action }, i) => (
            <Link
              key={title}
              to={to}
              className="group flex min-h-[224px] flex-col justify-between rounded-[19px] border-1 border-[#e1e7ef] bg-white p-6 text-[#12243b] transition hover:-translate-y-1 hover:border-[#cbd7f6] hover:shadow-xl"
            >
              <div>
                <div
                  className={`mb-5 grid h-11 w-11 place-items-center rounded-[13px] ${
                    colors[i % 4]
                  }`}
                >
                  <FeatureIcon size={21} aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-base font-extrabold tracking-tight text-[#12243b]">
                  {title}
                </h3>
                <p className="text-[13px] leading-6 text-[#66758a]">
                  {description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#4367ef] group-hover:underline">
                {action} <ArrowRight size={13} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Insights({ platformStats }) {
  return (
    <section
      id="insights"
      className="bg-[#f0f3fb] py-20 lg:py-24"
      aria-labelledby="insights-title"
    >
      <div
        className={`${container} grid items-center gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-20`}
      >
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[.13em] text-[#4367ef]">
            Clarity, not guesswork
          </p>
          <h2
            id="insights-title"
            className="mb-5 text-[30px] font-extrabold leading-tight tracking-[-.05em] text-[#12243b] sm:text-[42px]"
          >
            Know where you stand. See where you can go.
          </h2>
          <p className="leading-8 text-[#66758a]">
            Semantic matching connects resume insights to the requirements of a
            target job. The result is a clear view of fit and a practical
            starting point for growth.
          </p>
          <ul className="mt-7 grid gap-4 pl-0">
            {[
              'Understand your match percentage',
              'Spot skills you already bring—and skills to build',
              'Discover roles aligned with your profile',
            ].map((text) => (
              <li
                key={text}
                className="flex items-start gap-3 text-sm font-bold text-[#12243b]"
              >
                <span className="text-[#20a47d]">
                  <CircleCheck size={19} aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          {platformStats && (
            <div className="mt-7 flex flex-wrap gap-3 text-xs font-bold text-[#405cdb]">
              <span className="rounded-lg border-1 border-[#dce4ff] bg-white px-3 py-2">
                {platformStats.supportedRolesCount} Target Roles
              </span>
              <span className="rounded-lg border-1 border-[#dce4ff] bg-white px-3 py-2">
                {platformStats.activeJobs} Active Job Listings
              </span>
            </div>
          )}
        </div>

        <div>
          <div
            className="rounded-3xl border-1 border-[#e5eaf4] bg-white p-4 shadow-[0_25px_65px_rgba(30,51,105,.1)] sm:p-6"
            aria-label="Illustrative analysis preview"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#e1e7ef] px-1 pb-5">
              <strong className="heading-font text-[15px] text-[#12243b]">
                Resume insights
              </strong>
              <span className="rounded-full bg-[#e9f8f0] px-3 py-1 text-[11px] font-extrabold text-[#168a5f]">
                Analysis overview
              </span>
            </div>

            <div className="grid gap-6 py-7 sm:grid-cols-[155px_1fr]">
              <div className="mx-auto grid h-[142px] w-[142px] place-items-center rounded-full bg-[conic-gradient(#4367ef_0_86%,#e8edfa_86%_100%)]">
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                  <strong className="heading-font text-4xl font-extrabold tracking-tighter text-[#12243b]">
                    86%
                  </strong>
                  <span className="text-[11px] text-[#66758a]">
                    Match score
                  </span>
                </div>
              </div>
              <div>
                <h3 className="mb-2 text-[15px] font-extrabold text-[#12243b]">
                  Target role: Product Analyst
                </h3>
                <p className="mb-3 text-xs leading-5 text-[#66758a]">
                  A quick view of skills found in the resume and opportunities
                  to develop.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Data analysis',
                    'SQL',
                    'Collaboration',
                    'A/B testing gap',
                  ].map((chip, i) => (
                    <span
                      key={chip}
                      className={`rounded-md px-2.5 py-1.5 text-[11px] font-bold ${
                        i === 3
                          ? 'bg-[#fff0e8] text-[#b66a31]'
                          : 'bg-[#e9f8f0] text-[#16845d]'
                      }`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[13px] bg-[#f6f8ff] p-4">
              <strong className="text-xs text-[#12243b]">
                Recommended roles
              </strong>
              {[
                ['Product Analyst', '86% match'],
                ['Business Intelligence Analyst', '81% match'],
              ].map(([name, score]) => (
                <div
                  key={name}
                  className="flex justify-between gap-3 pt-3 text-xs font-bold text-[#12243b]"
                >
                  <span>{name}</span>
                  <span className="whitespace-nowrap text-[#4367ef]">
                    {score}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-right text-[11px] text-[#8994a5]">
            Illustrative preview; percentages and roles are examples.
          </p>
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  const [active, setActive] = useState(0);
  const change = (i, focus = false) => {
    setActive(i);
    if (focus) {
      requestAnimationFrame(() =>
        document.getElementById(i ? 'admin-tab' : 'candidate-tab')?.focus()
      );
    }
  };

  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-24"
      aria-labelledby="workflow-title"
    >
      <div className={container}>
        <Heading
          id="workflow-title"
          kicker="How it works"
          title="A clear path from resume to opportunity."
          description="Explore the connected journey for candidates and the workflow for administrators."
        />
        <div
          className="mx-auto mb-8 flex w-max max-w-full gap-1 rounded-xl bg-[#e9edf6] p-1"
          role="tablist"
          aria-label="Workflow type"
        >
          {['For candidates', 'For admins'].map((label, i) => (
            <button
              key={label}
              id={i ? 'admin-tab' : 'candidate-tab'}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-controls={i ? 'admin-panel' : 'candidate-panel'}
              tabIndex={active === i ? 0 : -1}
              onClick={() => change(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                  e.preventDefault();
                  change(1 - active, true);
                }
              }}
              className={`rounded-lg px-4 py-3 text-[13px] font-extrabold sm:px-5 ${
                active === i
                  ? 'bg-white text-[#4367ef] shadow-sm'
                  : 'text-[#647187]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {[candidateSteps, adminSteps].map((steps, i) => (
          <div
            key={i}
            id={i ? 'admin-panel' : 'candidate-panel'}
            role="tabpanel"
            aria-labelledby={i ? 'admin-tab' : 'candidate-tab'}
            hidden={active !== i}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map(([number, title, description]) => (
              <article
                key={number}
                className="min-h-[190px] rounded-[18px] border-1 border-[#e1e7ef] bg-white p-6"
              >
                <span className="heading-font mb-5 inline-block text-[13px] font-extrabold text-[#4367ef]">
                  {number}
                </span>
                <h3 className="mb-2 text-base font-extrabold text-[#12243b]">
                  {title}
                </h3>
                <p className="text-[13px] leading-6 text-[#66758a]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Closing({ isAuthenticated }) {
  return (
    <section className="pb-20 pt-8" aria-labelledby="closing-title">
      <div className={container}>
        <div className="relative flex flex-col items-start justify-between gap-7 overflow-hidden rounded-[25px] bg-[#162b57] px-7 py-10 text-white sm:px-12 lg:flex-row lg:items-center lg:px-16 lg:py-14">
          <div className="relative z-10">
            <h2
              id="closing-title"
              className="mb-3 max-w-[550px] text-[28px] font-extrabold leading-tight tracking-[-.05em] text-white sm:text-[38px]"
            >
              Make every application more informed.
            </h2>
            <p className="max-w-[520px] text-[#bfcae4]">
              Explore how intelligent resume analysis can connect skills with
              the right opportunities.
            </p>
          </div>
          <Link
            to={isAuthenticated ? '/dashboard' : '/register'}
            className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border-1 border-white bg-white px-6 py-3.5 text-sm font-bold text-[#233d92] transition hover:-translate-y-0.5 hover:bg-[#edf1ff] hover:text-[#233d92] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isAuthenticated ? 'Go to dashboard' : 'Get started today'}{' '}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-36 h-[390px] w-[390px] rounded-full border-1 border-white/10 shadow-[0_0_0_55px_rgba(255,255,255,.025),0_0_0_110px_rgba(255,255,255,.025)]"
          ></div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#e1e7ef] bg-white py-7">
      <div
        className={`${container} flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center`}
      >
        <p className="m-0 text-xs text-[#66758a]">
          © 2026 CareerLens. AI-Powered Resume Analyzer and Job Recommendation
          Platform.
        </p>
        <nav
          className="flex flex-wrap gap-5 text-xs font-bold text-[#647187]"
          aria-label="Footer navigation"
        >
          <a className="text-[#647187] hover:text-[#4367ef]" href="#capabilities">
            Capabilities
          </a>
          <a className="text-[#647187] hover:text-[#4367ef]" href="#insights">
            Insights
          </a>
          <Link
            className="text-[#647187] hover:text-[#4367ef]"
            to="/resume-analyzer"
          >
            Resume Analyzer
          </Link>
          <Link
            className="text-[#647187] hover:text-[#4367ef]"
            to="/job-recommendations"
          >
            Jobs
          </Link>
          <Link
            className="text-[#647187] hover:text-[#4367ef]"
            to="/learning-roadmap"
          >
            Roadmap
          </Link>
          <Link
            className="text-[#647187] hover:text-[#4367ef]"
            to="/mcq-preparation"
          >
            MCQ Prep
          </Link>
          <a className="text-[#647187] hover:text-[#4367ef]" href="#top">
            Back to top ↑
          </a>
        </nav>
      </div>
    </footer>
  );
}

function Landingpage() {
  const [platformStats, setPlatformStats] = useState(null);
  const isAuthenticated = Boolean(sessionStorage.getItem('token'));

  useEffect(() => {
    let active = true;

    const loadOverview = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/platform/overview'
        );
        if (!response.ok) return;
        const data = await response.json();
        if (active && data?.success && data.platform) {
          setPlatformStats(data.platform);
        }
      } catch {
        // Keep landing page functional even when backend is offline
      }
    };

    loadOverview();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="landing-page min-h-screen bg-[#f8f9fc] text-[#12243b]">
      <Header isAuthenticated={isAuthenticated} />
      <main id="top">
        <Hero />
        <Capabilities />
        <Insights platformStats={platformStats} />
        <Workflow />
        <Closing isAuthenticated={isAuthenticated} />
      </main>
      <Footer />
    </div>
  );
}

export default Landingpage;
