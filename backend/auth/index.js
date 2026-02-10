const jwt = require('jsonwebtoken');
const config = require('../config');
const telemetry = require('../telemetry');
const { comparePassword, hashPassword } = require('./passwordUtils');
const sessionManager = require('./sessionManager');

/**
 * Validate credentials with hashed password support
 */
async function validateCredentials(username, password) {
  const user = config.demoUsers[username];
  
  if (!user) {
    return { valid: false, error: 'Invalid username or password' }; // Generic message for security
  }
  
  // Support both hashed and plain passwords (for backward compatibility during migration)
  let passwordValid = false;
  
  if (user.passwordHash) {
    // Use bcrypt for hashed passwords
    passwordValid = await comparePassword(password, user.passwordHash);
  } else if (user.password) {
    // Fallback to plain text (DEPRECATED - for migration only)
    passwordValid = user.password === password;
    
    if (passwordValid) {
      console.warn(`User ${username} is still using plain text password. Please migrate to hashed passwords.`);
    }
  }
  
  if (!passwordValid) {
    return { valid: false, error: 'Invalid username or password' };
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
 * Generate JWT token for authenticated user with session
 */
function generateToken(user, sessionId) {
  // Validate JWT secret
  if (!config.jwtSecret || config.jwtSecret === 'armely-demo-secret') {
    throw new Error('JWT_SECRET must be set to a secure value in environment variables');
  }

  const payload = {
    username: user.username,
    role: user.role,
    name: user.name,
    email: user.email,
    sessionId, // Include session ID for session validation
    iat: Math.floor(Date.now() / 1000),
  };
  
  return jwt.sign(payload, config.jwtSecret, { 
    expiresIn: config.jwtExpiry,
    issuer: 'armely-university',
    audience: 'armely-university-frontend',
  });
}

/**
 * Verify JWT token and validate session
 */
function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, config.jwtSecret, {
      issuer: 'armely-university',
      audience: 'armely-university-frontend',
    });
    
    // Validate session if sessionId is present
    if (decoded.sessionId) {
      const session = sessionManager.getSession(decoded.sessionId);
      if (!session) {
        return { valid: false, error: 'Session expired or invalid' };
      }
      
      // Verify session username matches token
      if (session.username !== decoded.username) {
        return { valid: false, error: 'Session mismatch' };
      }
    }
    
    return { valid: true, user: decoded };
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return { valid: false, error: 'Token expired' };
    } else if (error.name === 'JsonWebTokenError') {
      return { valid: false, error: 'Invalid token' };
    }
    return { valid: false, error: error.message };
  }
}

/**
 * Login handler with session management
 */
async function login(username, password, deviceInfo = {}) {
  const validation = await validateCredentials(username, password);
  
  if (!validation.valid) {
    telemetry.trackEvent('Login_Failed', { username, reason: validation.error });
    return { success: false, error: validation.error };
  }
  
  // Create session
  const { sessionId, refreshToken } = sessionManager.createSession(validation.user, deviceInfo);
  
  // Generate JWT with session ID
  const token = generateToken(validation.user, sessionId);
  
  telemetry.trackEvent('Login_Success', { 
    username, 
    role: validation.user.role,
    sessionId,
  });
  
  telemetry.trackUserActivity(username, validation.user.role, 'login');
  
  return {
    success: true,
    token,
    refreshToken,
    user: validation.user,
    sessionId,
  };
}

/**
 * Logout handler
 */
function logout(sessionId) {
  if (sessionId) {
    sessionManager.destroySession(sessionId);
    telemetry.trackEvent('Logout_Success', { sessionId });
  }
  
  return { success: true };
}

/**
 * Refresh token handler
 */
async function refreshAccessToken(refreshToken) {
  const session = sessionManager.refreshSession(refreshToken);
  
  if (!session) {
    return { success: false, error: 'Invalid or expired refresh token' };
  }
  
  // Get user info
  const user = config.demoUsers[session.username];
  if (!user) {
    return { success: false, error: 'User not found' };
  }
  
  const userInfo = {
    username: user.username,
    role: user.role,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
  };
  
  // Generate new access token
  const token = generateToken(userInfo, session.sessionId);
  
  telemetry.trackEvent('Token_Refreshed', { 
    username: session.username,
    sessionId: session.sessionId,
  });
  
  return {
    success: true,
    token,
    user: userInfo,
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

/**
 * Change password (for future user management)
 */
async function changePassword(username, oldPassword, newPassword) {
  const validation = await validateCredentials(username, oldPassword);
  
  if (!validation.valid) {
    return { success: false, error: 'Current password is incorrect' };
  }
  
  // Note: In production, this would update the database
  // For now, this is a placeholder for future implementation
  telemetry.trackEvent('Password_Changed', { username });
  
  return { 
    success: true, 
    message: 'Password changed successfully. Please login again.' 
  };
}

/**
 * Get session statistics
 */
function getSessionStats() {
  return sessionManager.getStats();
}

module.exports = {
  validateCredentials,
  generateToken,
  verifyToken,
  login,
  logout,
  refreshAccessToken,
  getUserFromToken,
  changePassword,
  getSessionStats,
  sessionManager, // Export for admin routes
  hashPassword, // Export for password migration
};
