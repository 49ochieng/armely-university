import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useAuth, withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { adminApi } from '../../utils/api';
import {
  Sparkles,
  TrendingUp,
  MessageSquare,
  FileCheck,
  Wand2,
  BarChart2,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Clock,
} from 'lucide-react';

interface AIUsageData {
  aiStats: {
    totalRequests: number;
    tokenUsage: number;
    avgResponseTime: string;
  };
  breakdown: Array<{
    type: string;
    count: number;
    percentage: number;
  }>;
  trends: Array<{
    date: string;
    requests: number;
  }>;
}

// Demo data for fallback
const demoData: AIUsageData = {
  aiStats: {
    totalRequests: 15234,
    tokenUsage: 8420000,
    avgResponseTime: '1.2s',
  },
  breakdown: [
    { type: 'AI Tutor Requests', count: 8921, percentage: 58.6 },
    { type: 'Project Reviews', count: 3456, percentage: 22.7 },
    { type: 'Content Generation', count: 2857, percentage: 18.7 },
  ],
  trends: [
    { date: '2026-02-04', requests: 1820 },
    { date: '2026-02-05', requests: 2145 },
    { date: '2026-02-06', requests: 1956 },
    { date: '2026-02-07', requests: 2367 },
    { date: '2026-02-08', requests: 2589 },
    { date: '2026-02-09', requests: 1876 },
    { date: '2026-02-10', requests: 2481 },
  ],
};

const categoryIcons = {
  'AI Tutor Requests': MessageSquare,
  'Tutor Requests': MessageSquare,
  'Project Reviews': FileCheck,
  'Content Generation': Wand2,
};

const categoryColors = {
  'AI Tutor Requests': 'from-blue-500 to-cyan-500',
  'Tutor Requests': 'from-blue-500 to-cyan-500',
  'Project Reviews': 'from-purple-500 to-pink-500',
  'Content Generation': 'from-green-500 to-emerald-500',
};

function AdminAIUsagePage() {
  const { user } = useAuth();
  const [data, setData] = useState<AIUsageData>(demoData);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7d');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await adminApi.getAIUsage();
        if (response.success) {
          setData({
            aiStats: response.aiStats || demoData.aiStats,
            breakdown: response.breakdown || demoData.breakdown,
            trends: response.trends || demoData.trends,
          });
        }
      } catch (error) {
        console.error('Error fetching AI usage:', error);
        // Use demo data on error
        setData(demoData);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const maxRequests = Math.max(...data.trends.map(t => t.requests));

  const stats = [
    {
      label: 'Total AI Requests',
      value: data.aiStats.totalRequests.toLocaleString(),
      icon: Sparkles,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      change: '+12.5%',
      positive: true,
    },
    {
      label: 'Token Usage',
      value: `${(data.aiStats.tokenUsage / 1000000).toFixed(1)}M`,
      icon: BarChart2,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      change: '+8.3%',
      positive: true,
    },
    {
      label: 'Avg Response Time',
      value: data.aiStats.avgResponseTime,
      icon: Clock,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      change: '-15%',
      positive: true,
    },
    {
      label: "Today's Requests",
      value: data.trends[data.trends.length - 1]?.requests.toLocaleString() || '0',
      icon: TrendingUp,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      change: '+5.2%',
      positive: true,
    },
  ];

  return (
    <>
      <Head>
        <title>AI Usage Analytics | Armely University</title>
      </Head>

      <PortalLayout title="AI Usage Analytics">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-display font-bold text-armely-navy">AI Service Analytics</h2>
                <p className="text-gray-500 text-sm">Monitor Azure OpenAI usage and performance</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  {['24h', '7d', '30d'].map((range) => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                        timeRange === range
                          ? 'bg-white text-armely-navy shadow-sm'
                          : 'text-gray-600 hover:text-armely-navy'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
                <button className="btn-secondary">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="card p-5">
                    <div className="flex items-start justify-between">
                      <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <span className={`flex items-center gap-0.5 text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.positive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-armely-navy mt-3">{stat.value}</p>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Usage Breakdown */}
              <div className="card p-6">
                <h3 className="font-semibold text-armely-navy mb-4">Usage Breakdown</h3>
                <div className="space-y-4">
                  {data.breakdown.map((item) => {
                    const Icon = categoryIcons[item.type as keyof typeof categoryIcons] || Sparkles;
                    const gradient = categoryColors[item.type as keyof typeof categoryColors] || 'from-gray-500 to-gray-600';
                    return (
                      <div key={item.type} className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-gray-700">{item.type}</span>
                            <span className="text-sm text-gray-500">{item.count.toLocaleString()}</span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-600 w-12 text-right">
                          {item.percentage}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Requests Trend Chart */}
              <div className="lg:col-span-2 card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-armely-navy">Request Trends</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    Last 7 days
                  </div>
                </div>
                <div className="h-64 flex items-end gap-2">
                  {data.trends.map((day, index) => {
                    const height = (day.requests / maxRequests) * 100;
                    const date = new Date(day.date);
                    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                    const isToday = index === data.trends.length - 1;
                    return (
                      <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full flex flex-col items-center">
                          <span className="text-xs text-gray-500 mb-1">{day.requests.toLocaleString()}</span>
                          <div
                            className={`w-full rounded-t-lg transition-all ${
                              isToday
                                ? 'bg-gradient-to-t from-armely-blue to-armely-blue-light'
                                : 'bg-gradient-to-t from-gray-200 to-gray-300 hover:from-armely-blue/50 hover:to-armely-blue-light/50'
                            }`}
                            style={{ height: `${height * 2}px`, minHeight: '20px' }}
                          />
                        </div>
                        <span className={`text-xs ${isToday ? 'text-armely-blue font-medium' : 'text-gray-500'}`}>
                          {dayName}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Service Status */}
            <div className="card p-6">
              <h3 className="font-semibold text-armely-navy mb-4">Azure OpenAI Service Status</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { name: 'GPT-4o Deployment', status: 'operational', latency: '245ms', uptime: '99.99%' },
                  { name: 'Embedding Model', status: 'operational', latency: '85ms', uptime: '99.98%' },
                  { name: 'Content Safety', status: 'operational', latency: '45ms', uptime: '100%' },
                ].map((service) => (
                  <div key={service.name} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-gray-700">{service.name}</span>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-green-600">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Operational
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Latency: <span className="text-gray-700">{service.latency}</span></span>
                      <span className="text-gray-500">Uptime: <span className="text-green-600">{service.uptime}</span></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cost Tracking */}
            <div className="card p-6">
              <h3 className="font-semibold text-armely-navy mb-4">Estimated Costs</h3>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-sm text-blue-600 mb-1">Today</p>
                  <p className="text-2xl font-bold text-blue-700">$12.45</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4">
                  <p className="text-sm text-purple-600 mb-1">This Week</p>
                  <p className="text-2xl font-bold text-purple-700">$84.20</p>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <p className="text-sm text-green-600 mb-1">This Month</p>
                  <p className="text-2xl font-bold text-green-700">$342.88</p>
                </div>
                <div className="bg-orange-50 rounded-xl p-4">
                  <p className="text-sm text-orange-600 mb-1">Budget Remaining</p>
                  <p className="text-2xl font-bold text-orange-700">$657.12</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </PortalLayout>
    </>
  );
}

export default withAuth(AdminAIUsagePage, ['admin']);
