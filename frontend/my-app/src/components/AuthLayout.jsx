import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  ScanSearch,
  Sparkles,
} from 'lucide-react';

const container =
  'mx-auto w-[calc(100%-36px)] max-w-[1180px] sm:w-[calc(100%-48px)]';

/**
 * Shared Tailwind CSS layout shell for authentication pages (Login & Register).
 */
function AuthLayout({
  badge,
  title,
  subtitle,
  sideKicker,
  sideTitle,
  sideDescription,
  sideHighlights,
  switchPrompt,
  switchLabel,
  switchTo,
  headerActionLabel,
  headerActionTo,
  children,
}) {
  return (
    <div className="auth-page flex min-h-screen flex-col bg-[radial-gradient(circle_at_80%_15%,#e6ebff_0,transparent_38%),linear-gradient(180deg,#ffffff_0%,#f8f9fc_100%)] text-[#12243b]">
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
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5c697c] transition hover:text-[#4367ef]"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span className="hidden sm:inline">Back to Home</span>
              <span className="sm:hidden">Home</span>
            </Link>

            <Link
              to={headerActionTo}
              className="inline-flex items-center gap-1.5 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-4 py-2 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#304dc9] hover:text-white sm:text-sm"
            >
              {headerActionLabel}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Split Content */}
      <main className="flex flex-1 items-center py-10 sm:py-14 lg:py-16">
        <div
          className={`${container} grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14`}
        >
          {/* Left Context Panel */}
          <div className="hidden lg:block">
            <span className="inline-flex items-center gap-2 rounded-full border-1 border-[#dce4ff] bg-[#e9eeff] px-3 py-2 text-xs font-extrabold uppercase tracking-widest text-[#405cdb]">
              <Sparkles size={13} aria-hidden="true" />
              {sideKicker}
            </span>

            <h2 className="mt-5 text-[38px] font-extrabold leading-[1.15] tracking-[-.05em] text-[#12243b]">
              {sideTitle}
              <span className="text-[#4367ef]">.</span>
            </h2>

            <p className="mt-4 max-w-[470px] text-base leading-7 text-[#66758a]">
              {sideDescription}
            </p>

            <ul className="mt-7 grid gap-3.5 pl-0">
              {sideHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-bold text-[#12243b]"
                >
                  <span className="mt-0.5 text-[#20a47d]">
                    <CircleCheck size={18} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border-1 border-[#e1e7ef] bg-white p-5 shadow-[0_18px_45px_rgba(30,47,90,.07)]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4367ef]">
                    CareerLens Workspace
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#12243b]">
                    Resume Insights · Job Matching · MCQ Prep
                  </div>
                </div>
                <span className="rounded-full bg-[#e9f8f0] px-3 py-1 text-[11px] font-extrabold text-[#168a5f]">
                  JWT Secured
                </span>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="mx-auto w-full max-w-[490px] rounded-3xl border-1 border-[#e1e7ef] bg-white p-6 shadow-[0_25px_65px_rgba(30,51,105,.1)] sm:p-8">
            <div className="mb-6">
              <span className="inline-block rounded-full bg-[#e9eeff] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[.12em] text-[#4367ef]">
                {badge}
              </span>
              <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-[-.04em] text-[#12243b] sm:text-[32px]">
                {title}
              </h1>
              <p className="mt-2 text-sm leading-6 text-[#66758a]">
                {subtitle}
              </p>
            </div>

            {children}

            <div className="mt-6 border-t border-[#edf0f5] pt-5 text-center text-sm text-[#66758a]">
              {switchPrompt}{' '}
              <Link
                to={switchTo}
                className="font-bold text-[#4367ef] hover:underline"
              >
                {switchLabel}
              </Link>
            </div>

            <div className="mt-3 text-center text-xs text-[#8390a2]">
              Want to try CareerLens first?{' '}
              <Link
                to="/resume-analyzer"
                className="font-bold text-[#4367ef] hover:underline"
              >
                Continue as Guest
              </Link>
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
          <div className="flex gap-5 text-xs font-bold text-[#647187]">
            <Link to="/" className="text-[#647187] hover:text-[#4367ef]">
              Home
            </Link>
            <Link
              to="/resume-analyzer"
              className="text-[#647187] hover:text-[#4367ef]"
            >
              Resume Analyzer
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AuthLayout;
