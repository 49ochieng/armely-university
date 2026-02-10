import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { withAuth } from '../../../context/AuthContext';
import PortalLayout from '../../../components/common/PortalLayout';
import { coursesApi } from '../../../utils/api';
import {
  BookOpen,
  Clock,
  Star,
  Users,
  Play,
  Search,
  CheckCircle,
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  duration: string;
  lessons: number;
  instructor: string;
  color: string;
  progress: number;
  enrolled: boolean;
  students: number;
  rating: number;
}

function CoursesPage() {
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

  const categories = ['all', ...new Set(courses.map((c) => c.category))];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || course.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Head>
        <title>Courses | Armely University</title>
      </Head>

      <PortalLayout title="Courses">
        <div className="space-y-6 animate-fade-in">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses..."
                className="input pl-12"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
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

          <p className="text-gray-500">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <Link
                  key={course.id}
                  href={`/learner/courses/${course.id}`}
                  className="card-interactive overflow-hidden group"
                >
                  <div className="h-3" style={{ backgroundColor: course.color }} />

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                        {course.category}
                      </span>
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                        {course.level}
                      </span>
                      {course.enrolled && (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Enrolled
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-armely-navy mb-2 group-hover:text-armely-blue transition-colors line-clamp-2">
                      {course.title}
                    </h3>

                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                      {course.description}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        {course.lessons} lessons
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {course.duration}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm mb-4">
                      <span className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        {course.rating}
                      </span>
                      <span className="flex items-center gap-1 text-gray-500">
                        <Users className="w-4 h-4" />
                        {course.students.toLocaleString()}
                      </span>
                    </div>

                    {course.enrolled ? (
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-500">Progress</span>
                          <span className="font-medium">{course.progress}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${course.progress}%`, backgroundColor: course.color }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center text-armely-blue font-medium">
                        <Play className="w-4 h-4 mr-2" />
                        Start Learning
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {!loading && filteredCourses.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No courses found</h3>
              <p className="text-gray-500">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </PortalLayout>
    </>
  );
}

export default withAuth(CoursesPage, ['learner']);
