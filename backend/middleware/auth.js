const auth = require('../auth');
const telemetry = require('../telemetry');

/**
 * Authentication middleware - validates JWT token
 */
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ 
      error: 'No authorization header',
      message: 'Please provide a valid authentication token'
    });
  }
  
  const parts = authHeader.split(' ');
  
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ 
      error: 'Invalid authorization format',
      message: 'Use Bearer token format'
    });
  }
  
  const token = parts[1];
  const user = auth.getUserFromToken(token);
  
  if (!user) {
    return res.status(401).json({ 
      error: 'Invalid or expired token',
      message: 'Please login again'
    });
  }
  
  req.user = user;
  next();
}

/**
 * Role-based access control middleware
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        error: 'Not authenticated',
        message: 'Please login first'
      });
    }
    
    if (!roles.includes(req.user.role)) {
      telemetry.trackEvent('Access_Denied', {
        username: req.user.username,
        role: req.user.role,
        requiredRoles: roles.join(','),
        path: req.path,
      });
      
      return res.status(403).json({ 
        error: 'Access denied',
        message: `This action requires one of these roles: ${roles.join(', ')}`
      });
    }
    
    next();
  };
}

/**
 * Optional authentication - doesn't fail if no token
 */
function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  
  if (authHeader) {
    const parts = authHeader.split(' ');
    if (parts.length === 2 && parts[0] === 'Bearer') {
      const user = auth.getUserFromToken(parts[1]);
      if (user) {
        req.user = user;
      }
    }
  }
  
  next();
}

module.exports = {
  authenticate,
  requireRole,
  optionalAuth,
};
