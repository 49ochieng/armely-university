import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/common/Logo';
import { 
  Cloud, 
  Database, 
  Brain, 
  GraduationCap, 
  Users, 
  Shield, 
  ArrowRight,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export default function HomePage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated && user) {
      router.push(`/${user.role}`);
    }
  }, [isAuthenticated, user, router]);

  const features = [
    {
      icon: Cloud,
      title: 'Cloud Computing',
      description: 'Master Azure, AWS, and modern cloud architectures',
      color: 'cloud-primary',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Database,
      title: 'Data Engineering',
      description: 'Build robust data pipelines and analytics solutions',
      color: 'data-primary',
      bgColor: 'bg-pink-50',
    },
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Develop intelligent applications with Azure OpenAI',
      color: 'ai-primary',
      bgColor: 'bg-purple-50',
    },
  ];

  const portals = [
    {
      role: 'learner',
      icon: GraduationCap,
      title: 'Learner Portal',
      description: 'Access courses, AI tutoring, and track your progress',
      color: 'from-cloud-primary to-cloud-secondary',
    },
    {
      role: 'instructor',
      icon: Users,
      title: 'Instructor Portal',
      description: 'Manage courses, review projects, and generate content with AI',
      color: 'from-data-primary to-data-secondary',
    },
    {
      role: 'admin',
      icon: Shield,
      title: 'Admin Portal',
      description: 'Platform analytics, user management, and system health',
      color: 'from-ai-primary to-ai-secondary',
    },
  ];

  return (
    <>
      <Head>
        <title>Armely University | Cloud • Data • AI</title>
        <meta name="description" content="Armely University - A unified learning platform for Cloud, Data, and AI technologies" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-200/50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Logo size="md" />
            
            <div className="flex items-center gap-4">
              <span className="demo-badge">
                <Sparkles className="w-3 h-3 mr-1" />
                Demo Mode
              </span>
              <Link href="/login" className="btn-primary">
                Sign In
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-4xl mx-auto">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-armely-blue/10 text-armely-blue text-sm font-medium mb-8">
                <Sparkles className="w-4 h-4" />
                Powered by Azure AI
              </div>

              {/* Headline */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-armely-navy mb-6 leading-tight text-balance">
                Master{' '}
                <span className="gradient-text">Cloud, Data & AI</span>
                {' '}Technologies
              </h1>

              {/* Subheadline */}
              <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                Experience the future of technical education with AI-powered learning, 
                intelligent tutoring, and real-world project reviews.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/login" className="btn-primary text-lg px-8 py-4">
                  Start Learning
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link href="#features" className="btn-secondary text-lg px-8 py-4">
                  Explore Features
                </Link>
              </div>
            </div>

            {/* Feature Cards */}
            <div id="features" className="mt-24 grid md:grid-cols-3 gap-8">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="card p-8 group hover:border-armely-blue/20"
                  >
                    <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-7 h-7 text-${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-armely-navy mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Portal Selection Section */}
        <section className="py-20 px-6 bg-armely-navy">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Choose Your Portal
              </h2>
              <p className="text-gray-400 text-lg">
                Demo credentials available for each role
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {portals.map((portal) => {
                const Icon = portal.icon;
                return (
                  <Link
                    key={portal.role}
                    href="/login"
                    className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-all duration-300"
                  >
                    {/* Gradient accent */}
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${portal.color}`} />
                    
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${portal.color} flex items-center justify-center mb-6`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-display font-bold text-white mb-3">
                      {portal.title}
                    </h3>
                    
                    <p className="text-gray-400 mb-6">
                      {portal.description}
                    </p>
                    
                    <div className="flex items-center text-white font-medium group-hover:text-armely-gold transition-colors">
                      Enter Portal
                      <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Demo Credentials */}
            <div className="mt-16 text-center">
              <div className="inline-block bg-white/5 rounded-2xl border border-white/10 p-8">
                <h3 className="text-white font-semibold mb-4">Demo Credentials</h3>
                <div className="grid grid-cols-3 gap-6 text-sm">
                  <div>
                    <div className="text-armely-gold font-medium">Learner</div>
                    <div className="text-gray-400">learner / demo123</div>
                  </div>
                  <div>
                    <div className="text-armely-gold font-medium">Instructor</div>
                    <div className="text-gray-400">instructor / demo123</div>
                  </div>
                  <div>
                    <div className="text-armely-gold font-medium">Admin</div>
                    <div className="text-gray-400">admin / demo123</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Features Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ai-primary/10 text-ai-primary text-sm font-medium mb-6">
                  <Brain className="w-4 h-4" />
                  AI-Powered Learning
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-armely-navy mb-6">
                  Intelligent Support at Every Step
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Our platform integrates Azure OpenAI to provide personalized tutoring, 
                  automated project reviews, and intelligent content generation.
                </p>
                
                <ul className="space-y-4">
                  {[
                    'AI Tutor for concept explanations and Q&A',
                    'Automated project review with detailed feedback',
                    'AI-generated quizzes and assessments',
                    'Progress analytics and recommendations',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* AI Demo Card */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-ai-primary/20 to-ai-secondary/20 rounded-3xl blur-3xl" />
                <div className="relative card p-8 border-2 border-ai-primary/20">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-ai-primary flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold text-armely-navy">AI Tutor</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-gray-100 rounded-2xl rounded-tl-none p-4">
                      <p className="text-gray-700">
                        Can you explain how Azure Functions work and when I should use them?
                      </p>
                    </div>
                    
                    <div className="bg-ai-primary/10 rounded-2xl rounded-tr-none p-4">
                      <p className="text-gray-700">
                        Azure Functions is a serverless compute service that lets you run event-triggered code without managing infrastructure. 
                        Use them when you need to...
                      </p>
                      <span className="text-ai-primary text-sm font-medium mt-2 inline-block">
                        ✨ AI Response
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-gray-200 bg-gray-50">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <Logo size="sm" />
            <p className="text-gray-500 text-sm">
              Demo Platform • Cloud • Data • AI
            </p>
            <div className="demo-badge">
              <Sparkles className="w-3 h-3 mr-1" />
              Demo Edition
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
