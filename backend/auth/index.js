const jwt = require('jsonwebtoken');
const config = require('../config');
const telemetry = require('../telemetry');

/**
 * Validate demo credentials and return user info
 */
function validateCredentials(username, password) {
  const user = config.demoUsers[username];
  
  if (!user) {
    return { valid: false, error: 'Invalid username' };
  }
  
  if (user.password !== password) {
    return { valid: false, error: 'Invalid password' };
  }
  
  return { 
    valid: true, 
    user: {
      username: user.username,
      role: user.role,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
    }
  };
}

/**
 * Generate JWT token for authenticated user
 */
function generateToken(user) {
  const payload = {
    username: user.username,
    role: user.role,
    name: user.name,
    email: user.email,
    iat: Math.floor(Date.now() / 1000),
  };
  
  return jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiry });
}

/**
 * Verify JWT token
 */
function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    return { valid: true, user: decoded };
  } catch (error) {
    return { valid: false, error: error.message };
  }
}

/**
 * Login handler
 */
function login(username, password) {
  const validation = validateCredentials(username, password);
  
  if (!validation.valid) {
    telemetry.trackEvent('Login_Failed', { username, reason: validation.error });
    return { success: false, error: validation.error };
  }
  
  const token = generateToken(validation.user);
  
  telemetry.trackEvent('Login_Success', { 
    username, 
    role: validation.user.role 
  });
  
  telemetry.trackUserActivity(username, validation.user.role, 'login');
  
  return {
    success: true,
    token,
    user: validation.user,
  };
}

/**
 * Get user from token
 */
function getUserFromToken(token) {
  const result = verifyToken(token);
  
  if (!result.valid) {
    return null;
  }
  
  return result.user;
}

module.exports = {
  validateCredentials,
  generateToken,
  verifyToken,
  login,
  getUserFromToken,
};
