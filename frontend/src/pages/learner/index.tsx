import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useAuth, withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { coursesApi, progressApi } from '../../utils/api';
import {
  BookOpen,
  Clock,
  Trophy,
  TrendingUp,
  ArrowRight,
  Play,
  CheckCircle,
  Flame,
  Sparkles,
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  category: string;
  progress: number;
  color: string;
  lessons: number;
  enrolled: boolean;
}

interface Progress {
  completedLessons: number;
  totalLessons: number;
  completedHours: number;
  streak: number;
  badges: string[];
}

function LearnerDashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesRes, progressRes] = await Promise.all([
          coursesApi.getEnrolled(),
          progressApi.get(),
        ]);
        setCourses(coursesRes.courses || []);
        setProgress(progressRes.progress || null);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    {
      label: 'Completed Lessons',
      value: progress?.completedLessons || 0,
      total: progress?.totalLessons || 0,
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
    },
    {
      label: 'Hours Learned',
      value: progress?.completedHours || 0,
      icon: Clock,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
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
      icon: Trophy,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
    },
  ];

  return (
    <>
      <Head>
        <title>Learner Dashboard | Armely University</title>
      </Head>

      <PortalLayout title="Dashboard">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in">
            {/* Welcome Section */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-armely-blue to-armely-navy p-8 text-white">
              <div className="relative z-10">
                <h2 className="text-2xl font-display font-bold mb-2">
                  Welcome back, {user?.name.split(' ')[0]}! 👋
                </h2>
                <p className="text-white/80 mb-6">
                  Continue your learning journey. You're making great progress!
                </p>
                <div className="flex gap-4">
                  <Link href="/learner/courses" className="btn-primary bg-white text-armely-blue hover:bg-gray-100">
                    Continue Learning
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <Link href="/learner/tutor" className="btn-secondary border-white text-white hover:bg-white hover:text-armely-blue">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Ask AI Tutor
                  </Link>
                </div>
              </div>
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 right-20 w-32 h-32 bg-armely-gold/20 rounded-full blur-2xl" />
            </div>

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

            {/* Enrolled Courses */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-display font-bold text-armely-navy">
                  Your Courses
                </h3>
                <Link href="/learner/courses" className="text-armely-blue font-medium flex items-center hover:underline">
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.slice(0, 3).map((course) => (
                  <Link
                    key={course.id}
                    href={`/learner/courses/${course.id}`}
                    className="card-interactive overflow-hidden group"
                  >
                    {/* Color Bar */}
                    <div 
                      className="h-2"
                      style={{ backgroundColor: course.color }}
                    />
                    
                    <div className="p-6">
                      {/* Category Badge */}
                      <span className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600 mb-3">
                        {course.category}
                      </span>
                      
                      {/* Title */}
                      <h4 className="font-semibold text-armely-navy mb-2 group-hover:text-armely-blue transition-colors">
                        {course.title}
                      </h4>
                      
                      {/* Lessons */}
                      <p className="text-sm text-gray-500 mb-4">
                        <BookOpen className="w-4 h-4 inline mr-1" />
                        {course.lessons} lessons
                      </p>
                      
                      {/* Progress Bar */}
                      <div className="mb-2">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-500">Progress</span>
                          <span className="font-medium text-armely-navy">{course.progress}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${course.progress}%`,
                              backgroundColor: course.color,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Continue Button */}
                    <div className="px-6 pb-6">
                      <div className="flex items-center text-armely-blue font-medium group-hover:gap-2 transition-all">
                        <Play className="w-4 h-4 mr-2" />
                        Continue Learning
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6">
              <Link
                href="/learner/tutor"
                className="card p-6 hover:border-ai-primary/30 group"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6 text-ai-primary" />
                </div>
                <h4 className="font-semibold text-armely-navy mb-2">AI Tutor</h4>
                <p className="text-sm text-gray-500">
                  Get instant help with any concept or question
                </p>
              </Link>

              <Link
                href="/learner/projects"
                className="card p-6 hover:border-data-primary/30 group"
              >
                <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-6 h-6 text-data-primary" />
                </div>
                <h4 className="font-semibold text-armely-navy mb-2">Submit Project</h4>
                <p className="text-sm text-gray-500">
                  Get AI-powered feedback on your work
                </p>
              </Link>

              <Link
                href="/learner/progress"
                className="card p-6 hover:border-cloud-primary/30 group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Trophy className="w-6 h-6 text-cloud-primary" />
                </div>
                <h4 className="font-semibold text-armely-navy mb-2">View Achievements</h4>
                <p className="text-sm text-gray-500">
                  Track your badges and learning milestones
                </p>
              </Link>
            </div>
          </div>
        )}
      </PortalLayout>
    </>
  );
}

export default withAuth(LearnerDashboard, ['learner']);
