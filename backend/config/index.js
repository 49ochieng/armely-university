require('dotenv').config({ path: '../.env' });

module.exports = {
  // Server
  port: process.env.PORT || 3001,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  demoMode: process.env.DEMO_MODE === 'true',

  // JWT
  jwtSecret: process.env.JWT_SECRET || 'armely-demo-secret',
  jwtExpiry: '24h',

  // Azure SQL
  sql: {
    server: process.env.AZURE_SQL_SERVER,
    database: process.env.AZURE_SQL_DATABASE,
    user: process.env.AZURE_SQL_USER,
    password: process.env.AZURE_SQL_PASSWORD,
    options: {
      encrypt: true,
      trustServerCertificate: false,
      connectTimeout: 30000,
    },
  },

  // Azure Storage
  storage: {
    accountName: process.env.AZURE_STORAGE_ACCOUNT_NAME,
    accountKey: process.env.AZURE_STORAGE_ACCOUNT_KEY,
    connectionString: process.env.AZURE_STORAGE_CONNECTION_STRING,
  },

  // Azure OpenAI
  openai: {
    endpoint: process.env.AZURE_OPENAI_ENDPOINT,
    apiKey: process.env.AZURE_OPENAI_KEY,
    chatDeployment: process.env.AZURE_OPENAI_CHAT_DEPLOYMENT || 'gpt-4.1',
    embeddingDeployment: process.env.AZURE_OPENAI_EMBEDDING_DEPLOYMENT,
    apiVersion: process.env.AZURE_OPENAI_API_VERSION || '2024-05-01-preview',
  },

  // Application Insights
  appInsights: {
    instrumentationKey: process.env.APPINSIGHTS_INSTRUMENTATIONKEY,
  },

  // Demo Credentials (hashed passwords for security)
  demoUsers: {
    learner: {
      username: 'learner',
      passwordHash: '$2b$12$OjOg0GuxRVWrOpl/zRC/WOlksFt9TcR2u22onXpRjfGN7DcOSMmwe',
      role: 'learner',
      name: 'Demo Learner',
      email: 'learner@armely.demo',
      avatar: '/avatars/learner.png',
    },
    instructor: {
      username: 'instructor',
      passwordHash: '$2b$12$fxKw2xlnPNXTZEdDdm1kzeBVHJb6OuDZh7RFR7CHNtoiYefdrNnb.',
      role: 'instructor',
      name: 'Dr. Demo Instructor',
      email: 'instructor@armely.demo',
      avatar: '/avatars/instructor.png',
    },
    admin: {
      username: 'admin',
      passwordHash: '$2b$12$1PHABCbS2naLttg7IXdAgOG3sljLVWTyLuVzDCegHSLYgWQUcetI2',
      role: 'admin',
      name: 'Platform Admin',
      email: 'admin@armely.demo',
      avatar: '/avatars/admin.png',
    },
  },
};
