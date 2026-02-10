import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { progressApi } from '../../utils/api';
import {
  Trophy,
  Flame,
  Target,
  Award,
  TrendingUp,
  Calendar,
  Star,
} from 'lucide-react';

interface Progress {
  totalCourses: number;
  completedCourses: number;
  inProgressCourses: number;
  totalLessons: number;
  completedLessons: number;
  totalHours: number;
  completedHours: number;
  streak: number;
  badges: string[];
  weeklyActivity: { day: string; hours: number }[];
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
  badge: string;
}

function ProgressPage() {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [progressRes, leaderboardRes] = await Promise.all([
          progressApi.get(),
          progressApi.getLeaderboard(),
        ]);
        setProgress(progressRes.progress);
        setLeaderboard(leaderboardRes.leaderboard || []);
      } catch (error) {
        console.error('Error fetching progress:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <PortalLayout title="Progress">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
        </div>
      </PortalLayout>
    );
  }

  const stats = [
    {
      label: 'Lessons Completed',
      value: progress?.completedLessons || 0,
      total: progress?.totalLessons || 0,
      icon: Target,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'Learning Hours',
      value: progress?.completedHours || 0,
      total: progress?.totalHours || 0,
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
    },
    {
      label: 'Day Streak',
      value: progress?.streak || 0,
      icon: Flame,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      label: 'Badges Earned',
      value: progress?.badges?.length || 0,
      icon: Award,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
    },
  ];

  const maxHours = Math.max(...(progress?.weeklyActivity?.map(d => d.hours) || [1]));

  return (
    <>
      <Head>
        <title>Progress | Armely University</title>
      </Head>

      <PortalLayout title="Progress">
        <div className="space-y-8 animate-fade-in">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="card p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-armely-navy">
                        {stat.value}
                        {stat.total && (
                          <span className="text-sm font-normal text-gray-400">
                            /{stat.total}
                          </span>
                        )}
                      </p>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Weekly Activity */}
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-5 h-5 text-armely-blue" />
                <h3 className="text-lg font-display font-bold text-armely-navy">Weekly Activity</h3>
              </div>
              <div className="flex items-end justify-between h-40 gap-2">
                {progress?.weeklyActivity?.map((day) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-armely-blue rounded-t-lg transition-all hover:bg-armely-blue-dark"
                      style={{ height: `${(day.hours / maxHours) * 100}%`, minHeight: day.hours > 0 ? '8px' : '0' }}
                    />
                    <span className="text-xs text-gray-500 mt-2">{day.day}</span>
                    <span className="text-xs font-medium text-armely-navy">{day.hours}h</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-6">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <h3 className="text-lg font-display font-bold text-armely-navy">Earned Badges</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {progress?.badges?.map((badge, i) => (
                  <div key={i} className="flex flex-col items-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center mb-2">
                      <Star className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-sm font-medium text-armely-navy text-center">{badge}</span>
                  </div>
                ))}
                {(!progress?.badges || progress.badges.length === 0) && (
                  <div className="col-span-3 text-center py-8 text-gray-400">
                    <Trophy className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>Complete lessons to earn badges</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-5 h-5 text-purple-500" />
              <h3 className="text-lg font-display font-bold text-armely-navy">Leaderboard</h3>
            </div>
            <div className="space-y-3">
              {leaderboard.map((entry) => (
                <div
                  key={entry.rank}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                    entry.name === 'Demo Learner' ? 'bg-armely-blue/10 border-2 border-armely-blue' : 'bg-gray-50'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    entry.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                    entry.rank === 2 ? 'bg-gray-300 text-gray-700' :
                    entry.rank === 3 ? 'bg-orange-400 text-orange-900' :
                    'bg-gray-200 text-gray-600'
                  }`}>
                    {entry.rank}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-armely-navy">{entry.name}</p>
                    <p className="text-sm text-gray-500">{entry.points.toLocaleString()} points</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    entry.badge === 'Gold' ? 'bg-yellow-100 text-yellow-700' :
                    entry.badge === 'Silver' ? 'bg-gray-100 text-gray-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {entry.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PortalLayout>
    </>
  );
}

export default withAuth(ProgressPage, ['learner']);
