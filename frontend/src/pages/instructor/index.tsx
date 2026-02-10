import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useAuth, withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { coursesApi, projectsApi } from '../../utils/api';
import {
  BookOpen,
  Users,
  FileCheck,
  Sparkles,
  ArrowRight,
  Clock,
  TrendingUp,
  Star,
} from 'lucide-react';

function InstructorDashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [pendingProjects, setPendingProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesRes, projectsRes] = await Promise.all([
          coursesApi.getAll(),
          projectsApi.getPending(),
        ]);
        setCourses(coursesRes.courses || []);
        setPendingProjects(projectsRes.projects || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { label: 'Active Courses', value: courses.length, icon: BookOpen, color: 'text-blue-500', bgColor: 'bg-blue-50' },
    { label: 'Total Students', value: '2,891', icon: Users, color: 'text-green-500', bgColor: 'bg-green-50' },
    { label: 'Pending Reviews', value: pendingProjects.length, icon: FileCheck, color: 'text-yellow-500', bgColor: 'bg-yellow-50' },
    { label: 'Avg. Rating', value: '4.8', icon: Star, color: 'text-purple-500', bgColor: 'bg-purple-50' },
  ];

  return (
    <>
      <Head>
        <title>Instructor Dashboard | Armely University</title>
      </Head>

      <PortalLayout title="Dashboard">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in">
            {/* Welcome Section */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-data-primary to-data-secondary p-8 text-white">
              <div className="relative z-10">
                <h2 className="text-2xl font-display font-bold mb-2">
                  Welcome back, {user?.name.split(' ')[0]}! 👨‍🏫
                </h2>
                <p className="text-white/80 mb-6">
                  You have {pendingProjects.length} projects waiting for review.
                </p>
                <div className="flex gap-4">
                  <Link href="/instructor/projects" className="btn-primary bg-white text-data-primary hover:bg-gray-100">
                    Review Projects
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <Link href="/instructor/ai-tools" className="btn-secondary border-white text-white hover:bg-white hover:text-data-primary">
                    <Sparkles className="w-4 h-4 mr-2" />
                    AI Tools
                  </Link>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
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
                        <p className="text-2xl font-bold text-armely-navy">{stat.value}</p>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6">
              <Link href="/instructor/courses" className="card p-6 hover:border-blue-200 group">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6 text-blue-500" />
                </div>
                <h4 className="font-semibold text-armely-navy mb-2">Manage Courses</h4>
                <p className="text-sm text-gray-500">View and edit your course content</p>
              </Link>

              <Link href="/instructor/projects" className="card p-6 hover:border-yellow-200 group">
                <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <FileCheck className="w-6 h-6 text-yellow-500" />
                </div>
                <h4 className="font-semibold text-armely-navy mb-2">Review Projects</h4>
                <p className="text-sm text-gray-500">{pendingProjects.length} projects awaiting review</p>
              </Link>

              <Link href="/instructor/ai-tools" className="card p-6 hover:border-purple-200 group">
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6 text-purple-500" />
                </div>
                <h4 className="font-semibold text-armely-navy mb-2">AI Content Tools</h4>
                <p className="text-sm text-gray-500">Generate lessons, quizzes, and more</p>
              </Link>
            </div>

            {/* Pending Projects Preview */}
            {pendingProjects.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-display font-bold text-armely-navy">Pending Reviews</h3>
                  <Link href="/instructor/projects" className="text-armely-blue font-medium flex items-center hover:underline">
                    View All
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
                <div className="space-y-3">
                  {pendingProjects.slice(0, 3).map((project) => (
                    <div key={project.id} className="card p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-yellow-50 flex items-center justify-center">
                          <Clock className="w-5 h-5 text-yellow-500" />
                        </div>
                        <div>
                          <p className="font-medium text-armely-navy">{project.title}</p>
                          <p className="text-sm text-gray-500">
                            Submitted {new Date(project.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <Link href={`/instructor/projects/${project.id}`} className="btn-ghost">
                        Review
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </PortalLayout>
    </>
  );
}

export default withAuth(InstructorDashboard, ['instructor']);
