const express = require('express');
const router = express.Router();
const { authenticate, requireRole } = require('../middleware/auth');
const demoData = require('../data/demoData');
const telemetry = require('../telemetry');

/**
 * GET /api/admin/stats
 * Get platform statistics
 */
router.get('/stats', authenticate, requireRole('admin'), (req, res) => {
  telemetry.trackUserActivity(req.user.username, 'admin', 'view_admin_stats');
  
  res.json({
    success: true,
    stats: demoData.adminStats,
  });
});

/**
 * GET /api/admin/users
 * Get user overview
 */
router.get('/users', authenticate, requireRole('admin'), (req, res) => {
  // Demo user data
  const users = [
    { id: 1, name: 'Demo Learner', role: 'learner', email: 'learner@armely.demo', status: 'active', lastLogin: '2024-01-20T16:45:00Z' },
    { id: 2, name: 'Dr. Demo Instructor', role: 'instructor', email: 'instructor@armely.demo', status: 'active', lastLogin: '2024-01-20T14:30:00Z' },
    { id: 3, name: 'Platform Admin', role: 'admin', email: 'admin@armely.demo', status: 'active', lastLogin: '2024-01-20T18:00:00Z' },
    { id: 4, name: 'Alice Johnson', role: 'learner', email: 'alice@demo.com', status: 'active', lastLogin: '2024-01-19T11:20:00Z' },
    { id: 5, name: 'Bob Williams', role: 'learner', email: 'bob@demo.com', status: 'inactive', lastLogin: '2024-01-10T09:15:00Z' },
  ];
  
  res.json({
    success: true,
    users,
    total: users.length,
    summary: demoData.adminStats.users,
  });
});

/**
 * GET /api/admin/courses
 * Get course analytics
 */
router.get('/courses', authenticate, requireRole('admin'), (req, res) => {
  const courseAnalytics = demoData.courses.map(course => ({
    id: course.id,
    title: course.title,
    category: course.category,
    students: course.students,
    rating: course.rating,
    completionRate: Math.round(Math.random() * 30 + 60), // Demo random completion rate
    avgProgress: Math.round(Math.random() * 40 + 40),
  }));
  
  res.json({
    success: true,
    courses: courseAnalytics,
    summary: demoData.adminStats.courses,
  });
});

/**
 * GET /api/admin/ai-usage
 * Get AI usage statistics
 */
router.get('/ai-usage', authenticate, requireRole('admin'), (req, res) => {
  res.json({
    success: true,
    aiStats: demoData.adminStats.ai,
    breakdown: [
      { type: 'Tutor Requests', count: 8921, percentage: 58.6 },
      { type: 'Project Reviews', count: 3456, percentage: 22.7 },
      { type: 'Content Generation', count: 2857, percentage: 18.7 },
    ],
    trends: [
      { date: '2024-01-14', requests: 1820 },
      { date: '2024-01-15', requests: 2145 },
      { date: '2024-01-16', requests: 1956 },
      { date: '2024-01-17', requests: 2367 },
      { date: '2024-01-18', requests: 2589 },
      { date: '2024-01-19', requests: 1876 },
      { date: '2024-01-20', requests: 2481 },
    ],
  });
});

/**
 * GET /api/admin/system-health
 * Get system health metrics
 */
router.get('/system-health', authenticate, requireRole('admin'), (req, res) => {
  res.json({
    success: true,
    health: {
      overall: 'healthy',
      services: [
        { name: 'API Server', status: 'healthy', uptime: 99.99, latency: 45 },
        { name: 'Database', status: 'healthy', uptime: 99.97, connections: 45 },
        { name: 'AI Service', status: 'healthy', uptime: 99.95, avgLatency: 1250 },
        { name: 'Storage', status: 'healthy', usage: 45.6, capacity: 100 },
        { name: 'CDN', status: 'healthy', requests: 125000, cacheHit: 94.5 },
      ],
      system: demoData.adminStats.system,
    },
  });
});

/**
 * GET /api/admin/activity
 * Get platform activity data
 */
router.get('/activity', authenticate, requireRole('admin'), (req, res) => {
  res.json({
    success: true,
    activity: demoData.adminStats.activity,
    recentEvents: [
      { time: '10 min ago', event: 'New learner registered', user: 'alice@demo.com' },
      { time: '25 min ago', event: 'Project submitted', user: 'learner@armely.demo' },
      { time: '1 hour ago', event: 'Course completed', user: 'bob@demo.com' },
      { time: '2 hours ago', event: 'Quiz passed', user: 'learner@armely.demo' },
    ],
  });
});

module.exports = router;
