import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useAuth, withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { adminApi, aiApi } from '../../utils/api';
import ReactMarkdown from 'react-markdown';
import {
  Users,
  BookOpen,
  Sparkles,
  Activity,
  Server,
  Database,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  Loader2,
} from 'lucide-react';

function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [aiInsights, setAiInsights] = useState('');
  const [loadingInsights, setLoadingInsights] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, healthRes] = await Promise.all([
          adminApi.getStats(),
          adminApi.getSystemHealth(),
        ]);
        setStats(statsRes.stats);
        setHealth(healthRes.health);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getAIInsights = async () => {
    setLoadingInsights(true);
    try {
      const response = await aiApi.analyzeMetrics(stats, 'overview');
      if (response.success) {
        setAiInsights(response.analysis);
      }
    } catch (error) {
      console.error('Error getting AI insights:', error);
    } finally {
      setLoadingInsights(false);
    }
  };

  const mainStats = stats ? [
    { label: 'Total Users', value: stats.users.total.toLocaleString(), icon: Users, color: 'text-blue-500', bgColor: 'bg-blue-50' },
    { label: 'Active Courses', value: stats.courses.total, icon: BookOpen, color: 'text-green-500', bgColor: 'bg-green-50' },
    { label: 'AI Requests', value: stats.ai.totalRequests.toLocaleString(), icon: Sparkles, color: 'text-purple-500', bgColor: 'bg-purple-50' },
    { label: 'Uptime', value: `${stats.system.uptime}%`, icon: Activity, color: 'text-orange-500', bgColor: 'bg-orange-50' },
  ] : [];

  return (
    <>
      <Head>
        <title>Admin Dashboard | Armely University</title>
      </Head>

      <PortalLayout title="Admin Dashboard">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in">
            {/* Welcome Section */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-ai-primary to-ai-secondary p-8 text-white">
              <div className="relative z-10">
                <h2 className="text-2xl font-display font-bold mb-2">
                  Welcome, {user?.name.split(' ')[0]}! 🛡️
                </h2>
                <p className="text-white/80 mb-6">
                  Platform is running smoothly with {stats?.users.activeToday || 0} active users today.
                </p>
                <div className="flex gap-4">
                  <Link href="/admin/system" className="btn-primary bg-white text-ai-primary hover:bg-gray-100">
                    System Health
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <button
                    onClick={getAIInsights}
                    disabled={loadingInsights}
                    className="btn-secondary border-white text-white hover:bg-white hover:text-ai-primary"
                  >
                    {loadingInsights ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4 mr-2" />
                    )}
                    AI Insights
                  </button>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {mainStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="card p-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-armely-navy">{stat.value}</p>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* AI Insights Panel */}
            {aiInsights && (
              <div className="card p-6 border-2 border-ai-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ai-primary to-ai-secondary flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-semibold text-armely-navy">AI Platform Analysis</h3>
                </div>
                <div className="prose-armely prose-sm">
                  <ReactMarkdown>{aiInsights}</ReactMarkdown>
                </div>
              </div>
            )}

            <div className="grid lg:grid-cols-2 gap-6">
              {/* System Health */}
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Server className="w-5 h-5 text-armely-blue" />
                  <h3 className="text-lg font-display font-bold text-armely-navy">System Health</h3>
                </div>
                <div className="space-y-4">
                  {health?.services?.map((service: any) => (
                    <div key={service.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {service.status === 'healthy' ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <AlertTriangle className="w-5 h-5 text-yellow-500" />
                        )}
                        <span className="font-medium text-armely-navy">{service.name}</span>
                      </div>
                      <span className="text-sm text-gray-500">{service.uptime}% uptime</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Usage */}
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  <h3 className="text-lg font-display font-bold text-armely-navy">AI Usage</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Tutor Requests</span>
                    <span className="font-semibold">{stats?.ai.tutorRequests?.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: '58.6%' }} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Project Reviews</span>
                    <span className="font-semibold">{stats?.ai.projectReviews?.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-pink-500 rounded-full" style={{ width: '22.7%' }} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Content Generation</span>
                    <span className="font-semibold">{stats?.ai.contentGeneration?.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '18.7%' }} />
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Estimated Cost (This Month)</span>
                      <span className="font-semibold text-armely-navy">${stats?.ai.costThisMonth}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="grid md:grid-cols-4 gap-4">
              <Link href="/admin/users" className="card p-4 hover:border-blue-200 group">
                <Users className="w-6 h-6 text-blue-500 mb-2" />
                <p className="font-medium text-armely-navy">Manage Users</p>
              </Link>
              <Link href="/admin/courses" className="card p-4 hover:border-green-200 group">
                <BookOpen className="w-6 h-6 text-green-500 mb-2" />
                <p className="font-medium text-armely-navy">Course Analytics</p>
              </Link>
              <Link href="/admin/ai-usage" className="card p-4 hover:border-purple-200 group">
                <Sparkles className="w-6 h-6 text-purple-500 mb-2" />
                <p className="font-medium text-armely-navy">AI Reports</p>
              </Link>
              <Link href="/admin/system" className="card p-4 hover:border-orange-200 group">
                <Database className="w-6 h-6 text-orange-500 mb-2" />
                <p className="font-medium text-armely-navy">System Logs</p>
              </Link>
            </div>
          </div>
        )}
      </PortalLayout>
    </>
  );
}

export default withAuth(AdminDashboard, ['admin']);
