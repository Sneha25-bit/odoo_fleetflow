import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Zap, AlertCircle, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'register' ? 'register' : 'login';

  const [activeTab, setActiveTab] = useState<'login' | 'register'>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regRole, setRegRole] = useState('DISPATCHER');
  const [loading, setLoading] = useState(false);
  const [regSuccess, setRegSuccess] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) {
      toast.success('Welcome back!');
      navigate(result.defaultRoute);
    } else {
      toast.error('Invalid credentials. Please try again.');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (regPassword !== regConfirm) {
      toast.error('Passwords do not match.');
      return;
    }

    if (regPassword.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }

    // Name validation: No numbers allowed
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!nameRegex.test(regName)) {
      toast.error('Full Name should only contain letters and spaces.');
      return;
    }

    // Email validation: Proper format (@ and domain)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(regEmail)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:5001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: regName,
          email: regEmail,
          password: regPassword,
          role: regRole,
        }),
      });

      if (response.ok) {
        toast.success('Account created successfully!');
        setRegSuccess(true);
      } else {
        const data = await response.json();
        toast.error(data.error || 'Registration failed.');
      }
    } catch (err) {
      toast.error('Connection error. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (emailAddr: string) => {
    setEmail(emailAddr);
    setPassword('demo');
    setLoading(true);
    const result = await login(emailAddr, 'demo');
    setLoading(false);
    if (result.success) navigate(result.defaultRoute);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative">
      {/* Dynamic Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/bg.jpg")' }}
      >
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" />
      </div>

      {/* Auth Card */}
      <div className="w-full max-w-md bg-card/95 backdrop-blur-xl rounded-2xl p-8 shadow-2xl z-10 border border-white/10">
        {/* Logo and Header */}
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity mb-4">
            <img
              src="/favicon.png"
              alt="FleetFlow Logo"
              className="w-12 h-12 object-contain shadow-lg rounded-xl"
            />
            <span className="text-3xl font-bold text-white tracking-tight drop-shadow-md">FleetFlow</span>
          </Link>
          <div className="h-0.5 w-12 bg-primary rounded-full mb-2" />
        </div>

        {/* Home Link */}
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors mb-6 group">
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          Back to home
        </Link>

        {/* Tabs */}
        <div className="flex rounded-lg bg-muted p-1 mb-6">
          <button
            onClick={() => { setActiveTab('login'); setRegSuccess(false); }}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'login'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
              }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setActiveTab('register'); }}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'register'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
              }`}
          >
            Create Account
          </button>
        </div>



        {/* Login Form */}
        {activeTab === 'login' && (
          <>
            <h2 className="text-2xl font-bold text-foreground mb-1">Welcome back</h2>
            <p className="text-sm text-muted-foreground mb-6">Sign in to your account</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Enter your password"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            {/* Registration/Login Info */}
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-center text-muted-foreground">
                Need an account? Switch to the "Create Account" tab above.
              </p>
            </div>
          </>
        )}

        {/* Register Form */}
        {activeTab === 'register' && !regSuccess && (
          <>
            <h2 className="text-2xl font-bold text-foreground mb-1">Create your account</h2>
            <p className="text-sm text-muted-foreground mb-6">Get started with FleetFlow for free</p>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={regName}
                  onChange={e => setRegName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={e => setRegEmail(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="you@company.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={e => setRegPassword(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Min. 6 characters"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Confirm Password</label>
                <input
                  type="password"
                  value={regConfirm}
                  onChange={e => setRegConfirm(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Repeat your password"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Role</label>
                <select
                  value={regRole}
                  onChange={e => setRegRole(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23666%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-[right_12px_center] bg-no-repeat"
                  required
                >
                  <option value="DISPATCHER">Dispatcher</option>
                  <option value="FLEET_MANAGER">Fleet Manager</option>
                  <option value="SAFETY_OFFICER">Safety Officer</option>
                  <option value="FINANCE">Finance</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <p className="text-xs text-muted-foreground text-center mt-4">
              By registering you agree to our Terms of Service and Privacy Policy.
            </p>
          </>
        )}

        {/* Registration Success */}
        {activeTab === 'register' && regSuccess && (
          <div className="text-center py-8">
            <div className="w-14 h-14 rounded-full bg-[hsl(var(--status-available))]/10 flex items-center justify-center mx-auto mb-4">
              <Zap className="w-7 h-7 text-[hsl(var(--status-available))]" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Account created!</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Your account has been created successfully. Sign in to get started.
            </p>
            <button
              onClick={() => { setActiveTab('login'); setRegSuccess(false); }}
              className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Go to Sign In
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
