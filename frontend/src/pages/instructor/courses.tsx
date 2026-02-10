import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useAuth, withAuth } from '../../context/AuthContext';
import PortalLayout from '../../components/common/PortalLayout';
import { coursesApi } from '../../utils/api';
import {
  BookOpen,
  Users,
  Clock,
  TrendingUp,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Eye,
  BarChart2,
  CheckCircle,
  Cloud,
  Database,
  Brain,
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  category: 'Cloud' | 'Data' | 'AI';
  level: string;
  enrolled: number;
  lessons: number;
  completionRate: number;
  rating: number;
  color: string;
  isPublished: boolean;
}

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

function InstructorCoursesPage() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await coursesApi.getAll();
        setCourses(response.courses || []);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || course.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const stats = [
    { label: 'Total Courses', value: courses.length, icon: BookOpen, color: 'text-blue-500', bgColor: 'bg-blue-50' },
    { label: 'Total Enrolled', value: courses.reduce((acc, c) => acc + (c.enrolled || 0), 0).toLocaleString(), icon: Users, color: 'text-green-500', bgColor: 'bg-green-50' },
    { label: 'Avg. Completion', value: `${Math.round(courses.reduce((acc, c) => acc + (c.completionRate || 0), 0) / (courses.length || 1))}%`, icon: TrendingUp, color: 'text-purple-500', bgColor: 'bg-purple-50' },
    { label: 'Published', value: courses.filter(c => c.isPublished !== false).length, icon: CheckCircle, color: 'text-orange-500', bgColor: 'bg-orange-50' },
  ];

  return (
    <>
      <Head>
        <title>Manage Courses | Armely University</title>
      </Head>

      <PortalLayout title="Course Management">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-display font-bold text-armely-navy">Your Courses</h2>
                <p className="text-gray-500 text-sm">Manage and monitor your course content</p>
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
              <div className="flex flex-col sm:flex-row gap-4">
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
                <div className="flex gap-2">
                  {['all', 'Cloud', 'Data', 'AI'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        categoryFilter === cat
                          ? 'bg-armely-blue text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {cat === 'all' ? 'All' : cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => {
                const CategoryIcon = categoryIcons[course.category] || BookOpen;
                const gradientColor = categoryColors[course.category] || 'from-gray-500 to-gray-600';
                return (
                  <div key={course.id} className="card overflow-hidden group hover:shadow-lg transition-all">
                    <div className={`h-32 bg-gradient-to-br ${gradientColor} p-6 relative`}>
                      <CategoryIcon className="w-10 h-10 text-white/30 absolute bottom-4 right-4" />
                      <span className="inline-block px-2 py-1 bg-white/20 rounded text-white text-xs font-medium">
                        {course.category}
                      </span>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30">
                          <MoreVertical className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-armely-navy mb-2 line-clamp-1">{course.title}</h3>
                      <p className="text-sm text-gray-500 mb-4 line-clamp-2">{course.description}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {course.enrolled || 0} students
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          {course.lessons || 0} lessons
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 btn-secondary py-2 text-sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </button>
                        <button className="flex-1 btn-primary py-2 text-sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredCourses.length === 0 && (
              <div className="card p-12 text-center">
                <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-600 mb-2">No courses found</h4>
                <p className="text-gray-400">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        )}
      </PortalLayout>
    </>
  );
}

export default withAuth(InstructorCoursesPage, ['instructor']);
