const express = require('express');
const router = express.Router();
const { authenticate, requireRole } = require('../middleware/auth');
const demoData = require('../data/demoData');
const telemetry = require('../telemetry');

/**
 * GET /api/progress
 * Get progress for current learner
 */
router.get('/', authenticate, requireRole('learner'), (req, res) => {
  const progress = demoData.learnerProgress[req.user.username] || {
    totalCourses: 0,
    completedCourses: 0,
    inProgressCourses: 0,
    totalLessons: 0,
    completedLessons: 0,
    totalHours: 0,
    completedHours: 0,
    streak: 0,
    badges: [],
    weeklyActivity: [],
  };
  
  telemetry.trackUserActivity(req.user.username, 'learner', 'view_progress');
  
  res.json({
    success: true,
    progress,
  });
});

/**
 * GET /api/progress/courses
 * Get course-specific progress
 */
router.get('/courses', authenticate, requireRole('learner'), (req, res) => {
  const enrolledCourses = demoData.courses
    .filter(c => c.enrolled)
    .map(course => {
      const lessons = demoData.getCourseLessons(course.id);
      const completedLessons = lessons.filter(l => l.completed).length;
      
      return {
        courseId: course.id,
        courseTitle: course.title,
        category: course.category,
        progress: Math.round((completedLessons / lessons.length) * 100),
        completedLessons,
        totalLessons: lessons.length,
        lastAccessed: course.lastAccessed || null,
      };
    });
  
  res.json({
    success: true,
    courses: enrolledCourses,
  });
});

/**
 * GET /api/progress/activity
 * Get activity history
 */
router.get('/activity', authenticate, requireRole('learner'), (req, res) => {
  const progress = demoData.learnerProgress[req.user.username];
  
  const activity = {
    weeklyActivity: progress?.weeklyActivity || [],
    streak: progress?.streak || 0,
    lastActivity: progress?.lastActivity || null,
    recentAchievements: progress?.badges?.slice(-3) || [],
  };
  
  res.json({
    success: true,
    activity,
  });
});

/**
 * GET /api/progress/leaderboard
 * Get learning leaderboard (demo data)
 */
router.get('/leaderboard', authenticate, (req, res) => {
  // Demo leaderboard data
  const leaderboard = [
    { rank: 1, name: 'Alex Thompson', points: 2450, badge: 'Gold' },
    { rank: 2, name: 'Demo Learner', points: 1890, badge: 'Silver' },
    { rank: 3, name: 'Maria Garcia', points: 1750, badge: 'Silver' },
    { rank: 4, name: 'John Smith', points: 1620, badge: 'Bronze' },
    { rank: 5, name: 'Emily Chen', points: 1540, badge: 'Bronze' },
  ];
  
  res.json({
    success: true,
    leaderboard,
  });
});

/**
 * POST /api/progress/update
 * Update progress (for tracking)
 */
router.post('/update', authenticate, requireRole('learner'), (req, res) => {
  const { courseId, lessonId, action, duration } = req.body;
  
  telemetry.trackEvent('Progress_Update', {
    username: req.user.username,
    courseId,
    lessonId,
    action,
    duration,
  });
  
  res.json({
    success: true,
    message: 'Progress updated',
  });
});

module.exports = router;
