import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useAuth, withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { adminApi, coursesApi } from '../../utils/api';
import {
  BookOpen,
  Users,
  TrendingUp,
  Search,
  Plus,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  Cloud,
  Database,
  Brain,
  BarChart2,
  Star,
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  category: 'Cloud' | 'Data' | 'AI';
  level: string;
  instructor: string;
  enrolled: number;
  lessons: number;
  completionRate: number;
  rating: number;
  status: 'published' | 'draft' | 'archived';
  createdAt: string;
}

// Demo data
const demoCourses: Course[] = [
  { id: '1', title: 'Azure Cloud Fundamentals', description: 'Learn the basics of Microsoft Azure cloud computing', category: 'Cloud', level: 'Beginner', instructor: 'Dr. Sarah Chen', enrolled: 1250, lessons: 24, completionRate: 78, rating: 4.8, status: 'published', createdAt: '2025-06-15' },
  { id: '2', title: 'Data Engineering with Azure', description: 'Build scalable data pipelines', category: 'Data', level: 'Intermediate', instructor: 'Prof. Mike Brown', enrolled: 890, lessons: 32, completionRate: 65, rating: 4.6, status: 'published', createdAt: '2025-07-20' },
  { id: '3', title: 'Azure AI Services', description: 'Implement AI solutions using Azure', category: 'AI', level: 'Advanced', instructor: 'Dr. Sarah Chen', enrolled: 720, lessons: 28, completionRate: 52, rating: 4.9, status: 'published', createdAt: '2025-08-10' },
  { id: '4', title: 'Kubernetes on Azure', description: 'Container orchestration with AKS', category: 'Cloud', level: 'Advanced', instructor: 'Prof. Mike Brown', enrolled: 450, lessons: 20, completionRate: 41, rating: 4.7, status: 'published', createdAt: '2025-09-05' },
  { id: '5', title: 'Machine Learning Ops', description: 'MLOps practices and tools', category: 'AI', level: 'Intermediate', instructor: 'Dr. Sarah Chen', enrolled: 0, lessons: 15, completionRate: 0, rating: 0, status: 'draft', createdAt: '2026-01-20' },
];

const categoryIcons = {
  Cloud: Cloud,
  Data: Database,
  AI: Brain,
};

const categoryColors = {
  Cloud: 'from-blue-500 to-cyan-500',
  Data: 'from-pink-500 to-rose-500',
  AI: 'from-purple-500 to-violet-500',
};

const statusConfig = {
  published: { color: 'text-green-600', bg: 'bg-green-100', label: 'Published' },
  draft: { color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Draft' },
  archived: { color: 'text-gray-500', bg: 'bg-gray-100', label: 'Archived' },
};

function AdminCoursesPage() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>(demoCourses);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || course.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || course.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalEnrolled = courses.reduce((acc, c) => acc + c.enrolled, 0);
  const avgCompletion = Math.round(courses.filter(c => c.enrolled > 0).reduce((acc, c) => acc + c.completionRate, 0) / courses.filter(c => c.enrolled > 0).length);
  const avgRating = (courses.filter(c => c.rating > 0).reduce((acc, c) => acc + c.rating, 0) / courses.filter(c => c.rating > 0).length).toFixed(1);

  const stats = [
    { label: 'Total Courses', value: courses.length, icon: BookOpen, color: 'text-blue-500', bgColor: 'bg-blue-50' },
    { label: 'Total Enrolled', value: totalEnrolled.toLocaleString(), icon: Users, color: 'text-green-500', bgColor: 'bg-green-50' },
    { label: 'Avg. Completion', value: `${avgCompletion}%`, icon: TrendingUp, color: 'text-purple-500', bgColor: 'bg-purple-50' },
    { label: 'Avg. Rating', value: avgRating, icon: Star, color: 'text-yellow-500', bgColor: 'bg-yellow-50' },
  ];

  return (
    <>
      <Head>
        <title>Course Management | Armely University</title>
      </Head>

      <PortalLayout title="Course Management">
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-display font-bold text-armely-navy">All Courses</h2>
              <p className="text-gray-500 text-sm">Manage and monitor all platform courses</p>
            </div>
            <button className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              Create Course
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="card p-5">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-armely-navy">{stat.value}</p>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Filters */}
          <div className="card p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-armely-blue focus:border-transparent"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                  {['all', 'Cloud', 'Data', 'AI'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                        categoryFilter === cat
                          ? 'bg-white text-armely-navy shadow-sm'
                          : 'text-gray-600 hover:text-armely-navy'
                      }`}
                    >
                      {cat === 'all' ? 'All' : cat}
                    </button>
                  ))}
                </div>
                <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                  {['all', 'published', 'draft', 'archived'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors capitalize ${
                        statusFilter === status
                          ? 'bg-white text-armely-navy shadow-sm'
                          : 'text-gray-600 hover:text-armely-navy'
                      }`}
                    >
                      {status === 'all' ? 'All Status' : status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Courses Table */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Course</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Category</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Instructor</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Enrolled</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Completion</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredCourses.map((course) => {
                    const CategoryIcon = categoryIcons[course.category];
                    const gradientColor = categoryColors[course.category];
                    const status = statusConfig[course.status];
                    return (
                      <tr key={course.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradientColor} flex items-center justify-center`}>
                              <CategoryIcon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <p className="font-medium text-armely-navy">{course.title}</p>
                              <p className="text-sm text-gray-500">{course.lessons} lessons • {course.level}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r ${gradientColor} text-white`}>
                            {course.category}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-700">{course.instructor}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-700">{course.enrolled.toLocaleString()}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  course.completionRate >= 70 ? 'bg-green-500' :
                                  course.completionRate >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${course.completionRate}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">{course.completionRate}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                            {status.label}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-2 hover:bg-gray-100 rounded-lg" title="View">
                              <Eye className="w-4 h-4 text-gray-500" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-lg" title="Edit">
                              <Edit className="w-4 h-4 text-gray-500" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-lg" title="Analytics">
                              <BarChart2 className="w-4 h-4 text-gray-500" />
                            </button>
                            <button className="p-2 hover:bg-red-50 rounded-lg" title="Delete">
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredCourses.length === 0 && (
              <div className="p-12 text-center">
                <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-600 mb-2">No courses found</h4>
                <p className="text-gray-400">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </PortalLayout>
    </>
  );
}

export default withAuth(AdminCoursesPage, ['admin']);
