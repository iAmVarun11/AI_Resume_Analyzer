import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import AuthLayout from '../components/AuthLayout';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
    setMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    if (formData.password.length < 8) {
      setMessage('Password must contain at least 8 characters.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed.');
      }

      // Store token for this browser session
      sessionStorage.setItem('token', data.token);
      sessionStorage.setItem('user', JSON.stringify(data.user));

      navigate('/dashboard');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      badge="Create Account"
      title="Join CareerLens"
      subtitle="Create your free account to unlock resume analysis, job recommendations, and skill tracking."
      sideKicker="Start Your Journey"
      sideTitle="Turn your resume into a clear career plan"
      sideDescription="Set up your candidate profile in seconds and get tailored insights for your next engineering or analytics role."
      sideHighlights={[
        'Upload PDF resumes and inspect extracted skills instantly',
        'Identify missing skills with step-by-step learning roadmaps',
        'Save MCQ quiz scores and track improvement over time',
      ]}
      switchPrompt="Already have an account?"
      switchLabel="Sign In"
      switchTo="/login"
      headerActionLabel="Sign In"
      headerActionTo="/login"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#45556c]"
          >
            Full Name
          </label>
          <div className="relative">
            <User
              size={17}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8390a2]"
            />
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              disabled={loading}
              required
              className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] py-3 pl-10 pr-4 text-sm text-[#12243b] placeholder-[#8b98aa] transition focus:border-[#4367ef] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#4367ef]/15"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#45556c]"
          >
            Email Address
          </label>
          <div className="relative">
            <Mail
              size={17}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8390a2]"
            />
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              required
              className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] py-3 pl-10 pr-4 text-sm text-[#12243b] placeholder-[#8b98aa] transition focus:border-[#4367ef] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#4367ef]/15"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-xs font-bold uppercase tracking-wide text-[#45556c]"
            >
              Password
            </label>
            <span className="text-[11px] font-semibold text-[#8390a2]">
              Min. 8 characters
            </span>
          </div>
          <div className="relative">
            <Lock
              size={17}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8390a2]"
            />
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
              value={formData.password}
              onChange={handleChange}
              minLength={8}
              disabled={loading}
              required
              className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] py-3 pl-10 pr-11 text-sm text-[#12243b] placeholder-[#8b98aa] transition focus:border-[#4367ef] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#4367ef]/15"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#66758a] transition hover:text-[#4367ef]"
            >
              {showPassword ? (
                <EyeOff size={17} aria-hidden="true" />
              ) : (
                <Eye size={17} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#45556c]"
          >
            Confirm Password
          </label>
          <div className="relative">
            <Lock
              size={17}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8390a2]"
            />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={loading}
              required
              className="w-full rounded-xl border-1 border-[#cfd8e7] bg-[#f8f9fc] py-3 pl-10 pr-11 text-sm text-[#12243b] placeholder-[#8b98aa] transition focus:border-[#4367ef] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#4367ef]/15"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? 'Hide confirm password'
                  : 'Show confirm password'
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#66758a] transition hover:text-[#4367ef]"
            >
              {showConfirmPassword ? (
                <EyeOff size={17} aria-hidden="true" />
              ) : (
                <Eye size={17} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {message && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border-1 border-[#f5c2c7] bg-[#fff5f6] px-3.5 py-3 text-xs font-semibold text-[#b42318]"
          >
            <AlertCircle
              size={16}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <span>{message}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border-1 border-[#4367ef] bg-[#4367ef] px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#304dc9] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
          {!loading && <ArrowRight size={17} aria-hidden="true" />}
        </button>
      </form>
    </AuthLayout>
  );
}

export default Register;
