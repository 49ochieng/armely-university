import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/common/Logo';
import { 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Sparkles,
  GraduationCap,
  Users,
  Shield,
  AlertCircle
} from 'lucide-react';

export default function LoginPage() {
  const { login, isAuthenticated, user, isLoading } = useAuth();
  const router = useRouter();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      router.push(`/${user.role}`);
    }
  }, [isLoading, isAuthenticated, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const result = await login(username, password);
      
      if (result.success) {
        // Redirect will happen via useEffect
      } else {
        setError(result.error || 'Invalid credentials');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const quickLogin = (role: 'learner' | 'instructor' | 'admin') => {
    setUsername(role);
    setPassword('demo123');
  };

  const demoCredentials = [
    { role: 'learner', icon: GraduationCap, label: 'Learner', color: 'cloud-primary' },
    { role: 'instructor', icon: Users, label: 'Instructor', color: 'data-primary' },
    { role: 'admin', icon: Shield, label: 'Admin', color: 'ai-primary' },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Sign In | Armely University</title>
        <meta name="description" content="Sign in to Armely University platform" />
      </Head>

      <div className="min-h-screen flex">
        {/* Left Panel - Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 lg:px-16 py-12 bg-white">
          <div className="max-w-md mx-auto w-full">
            {/* Logo */}
            <Link href="/" className="inline-block mb-12">
              <Logo size="lg" />
            </Link>

            {/* Demo Badge */}
            <div className="demo-badge mb-8">
              <Sparkles className="w-3 h-3 mr-1" />
              Demo Mode - Use demo credentials below
            </div>

            {/* Title */}
            <h1 className="text-3xl font-display font-bold text-armely-navy mb-2">
              Welcome back
            </h1>
            <p className="text-gray-600 mb-8">
              Sign in to access your portal
            </p>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input"
                  placeholder="Enter your username"
                  required
                  autoComplete="username"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input pr-12"
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Login Buttons */}
            <div className="mt-10">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-4 text-sm text-gray-500">
                    Quick Demo Login
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                {demoCredentials.map(({ role, icon: Icon, label, color }) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => quickLogin(role as 'learner' | 'instructor' | 'admin')}
                    className="flex flex-col items-center p-4 rounded-xl border-2 border-gray-200 hover:border-armely-blue hover:bg-armely-blue/5 transition-all group"
                  >
                    <Icon className={`w-6 h-6 text-gray-400 group-hover:text-armely-blue mb-2`} />
                    <span className="text-sm font-medium text-gray-700 group-hover:text-armely-navy">
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Branding */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-armely-blue to-armely-navy relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center px-16">
            <div className="max-w-lg">
              <h2 className="text-4xl font-display font-bold text-white mb-6">
                Transform Your Career with Cloud, Data & AI
              </h2>
              <p className="text-xl text-white/80 mb-12">
                Join thousands of learners mastering the technologies that power the future.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <div className="text-4xl font-bold text-white mb-1">24+</div>
                  <div className="text-white/60 text-sm">Courses</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-1">3K+</div>
                  <div className="text-white/60 text-sm">Learners</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-1">AI</div>
                  <div className="text-white/60 text-sm">Powered</div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 translate-y-1/2" />
          <div className="absolute top-20 right-20 w-32 h-32 bg-armely-gold/20 rounded-full blur-3xl" />
        </div>
      </div>
    </>
  );
}
