const express = require('express');
const router = express.Router();
const auth = require('../auth');
const { authenticate } = require('../middleware/auth');
const telemetry = require('../telemetry');

/**
 * POST /api/auth/login
 * Login with demo credentials
 */
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      error: 'Missing credentials',
      message: 'Please provide username and password',
    });
  }
  
  const result = auth.login(username, password);
  
  if (!result.success) {
    return res.status(401).json({
      success: false,
      error: result.error,
      message: 'Invalid credentials. Please use demo credentials: learner/demo123, instructor/demo123, or admin/demo123',
    });
  }
  
  res.json({
    success: true,
    token: result.token,
    user: result.user,
    message: 'Login successful',
  });
});

/**
 * POST /api/auth/logout
 * Logout (for telemetry purposes)
 */
router.post('/logout', authenticate, (req, res) => {
  telemetry.trackUserActivity(req.user.username, req.user.role, 'logout');
  
  res.json({
    success: true,
    message: 'Logged out successfully',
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
