const express = require('express');
const router = express.Router();
const { authenticate, requireRole, optionalAuth } = require('../middleware/auth');
const demoData = require('../data/demoData');
const telemetry = require('../telemetry');

/**
 * GET /api/courses
 * Get all courses (public)
 */
router.get('/', optionalAuth, (req, res) => {
  const courses = demoData.courses.map(course => ({
    ...course,
    // Only show progress for authenticated users
    progress: req.user ? course.progress : undefined,
    enrolled: req.user ? course.enrolled : undefined,
  }));
  
  res.json({
    success: true,
    courses,
    total: courses.length,
  });
});

/**
 * GET /api/courses/enrolled
 * Get enrolled courses for current user
 */
router.get('/enrolled', authenticate, (req, res) => {
  const enrolledCourses = demoData.courses.filter(c => c.enrolled);
  
  telemetry.trackUserActivity(req.user.username, req.user.role, 'view_enrolled_courses');
  
  res.json({
    success: true,
    courses: enrolledCourses,
    total: enrolledCourses.length,
  });
});

/**
 * GET /api/courses/categories
 * Get course categories
 */
router.get('/categories', (req, res) => {
  const categories = [...new Set(demoData.courses.map(c => c.category))];
  
  const categoryStats = categories.map(cat => ({
    name: cat,
    count: demoData.courses.filter(c => c.category === cat).length,
  }));
  
  res.json({
    success: true,
    categories: categoryStats,
  });
});

/**
 * GET /api/courses/:id
 * Get single course details
 */
router.get('/:id', optionalAuth, (req, res) => {
  const course = demoData.getCourse(req.params.id);
  
  if (!course) {
    return res.status(404).json({
      success: false,
      error: 'Course not found',
    });
  }
  
  if (req.user) {
    telemetry.trackUserActivity(req.user.username, req.user.role, `view_course_${req.params.id}`);
  }
  
  res.json({
    success: true,
    course: {
      ...course,
      progress: req.user ? course.progress : undefined,
      enrolled: req.user ? course.enrolled : undefined,
    },
  });
});

/**
 * GET /api/courses/:id/lessons
 * Get lessons for a course
 */
router.get('/:id/lessons', authenticate, (req, res) => {
  const course = demoData.getCourse(req.params.id);
  
  if (!course) {
    return res.status(404).json({
      success: false,
      error: 'Course not found',
    });
  }
  
  const lessons = demoData.getCourseLessons(req.params.id);
  
  telemetry.trackUserActivity(req.user.username, req.user.role, `view_lessons_${req.params.id}`);
  
  res.json({
    success: true,
    courseId: req.params.id,
    courseName: course.title,
    lessons,
    total: lessons.length,
    completedCount: lessons.filter(l => l.completed).length,
  });
});

/**
 * GET /api/courses/:courseId/lessons/:lessonId
 * Get single lesson details
 */
router.get('/:courseId/lessons/:lessonId', authenticate, (req, res) => {
  const { courseId, lessonId } = req.params;
  
  const course = demoData.getCourse(courseId);
  if (!course) {
    return res.status(404).json({
      success: false,
      error: 'Course not found',
    });
  }
  
  const lesson = demoData.getLesson(courseId, lessonId);
  if (!lesson) {
    return res.status(404).json({
      success: false,
      error: 'Lesson not found',
    });
  }
  
  const allLessons = demoData.getCourseLessons(courseId);
  const currentIndex = allLessons.findIndex(l => l.id === lessonId);
  
  telemetry.trackUserActivity(req.user.username, req.user.role, `view_lesson_${courseId}_${lessonId}`);
  
  res.json({
    success: true,
    course: {
      id: course.id,
      title: course.title,
    },
    lesson,
    navigation: {
      previous: currentIndex > 0 ? allLessons[currentIndex - 1].id : null,
      next: currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1].id : null,
      current: currentIndex + 1,
      total: allLessons.length,
    },
  });
});

/**
 * POST /api/courses/:courseId/lessons/:lessonId/complete
 * Mark a lesson as complete
 */
router.post('/:courseId/lessons/:lessonId/complete', authenticate, requireRole('learner'), (req, res) => {
  const { courseId, lessonId } = req.params;
  
  const lesson = demoData.getLesson(courseId, lessonId);
  if (!lesson) {
    return res.status(404).json({
      success: false,
      error: 'Lesson not found',
    });
  }
  
  // In demo mode, we just acknowledge the completion
  telemetry.trackUserActivity(req.user.username, 'learner', `complete_lesson_${courseId}_${lessonId}`);
  
  res.json({
    success: true,
    message: 'Lesson marked as complete',
    lessonId,
  });
});

/**
 * POST /api/courses/:id/enroll
 * Enroll in a course (demo mode)
 */
router.post('/:id/enroll', authenticate, requireRole('learner'), (req, res) => {
  const course = demoData.getCourse(req.params.id);
  
  if (!course) {
    return res.status(404).json({
      success: false,
      error: 'Course not found',
    });
  }
  
  telemetry.trackUserActivity(req.user.username, 'learner', `enroll_${req.params.id}`);
  
  res.json({
    success: true,
    message: `Successfully enrolled in ${course.title}`,
    courseId: course.id,
  });
});

module.exports = router;
