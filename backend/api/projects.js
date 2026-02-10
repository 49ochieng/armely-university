const express = require('express');
const router = express.Router();
const { authenticate, requireRole } = require('../middleware/auth');
const demoData = require('../data/demoData');
const telemetry = require('../telemetry');

/**
 * GET /api/projects
 * Get projects based on role
 */
router.get('/', authenticate, (req, res) => {
  let projects;
  
  if (req.user.role === 'learner') {
    // Learners see their own projects
    projects = demoData.getProjectsByUser(req.user.username);
  } else {
    // Instructors and admins see all projects
    projects = demoData.projects;
  }
  
  telemetry.trackUserActivity(req.user.username, req.user.role, 'view_projects');
  
  res.json({
    success: true,
    projects,
    total: projects.length,
  });
});

/**
 * GET /api/projects/pending
 * Get pending projects for review (instructors/admins)
 */
router.get('/pending', authenticate, requireRole('instructor', 'admin'), (req, res) => {
  const pendingProjects = demoData.projects.filter(p => p.status === 'pending');
  
  res.json({
    success: true,
    projects: pendingProjects,
    total: pendingProjects.length,
  });
});

/**
 * GET /api/projects/:id
 * Get single project details
 */
router.get('/:id', authenticate, (req, res) => {
  const project = demoData.getProjectById(req.params.id);
  
  if (!project) {
    return res.status(404).json({
      success: false,
      error: 'Project not found',
    });
  }
  
  // Learners can only see their own projects
  if (req.user.role === 'learner' && project.submittedBy !== req.user.username) {
    return res.status(403).json({
      success: false,
      error: 'Access denied',
    });
  }
  
  telemetry.trackUserActivity(req.user.username, req.user.role, `view_project_${req.params.id}`);
  
  res.json({
    success: true,
    project,
  });
});

/**
 * POST /api/projects
 * Submit a new project
 */
router.post('/', authenticate, requireRole('learner'), (req, res) => {
  const { title, courseId, content } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({
      success: false,
      error: 'Title and content are required',
    });
  }
  
  // In demo mode, we just acknowledge the submission
  const newProject = {
    id: `proj-${Date.now()}`,
    title,
    courseId,
    submittedBy: req.user.username,
    submittedAt: new Date().toISOString(),
    status: 'pending',
    grade: null,
    content,
    feedback: null,
  };
  
  telemetry.trackUserActivity(req.user.username, 'learner', 'submit_project');
  
  res.status(201).json({
    success: true,
    message: 'Project submitted successfully',
    project: newProject,
  });
});

/**
 * POST /api/projects/:id/review
 * Submit review for a project (instructors/admins)
 */
router.post('/:id/review', authenticate, requireRole('instructor', 'admin'), (req, res) => {
  const project = demoData.getProjectById(req.params.id);
  
  if (!project) {
    return res.status(404).json({
      success: false,
      error: 'Project not found',
    });
  }
  
  const { grade, feedback } = req.body;
  
  if (!grade || !feedback) {
    return res.status(400).json({
      success: false,
      error: 'Grade and feedback are required',
    });
  }
  
  // In demo mode, we acknowledge the review
  telemetry.trackUserActivity(req.user.username, req.user.role, `review_project_${req.params.id}`);
  
  res.json({
    success: true,
    message: 'Project reviewed successfully',
    review: {
      projectId: req.params.id,
      grade,
      feedback,
      reviewedBy: req.user.username,
      reviewedAt: new Date().toISOString(),
    },
  });
});

module.exports = router;
