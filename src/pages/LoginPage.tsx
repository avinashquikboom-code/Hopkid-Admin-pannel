import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { HopkidIcon } from '../components/common/HopkidIcon';
import { useAdminAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { isAuthenticated, login } = useAdminAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('ananya@hopkid.in');
  const [password, setPassword] = useState('hopkid123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await login(email, password);
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? 'Unable to sign in.');
      return;
    }
    navigate('/');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F7F7] p-4 sm:p-6">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-[#EBEBEB] bg-white shadow-xl lg:grid-cols-12">
        {/* Left Brand Panel */}
        <div
          className="flex flex-col justify-between p-8 text-white lg:col-span-5"
          style={{
            background: 'linear-gradient(180deg, #3BA38B 0%, #057A70 100%)',
          }}
        >
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                <HopkidIcon name="crown" active className="h-6 w-6 text-[#FABF14]" />
              </div>
              <div>
                <span className="text-2xl font-extrabold tracking-tight">
                  Hop<span className="text-[#FABF14]">kid</span>
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-100">
                  Admin Console
                </p>
              </div>
            </div>

            <h1 className="mt-8 text-2xl font-extrabold leading-snug sm:text-3xl">
              Every Moment is a Celebration
            </h1>
            <p className="mt-2 text-sm text-emerald-50/90 leading-relaxed">
              Manage Hopkid orders, kids fashion inventory, banners, coupons, and store analytics from one dashboard.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl bg-white/10 p-2 ring-1 ring-white/15">
            <img
              src="/images/welcome-kids.jpg"
              alt="Hopkid kids fashion"
              className="h-44 w-full rounded-xl object-cover object-top"
            />
          </div>
        </div>

        {/* Right Login Form */}
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF7F4] px-3 py-1 text-xs font-bold text-[#3BA38B]">
              <HopkidIcon name="sparkles" className="h-3.5 w-3.5" />
              Super Admin Access
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#242424]">
              Welcome Back
            </h2>
            <p className="mt-1 text-sm text-[#545454]">
              Sign in with your Hopkid admin credentials.
            </p>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700">
              <HopkidIcon name="alert" className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#242424]">
                Admin Email
              </label>
              <div className="relative">
                <HopkidIcon
                  name="mail"
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#545454]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@hopkid.in"
                  className="h-11 w-full rounded-xl border border-[#EBEBEB] bg-[#F7F7F7] pr-4 pl-10 text-sm font-semibold text-[#242424] focus:border-[#3BA38B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#242424]">
                Password
              </label>
              <div className="relative">
                <HopkidIcon
                  name="lock"
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#545454]"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="h-11 w-full rounded-xl border border-[#EBEBEB] bg-[#F7F7F7] pr-11 pl-10 text-sm font-semibold text-[#242424] focus:border-[#3BA38B] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#545454] hover:text-[#3BA38B]"
                >
                  <HopkidIcon
                    name={showPassword ? 'eyeOff' : 'eye'}
                    className="h-4 w-4"
                  />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 font-semibold text-[#545454]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-[#3BA38B]"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() =>
                  setError('Password reset instructions can be requested from Super Admin.')
                }
                className="font-bold text-[#3BA38B] hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3BA38B] to-[#057A70] text-sm font-bold text-white shadow-md transition-opacity hover:opacity-95 disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign In to Dashboard'}
              <HopkidIcon name="arrowRight" className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
