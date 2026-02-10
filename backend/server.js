require('dotenv').config({ path: '../.env' });

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const config = require('./config');
const telemetry = require('./telemetry');
const { apiLimiter } = require('./middleware/rateLimiter');

// Initialize telemetry
telemetry.initialize();

const app = express();

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https:'],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
}));

app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(morgan('combined'));

// Apply rate limiting to all API routes
app.use('/api', apiLimiter);

// Disable X-Powered-By header
app.disable('x-powered-by');

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    demoMode: config.demoMode,
  });
});

// API routes
app.use('/api/auth', require('./api/auth'));
app.use('/api/courses', require('./api/courses'));
app.use('/api/projects', require('./api/projects'));
app.use('/api/progress', require('./api/progress'));
app.use('/api/ai', require('./api/ai'));
app.use('/api/admin', require('./api/admin'));

// Security check: Warn if using default JWT secret
if (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'armely-demo-secret') {
  console.warn('⚠️  WARNING: JWT_SECRET is not set or using default value. Set a secure secret in .env file!');
}

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`,
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  telemetry.trackException(err, { path: req.path });
  
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║       █████╗ ██████╗ ███╗   ███╗███████╗██╗  ██╗   ██╗   ║
║      ██╔══██╗██╔══██╗████╗ ████║██╔════╝██║  ╚██╗ ██╔╝   ║
║      ███████║██████╔╝██╔████╔██║█████╗  ██║   ╚████╔╝    ║
║      ██╔══██║██╔══██╗██║╚██╔╝██║██╔══╝  ██║    ╚██╔╝     ║
║      ██║  ██║██║  ██║██║ ╚═╝ ██║███████╗███████╗██║      ║
║      ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝╚══════╝╚═╝      ║
║                                                           ║
║                 U N I V E R S I T Y                       ║
║                                                           ║
║         Cloud • Data • AI Demo Platform                   ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝

🚀 Backend API Server running on port ${PORT}
📌 Demo Mode: ${config.demoMode ? 'ENABLED' : 'DISABLED'}
🔗 Frontend URL: ${config.frontendUrl}

Demo Credentials:
  - Learner:    learner / demo123
  - Instructor: instructor / demo123
  - Admin:      admin / demo123

API Endpoints:
  - Health:    GET  /health
  - Auth:      POST /api/auth/login
  - Courses:   GET  /api/courses
  - AI Tutor:  POST /api/ai/tutor
  - Progress:  GET  /api/progress
  - Admin:     GET  /api/admin/stats
  `);
});

module.exports = app;
