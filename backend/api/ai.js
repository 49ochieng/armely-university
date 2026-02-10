const express = require('express');
const router = express.Router();
const { authenticate, requireRole } = require('../middleware/auth');
const ai = require('../ai');
const telemetry = require('../telemetry');

/**
 * POST /api/ai/tutor
 * AI Tutor for learners
 */
router.post('/tutor', authenticate, requireRole('learner'), async (req, res) => {
  const { message, courseId, lessonId, history } = req.body;
  
  if (!message) {
    return res.status(400).json({
      success: false,
      error: 'Message is required',
    });
  }
  
  try {
    const result = await ai.tutorChat(message, {
      course: courseId,
      lesson: lessonId,
      history: history || [],
    });
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: result.error || 'AI service error',
      });
    }
    
    telemetry.trackUserActivity(req.user.username, 'learner', 'ai_tutor_chat');
    
    res.json({
      success: true,
      response: result.content,
      usage: result.usage,
    });
  } catch (error) {
    telemetry.trackException(error, { endpoint: '/ai/tutor' });
    res.status(500).json({
      success: false,
      error: 'Failed to get AI response',
    });
  }
});

/**
 * POST /api/ai/review-project
 * AI Project Reviewer
 */
router.post('/review-project', authenticate, async (req, res) => {
  const { content, projectType } = req.body;
  
  if (!content) {
    return res.status(400).json({
      success: false,
      error: 'Project content is required',
    });
  }
  
  try {
    const result = await ai.reviewProject(content, projectType);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: result.error || 'AI service error',
      });
    }
    
    telemetry.trackUserActivity(req.user.username, req.user.role, 'ai_project_review');
    
    res.json({
      success: true,
      review: result.content,
      usage: result.usage,
    });
  } catch (error) {
    telemetry.trackException(error, { endpoint: '/ai/review-project' });
    res.status(500).json({
      success: false,
      error: 'Failed to review project',
    });
  }
});

/**
 * POST /api/ai/generate-content
 * AI Content Generator for instructors
 */
router.post('/generate-content', authenticate, requireRole('instructor', 'admin'), async (req, res) => {
  const { request, contentType } = req.body;
  
  if (!request) {
    return res.status(400).json({
      success: false,
      error: 'Content request is required',
    });
  }
  
  const validTypes = ['lesson', 'quiz', 'assessment', 'summary'];
  if (contentType && !validTypes.includes(contentType)) {
    return res.status(400).json({
      success: false,
      error: `Invalid content type. Valid types: ${validTypes.join(', ')}`,
    });
  }
  
  try {
    const result = await ai.generateContent(request, contentType || 'lesson');
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: result.error || 'AI service error',
      });
    }
    
    telemetry.trackUserActivity(req.user.username, req.user.role, `ai_generate_${contentType || 'content'}`);
    
    res.json({
      success: true,
      content: result.content,
      contentType: contentType || 'lesson',
      usage: result.usage,
    });
  } catch (error) {
    telemetry.trackException(error, { endpoint: '/ai/generate-content' });
    res.status(500).json({
      success: false,
      error: 'Failed to generate content',
    });
  }
});

/**
 * POST /api/ai/analyze-metrics
 * AI Analytics for admins
 */
router.post('/analyze-metrics', authenticate, requireRole('admin'), async (req, res) => {
  const { metrics, analysisType } = req.body;
  
  if (!metrics) {
    return res.status(400).json({
      success: false,
      error: 'Metrics data is required',
    });
  }
  
  try {
    const result = await ai.analyzeMetrics(metrics, analysisType || 'overview');
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: result.error || 'AI service error',
      });
    }
    
    telemetry.trackUserActivity(req.user.username, 'admin', 'ai_analyze_metrics');
    
    res.json({
      success: true,
      analysis: result.content,
      analysisType: analysisType || 'overview',
      usage: result.usage,
    });
  } catch (error) {
    telemetry.trackException(error, { endpoint: '/ai/analyze-metrics' });
    res.status(500).json({
      success: false,
      error: 'Failed to analyze metrics',
    });
  }
});

/**
 * POST /api/ai/chat
 * General AI chat (role-aware)
 */
router.post('/chat', authenticate, async (req, res) => {
  const { message, history } = req.body;
  
  if (!message) {
    return res.status(400).json({
      success: false,
      error: 'Message is required',
    });
  }
  
  try {
    const result = await ai.chat(req.user.role, message, { history });
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: result.error || 'AI service error',
      });
    }
    
    telemetry.trackUserActivity(req.user.username, req.user.role, 'ai_chat');
    
    res.json({
      success: true,
      response: result.content,
      usage: result.usage,
    });
  } catch (error) {
    telemetry.trackException(error, { endpoint: '/ai/chat' });
    res.status(500).json({
      success: false,
      error: 'Failed to get AI response',
    });
  }
});

module.exports = router;
