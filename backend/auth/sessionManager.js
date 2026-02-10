const { generateSecureToken } = require('./passwordUtils');

/**
 * In-memory session store (in production, use Redis or database)
 */
class SessionManager {
  constructor() {
    this.sessions = new Map();
    this.refreshTokens = new Map();
    
    // Cleanup expired sessions every hour
    setInterval(() => this.cleanupExpiredSessions(), 60 * 60 * 1000);
  }

  /**
   * Create a new session
   */
  createSession(user, deviceInfo = {}) {
    const sessionId = generateSecureToken(32);
    const refreshToken = generateSecureToken(48);
    
    const session = {
      sessionId,
      refreshToken,
      username: user.username,
      role: user.role,
      deviceInfo,
      createdAt: new Date(),
      lastActivity: new Date(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24h
    };

    this.sessions.set(sessionId, session);
    this.refreshTokens.set(refreshToken, sessionId);

    return { sessionId, refreshToken };
  }

  /**
   * Get session by ID
   */
  getSession(sessionId) {
    const session = this.sessions.get(sessionId);
    
    if (!session) {
      return null;
    }

    // Check if expired
    if (new Date() > session.expiresAt) {
      this.destroySession(sessionId);
      return null;
    }

    // Update last activity
    session.lastActivity = new Date();
    return session;
  }

  /**
   * Refresh session using refresh token
   */
  refreshSession(refreshToken) {
    const sessionId = this.refreshTokens.get(refreshToken);
    
    if (!sessionId) {
      return null;
    }

    const session = this.getSession(sessionId);
    
    if (!session) {
      this.refreshTokens.delete(refreshToken);
      return null;
    }

    // Extend session
    session.expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    session.lastActivity = new Date();

    return session;
  }

  /**
   * Destroy a session
   */
  destroySession(sessionId) {
    const session = this.sessions.get(sessionId);
    
    if (session) {
      this.refreshTokens.delete(session.refreshToken);
      this.sessions.delete(sessionId);
      return true;
    }

    return false;
  }

  /**
   * Destroy all sessions for a user
   */
  destroyUserSessions(username) {
    let count = 0;
    
    for (const [sessionId, session] of this.sessions.entries()) {
      if (session.username === username) {
        this.destroySession(sessionId);
        count++;
      }
    }

    return count;
  }

  /**
   * Get all sessions for a user
   */
  getUserSessions(username) {
    const userSessions = [];
    
    for (const session of this.sessions.values()) {
      if (session.username === username) {
        userSessions.push({
          sessionId: session.sessionId,
          createdAt: session.createdAt,
          lastActivity: session.lastActivity,
          expiresAt: session.expiresAt,
          deviceInfo: session.deviceInfo,
        });
      }
    }

    return userSessions;
  }

  /**
   * Cleanup expired sessions
   */
  cleanupExpiredSessions() {
    const now = new Date();
    let cleanedCount = 0;

    for (const [sessionId, session] of this.sessions.entries()) {
      if (now > session.expiresAt) {
        this.destroySession(sessionId);
        cleanedCount++;
      }
    }

    if (cleanedCount > 0) {
      console.log(`Cleaned up ${cleanedCount} expired sessions`);
    }

    return cleanedCount;
  }

  /**
   * Get session statistics
   */
  getStats() {
    return {
      activeSessions: this.sessions.size,
      activeRefreshTokens: this.refreshTokens.size,
    };
  }
}

// Singleton instance
const sessionManager = new SessionManager();

module.exports = sessionManager;
