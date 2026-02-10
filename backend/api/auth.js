const express = require('express');
const router = express.Router();
const auth = require('../auth');
const { authenticate } = require('../middleware/auth');
const { loginLimiter } = require('../middleware/rateLimiter');
const telemetry = require('../telemetry');

/**
 * POST /api/auth/login
 * Login with credentials (rate limited)
 */
router.post('/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      error: 'Missing credentials',
      message: 'Please provide username and password',
    });
  }
  
  // Get device info for session tracking
  const deviceInfo = {
    userAgent: req.headers['user-agent'],
    ip: req.ip || req.connection.remoteAddress,
  };
  
  const result = await auth.login(username, password, deviceInfo);
  
  if (!result.success) {
    return res.status(401).json({
      success: false,
      error: result.error,
      message: 'Invalid credentials. Please check your username and password.',
    });
  }
  
  res.json({
    success: true,
    token: result.token,
    refreshToken: result.refreshToken,
    user: result.user,
    message: 'Login successful',
  });
});

/**
 * POST /api/auth/logout
 * Logout and destroy session
 */
router.post('/logout', authenticate, (req, res) => {
  const sessionId = req.user.sessionId;
  
  auth.logout(sessionId);
  telemetry.trackUserActivity(req.user.username, req.user.role, 'logout');
  
  res.json({
    success: true,
    message: 'Logged out successfully',
  });
});

/**
 * POST /api/auth/refresh
 * Refresh access token using refresh token
 */
router.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  
  if (!refreshToken) {
    return res.status(400).json({
      success: false,
      error: 'Missing refresh token',
    });
  }
  
  const result = await auth.refreshAccessToken(refreshToken);
  
  if (!result.success) {
    return res.status(401).json({
      success: false,
      error: result.error,
      message: 'Please login again',
    });
  }
  
  res.json({
    success: true,
    token: result.token,
    user: result.user,
  });
});

/**
 * GET /api/auth/me
 * Get current user info
 */
router.get('/me', authenticate, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

/**
 * GET /api/auth/sessions
 * Get all active sessions for current user
 */
router.get('/sessions', authenticate, (req, res) => {
  const sessions = auth.sessionManager.getUserSessions(req.user.username);
  
  res.json({
    success: true,
    sessions,
    total: sessions.length,
  });
});

/**
 * DELETE /api/auth/sessions/:sessionId
 * Destroy a specific session
 */
router.delete('/sessions/:sessionId', authenticate, (req, res) => {
  const { sessionId } = req.params;
  const success = auth.sessionManager.destroySession(sessionId);
  
  if (!success) {
    return res.status(404).json({
      success: false,
      error: 'Session not found',
    });
  }
  
  telemetry.trackEvent('Session_Destroyed', {
    username: req.user.username,
    sessionId,
  });
  
  res.json({
    success: true,
    message: 'Session destroyed',
  });
});

/**
 * DELETE /api/auth/sessions
 * Destroy all sessions for current user (except current)
 */
router.delete('/sessions', authenticate, (req, res) => {
  const currentSessionId = req.user.sessionId;
  const sessions = auth.sessionManager.getUserSessions(req.user.username);
  
  let destroyedCount = 0;
  sessions.forEach(session => {
    if (session.sessionId !== currentSessionId) {
      auth.sessionManager.destroySession(session.sessionId);
      destroyedCount++;
    }
  });
  
  telemetry.trackEvent('All_Sessions_Destroyed', {
    username: req.user.username,
    count: destroyedCount,
  });
  
  res.json({
    success: true,
    message: `Destroyed ${destroyedCount} session(s)`,
    destroyedCount,
  });
});

/**
 * POST /api/auth/verify
 * Verify token validity
 */
router.post('/verify', (req, res) => {
  const { token } = req.body;
  
  if (!token) {
    return res.status(400).json({
      valid: false,
      error: 'No token provided',
    });
  }
  
  const result = auth.verifyToken(token);
  
  res.json({
    valid: result.valid,
    user: result.user || null,
    error: result.error || null,
  });
});

module.exports = router;
