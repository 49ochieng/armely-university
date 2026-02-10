import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth, withAuth } from '../../../context/AuthContext';
import PortalLayout from '../../../components/common/PortalLayout';
import { coursesApi } from '../../../utils/api';
import {
  BookOpen,
  Clock,
  Star,
  Users,
  Play,
  CheckCircle,
  Lock,
  ArrowLeft,
  FileText,
  Video,
  Code,
  HelpCircle,
  User,
  Award,
  TrendingUp,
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

interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: 'video' | 'lab' | 'quiz' | 'reading';
  completed: boolean;
  order: number;
}

const lessonTypeIcons = {
  video: Video,
  lab: Code,
  quiz: HelpCircle,
  reading: FileText,
};

const lessonTypeColors = {
  video: 'bg-blue-100 text-blue-600',
  lab: 'bg-purple-100 text-purple-600',
  quiz: 'bg-orange-100 text-orange-600',
  reading: 'bg-green-100 text-green-600',
};

function CourseDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const [courseRes, lessonsRes] = await Promise.all([
          coursesApi.getById(id as string),
          coursesApi.getLessons(id as string).catch(() => ({ lessons: [] })),
        ]);
        
        if (courseRes.success) {
          setCourse(courseRes.course);
        }
        setLessons(lessonsRes.lessons || []);
      } catch (error) {
        console.error('Error fetching course:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleEnroll = async () => {
    if (!course) return;
    setEnrolling(true);
    try {
      await coursesApi.enroll(course.id);
      setCourse({ ...course, enrolled: true, progress: 0 });
    } catch (error) {
      console.error('Error enrolling:', error);
    } finally {
      setEnrolling(false);
    }
  };

  const completedLessons = lessons.filter((l) => l.completed).length;
  const progressPercentage = lessons.length > 0 ? Math.round((completedLessons / lessons.length) * 100) : 0;

  if (loading) {
    return (
      <>
        <Head>
          <title>Loading... | Armely University</title>
        </Head>
        <PortalLayout title="Course Details">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-armely-blue border-t-transparent" />
          </div>
        </PortalLayout>
      </>
    );
  }

  if (!course) {
    return (
      <>
        <Head>
          <title>Course Not Found | Armely University</title>
        </Head>
        <PortalLayout title="Course Not Found">
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Course not found</h3>
            <p className="text-gray-500 mb-6">The course you're looking for doesn't exist.</p>
            <Link href="/learner/courses" className="btn-primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Courses
            </Link>
          </div>
        </PortalLayout>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{course.title} | Armely University</title>
      </Head>

      <PortalLayout title="Course Details">
        <div className="space-y-6 animate-fade-in">
          {/* Back Button */}
          <Link href="/learner/courses" className="inline-flex items-center text-gray-600 hover:text-armely-blue transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Courses
          </Link>

          {/* Course Header */}
          <div className="card overflow-hidden">
            <div className="h-3" style={{ backgroundColor: course.color }} />
            <div className="p-6 lg:p-8">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className="px-3 py-1 text-sm font-medium rounded-full" style={{ backgroundColor: `${course.color}20`, color: course.color }}>
                      {course.category}
                    </span>
                    <span className="px-3 py-1 text-sm font-medium rounded-full bg-gray-100 text-gray-600">
                      {course.level}
                    </span>
                    {course.enrolled && (
                      <span className="px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-700 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        Enrolled
                      </span>
                    )}
                  </div>

                  <h1 className="text-2xl lg:text-3xl font-display font-bold text-armely-navy mb-4">
                    {course.title}
                  </h1>

                  <p className="text-gray-600 mb-6">{course.description}</p>

                  <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                    <span className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      {course.instructor}
                    </span>
                    <span className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5" />
                      {course.lessons} lessons
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-2 text-yellow-500">
                      <Star className="w-5 h-5 fill-current" />
                      {course.rating}
                    </span>
                    <span className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      {course.students?.toLocaleString()} students
                    </span>
                  </div>
                </div>

                <div className="lg:w-72 space-y-4">
                  {course.enrolled ? (
                    <>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-600">Your Progress</span>
                          <span className="text-sm font-bold text-armely-navy">{progressPercentage}%</span>
                        </div>
                        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{ width: `${progressPercentage}%`, backgroundColor: course.color }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          {completedLessons} of {lessons.length} lessons completed
                        </p>
                      </div>
                      {lessons.length > 0 && (
                        <Link
                          href={`/learner/courses/${course.id}/lessons/${lessons.find(l => !l.completed)?.id || lessons[0].id}`}
                          className="btn-primary w-full justify-center"
                        >
                          <Play className="w-5 h-5 mr-2" />
                          {completedLessons === 0 ? 'Start Learning' : 'Continue Learning'}
                        </Link>
                      )}
                    </>
                  ) : (
                    <button
                      onClick={handleEnroll}
                      disabled={enrolling}
                      className="btn-primary w-full justify-center"
                    >
                      {enrolling ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                      ) : (
                        <Award className="w-5 h-5 mr-2" />
                      )}
                      Enroll Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Lessons List */}
          <div className="card">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-armely-navy">Course Content</h2>
                <span className="text-sm text-gray-500">
                  {lessons.length} lessons • {completedLessons} completed
                </span>
              </div>
            </div>
            <div className="divide-y divide-gray-100">
              {lessons.length === 0 ? (
                <div className="p-12 text-center">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-600 mb-2">No lessons yet</h4>
                  <p className="text-gray-400">Course content is being prepared</p>
                </div>
              ) : (
                lessons.map((lesson, index) => {
                  const LessonIcon = lessonTypeIcons[lesson.type] || FileText;
                  const iconColor = lessonTypeColors[lesson.type] || 'bg-gray-100 text-gray-600';
                  const isLocked = !course.enrolled && index > 0;

                  return (
                    <div
                      key={lesson.id}
                      className={`p-4 lg:p-5 ${isLocked ? 'opacity-60' : 'hover:bg-gray-50'} transition-colors`}
                    >
                      {course.enrolled && !isLocked ? (
                        <Link
                          href={`/learner/courses/${course.id}/lessons/${lesson.id}`}
                          className="flex items-center gap-4"
                        >
                          <div className={`w-10 h-10 rounded-lg ${iconColor} flex items-center justify-center flex-shrink-0`}>
                            {lesson.completed ? (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            ) : (
                              <LessonIcon className="w-5 h-5" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-400">Lesson {lesson.order}</span>
                              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 capitalize">
                                {lesson.type}
                              </span>
                            </div>
                            <h4 className="font-medium text-armely-navy truncate">{lesson.title}</h4>
                            <p className="text-sm text-gray-500 truncate">{lesson.description}</p>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {lesson.duration}
                            </span>
                            {lesson.completed && (
                              <span className="text-green-500 font-medium">Completed</span>
                            )}
                          </div>
                        </Link>
                      ) : (
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg ${iconColor} flex items-center justify-center flex-shrink-0`}>
                            {isLocked ? <Lock className="w-5 h-5 text-gray-400" /> : <LessonIcon className="w-5 h-5" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-400">Lesson {lesson.order}</span>
                              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 capitalize">
                                {lesson.type}
                              </span>
                            </div>
                            <h4 className="font-medium text-armely-navy truncate">{lesson.title}</h4>
                            <p className="text-sm text-gray-500 truncate">{lesson.description}</p>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {lesson.duration}
                            </span>
                            {isLocked && (
                              <span className="text-gray-400">Enroll to unlock</span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </PortalLayout>
    </>
  );
}

export default withAuth(CourseDetailPage, ['learner']);
