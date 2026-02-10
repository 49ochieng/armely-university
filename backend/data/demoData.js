/**
 * Demo Data for Armely University
 * This provides seeded data for demonstrations
 */

const courses = [
  {
    id: 'cloud-fundamentals',
    title: 'Cloud Computing Fundamentals',
    description: 'Master the essentials of cloud computing with Azure, AWS, and GCP. Learn about IaaS, PaaS, SaaS, and modern cloud architectures.',
    category: 'Cloud',
    level: 'Beginner',
    duration: '8 weeks',
    lessons: 12,
    instructor: 'Dr. Sarah Chen',
    thumbnail: '/courses/cloud-fundamentals.jpg',
    color: '#0078D4',
    progress: 65,
    enrolled: true,
    students: 1247,
    rating: 4.8,
  },
  {
    id: 'azure-architecture',
    title: 'Azure Solutions Architecture',
    description: 'Design and implement scalable, resilient cloud solutions on Microsoft Azure. Covers networking, security, compute, and data services.',
    category: 'Cloud',
    level: 'Advanced',
    duration: '10 weeks',
    lessons: 16,
    instructor: 'Michael Torres',
    thumbnail: '/courses/azure-architecture.jpg',
    color: '#00BCF2',
    progress: 30,
    enrolled: true,
    students: 892,
    rating: 4.9,
  },
  {
    id: 'data-engineering',
    title: 'Modern Data Engineering',
    description: 'Build robust data pipelines and architectures. Learn ETL/ELT, data lakes, warehouses, and real-time streaming with Azure Synapse.',
    category: 'Data',
    level: 'Intermediate',
    duration: '12 weeks',
    lessons: 18,
    instructor: 'Dr. James Liu',
    thumbnail: '/courses/data-engineering.jpg',
    color: '#E91E63',
    progress: 0,
    enrolled: false,
    students: 1089,
    rating: 4.7,
  },
  {
    id: 'sql-mastery',
    title: 'SQL Mastery & Optimization',
    description: 'Deep dive into SQL Server and Azure SQL. Advanced queries, performance tuning, indexing strategies, and query optimization.',
    category: 'Data',
    level: 'Intermediate',
    duration: '6 weeks',
    lessons: 10,
    instructor: 'Anna Kowalski',
    thumbnail: '/courses/sql-mastery.jpg',
    color: '#FF5722',
    progress: 85,
    enrolled: true,
    students: 2341,
    rating: 4.9,
  },
  {
    id: 'ai-fundamentals',
    title: 'AI & Machine Learning Foundations',
    description: 'Introduction to artificial intelligence and machine learning. Covers supervised/unsupervised learning, neural networks, and Azure AI services.',
    category: 'AI',
    level: 'Beginner',
    duration: '10 weeks',
    lessons: 14,
    instructor: 'Dr. Emily Watson',
    thumbnail: '/courses/ai-fundamentals.jpg',
    color: '#9C27B0',
    progress: 45,
    enrolled: true,
    students: 1876,
    rating: 4.8,
  },
  {
    id: 'azure-openai',
    title: 'Azure OpenAI & Generative AI',
    description: 'Build intelligent applications with Azure OpenAI. Prompt engineering, embeddings, RAG patterns, and production deployment.',
    category: 'AI',
    level: 'Advanced',
    duration: '8 weeks',
    lessons: 12,
    instructor: 'David Kim',
    thumbnail: '/courses/azure-openai.jpg',
    color: '#673AB7',
    progress: 0,
    enrolled: false,
    students: 743,
    rating: 4.9,
  },
];

const lessons = {
  'cloud-fundamentals': [
    {
      id: 'cf-01',
      title: 'Introduction to Cloud Computing',
      description: 'Understanding the fundamentals of cloud computing and its benefits',
      duration: '45 min',
      type: 'video',
      completed: true,
      order: 1,
    },
    {
      id: 'cf-02',
      title: 'Cloud Service Models: IaaS, PaaS, SaaS',
      description: 'Deep dive into the three main cloud service models',
      duration: '60 min',
      type: 'video',
      completed: true,
      order: 2,
    },
    {
      id: 'cf-03',
      title: 'Public, Private, and Hybrid Clouds',
      description: 'Understanding different cloud deployment models',
      duration: '40 min',
      type: 'video',
      completed: true,
      order: 3,
    },
    {
      id: 'cf-04',
      title: 'Hands-On: Your First Azure Deployment',
      description: 'Create and deploy your first resource on Azure',
      duration: '90 min',
      type: 'lab',
      completed: true,
      order: 4,
    },
    {
      id: 'cf-05',
      title: 'Cloud Networking Basics',
      description: 'Virtual networks, subnets, and network security',
      duration: '55 min',
      type: 'video',
      completed: true,
      order: 5,
    },
    {
      id: 'cf-06',
      title: 'Cloud Storage Solutions',
      description: 'Blob storage, file shares, and data redundancy',
      duration: '50 min',
      type: 'video',
      completed: true,
      order: 6,
    },
    {
      id: 'cf-07',
      title: 'Quiz: Cloud Fundamentals Review',
      description: 'Test your understanding of cloud basics',
      duration: '30 min',
      type: 'quiz',
      completed: true,
      order: 7,
    },
    {
      id: 'cf-08',
      title: 'Cloud Security Principles',
      description: 'Identity, access management, and security best practices',
      duration: '65 min',
      type: 'video',
      completed: true,
      order: 8,
    },
    {
      id: 'cf-09',
      title: 'Cost Management in the Cloud',
      description: 'Understanding pricing models and optimization strategies',
      duration: '45 min',
      type: 'video',
      completed: false,
      order: 9,
    },
    {
      id: 'cf-10',
      title: 'Hands-On: Building a Web Application',
      description: 'Deploy a complete web application on Azure',
      duration: '120 min',
      type: 'lab',
      completed: false,
      order: 10,
    },
    {
      id: 'cf-11',
      title: 'Cloud Monitoring and Observability',
      description: 'Application insights, logging, and alerting',
      duration: '50 min',
      type: 'video',
      completed: false,
      order: 11,
    },
    {
      id: 'cf-12',
      title: 'Final Project: Cloud Architecture Design',
      description: 'Design a complete cloud solution for a business scenario',
      duration: '180 min',
      type: 'project',
      completed: false,
      order: 12,
    },
  ],
  'ai-fundamentals': [
    {
      id: 'ai-01',
      title: 'What is Artificial Intelligence?',
      description: 'Introduction to AI concepts and history',
      duration: '40 min',
      type: 'video',
      completed: true,
      order: 1,
    },
    {
      id: 'ai-02',
      title: 'Machine Learning vs Deep Learning',
      description: 'Understanding the differences and applications',
      duration: '55 min',
      type: 'video',
      completed: true,
      order: 2,
    },
    {
      id: 'ai-03',
      title: 'Supervised Learning Algorithms',
      description: 'Classification and regression techniques',
      duration: '70 min',
      type: 'video',
      completed: true,
      order: 3,
    },
    {
      id: 'ai-04',
      title: 'Hands-On: Your First ML Model',
      description: 'Build a simple classification model',
      duration: '90 min',
      type: 'lab',
      completed: true,
      order: 4,
    },
    {
      id: 'ai-05',
      title: 'Unsupervised Learning',
      description: 'Clustering, dimensionality reduction, and anomaly detection',
      duration: '60 min',
      type: 'video',
      completed: true,
      order: 5,
    },
    {
      id: 'ai-06',
      title: 'Neural Networks Introduction',
      description: 'Understanding neurons, layers, and activation functions',
      duration: '75 min',
      type: 'video',
      completed: true,
      order: 6,
    },
    {
      id: 'ai-07',
      title: 'Quiz: ML Fundamentals',
      description: 'Test your machine learning knowledge',
      duration: '30 min',
      type: 'quiz',
      completed: false,
      order: 7,
    },
    {
      id: 'ai-08',
      title: 'Azure Cognitive Services',
      description: 'Pre-built AI services for vision, speech, and language',
      duration: '65 min',
      type: 'video',
      completed: false,
      order: 8,
    },
    {
      id: 'ai-09',
      title: 'Hands-On: Azure Vision API',
      description: 'Build an image classification application',
      duration: '100 min',
      type: 'lab',
      completed: false,
      order: 9,
    },
    {
      id: 'ai-10',
      title: 'Natural Language Processing',
      description: 'Text analysis, sentiment, and entity recognition',
      duration: '70 min',
      type: 'video',
      completed: false,
      order: 10,
    },
    {
      id: 'ai-11',
      title: 'Introduction to Large Language Models',
      description: 'Understanding GPT and transformer architectures',
      duration: '80 min',
      type: 'video',
      completed: false,
      order: 11,
    },
    {
      id: 'ai-12',
      title: 'Responsible AI Principles',
      description: 'Ethics, fairness, and transparency in AI systems',
      duration: '55 min',
      type: 'video',
      completed: false,
      order: 12,
    },
    {
      id: 'ai-13',
      title: 'Hands-On: Building a Chatbot',
      description: 'Create an intelligent conversational agent',
      duration: '120 min',
      type: 'lab',
      completed: false,
      order: 13,
    },
    {
      id: 'ai-14',
      title: 'Final Project: AI Solution Design',
      description: 'Design and implement an AI-powered application',
      duration: '240 min',
      type: 'project',
      completed: false,
      order: 14,
    },
  ],
};

const projects = [
  {
    id: 'proj-001',
    title: 'Cloud Architecture Design - E-Commerce Platform',
    courseId: 'cloud-fundamentals',
    submittedBy: 'learner',
    submittedAt: '2024-01-15T14:30:00Z',
    status: 'reviewed',
    grade: 'A',
    content: `
# E-Commerce Cloud Architecture

## Overview
This project presents a scalable, resilient cloud architecture for a modern e-commerce platform.

## Architecture Components
1. Azure App Service for web frontend
2. Azure Functions for serverless backend
3. Azure SQL Database for transactional data
4. Azure Cosmos DB for product catalog
5. Azure Blob Storage for static assets
6. Azure CDN for global content delivery

## High Availability
- Multi-region deployment with Traffic Manager
- Auto-scaling based on demand
- Database geo-replication

## Security
- Azure AD for authentication
- Key Vault for secrets management
- WAF for application protection
    `,
    feedback: 'Excellent architecture design! Strong understanding of Azure services and best practices. Consider adding more detail on disaster recovery procedures.',
  },
  {
    id: 'proj-002',
    title: 'ML Model for Customer Churn Prediction',
    courseId: 'ai-fundamentals',
    submittedBy: 'learner',
    submittedAt: '2024-01-18T09:15:00Z',
    status: 'pending',
    grade: null,
    content: `
# Customer Churn Prediction Model

## Objective
Build a machine learning model to predict customer churn for a subscription-based service.

## Dataset
- 10,000 customer records
- 15 features including usage patterns, demographics, and support tickets

## Approach
1. Data preprocessing and feature engineering
2. Exploratory data analysis
3. Model training (Random Forest, XGBoost, Neural Network)
4. Model evaluation and selection
5. Deployment to Azure ML

## Results
- Best model: XGBoost with 89% accuracy
- Key features: Contract type, monthly charges, tenure

## Code
\`\`\`python
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier

# Model training code...
\`\`\`
    `,
    feedback: null,
  },
];

const learnerProgress = {
  learner: {
    totalCourses: 4,
    completedCourses: 0,
    inProgressCourses: 4,
    totalLessons: 46,
    completedLessons: 14,
    totalHours: 85,
    completedHours: 32,
    streak: 7,
    lastActivity: '2024-01-20T16:45:00Z',
    badges: ['First Steps', 'Cloud Explorer', 'Week Warrior'],
    weeklyActivity: [
      { day: 'Mon', hours: 2.5 },
      { day: 'Tue', hours: 1.5 },
      { day: 'Wed', hours: 3.0 },
      { day: 'Thu', hours: 2.0 },
      { day: 'Fri', hours: 1.0 },
      { day: 'Sat', hours: 0.5 },
      { day: 'Sun', hours: 2.5 },
    ],
  },
};

const adminStats = {
  users: {
    total: 3247,
    learners: 2891,
    instructors: 342,
    admins: 14,
    activeToday: 456,
    newThisWeek: 89,
  },
  courses: {
    total: 24,
    cloud: 8,
    data: 9,
    ai: 7,
    completionRate: 67,
  },
  ai: {
    totalRequests: 15234,
    tutorRequests: 8921,
    projectReviews: 3456,
    contentGeneration: 2857,
    averageTokens: 1250,
    costThisMonth: 342.50,
  },
  system: {
    uptime: 99.97,
    avgResponseTime: 145,
    errorRate: 0.03,
    activeConnections: 234,
    databaseHealth: 'healthy',
    storageUsed: 45.6, // GB
  },
  activity: [
    { time: '00:00', users: 45 },
    { time: '04:00', users: 23 },
    { time: '08:00', users: 189 },
    { time: '12:00', users: 342 },
    { time: '16:00', users: 456 },
    { time: '20:00', users: 298 },
  ],
};

module.exports = {
  courses,
  lessons,
  projects,
  learnerProgress,
  adminStats,
  
  // Helper functions
  getCourse: (id) => courses.find(c => c.id === id),
  getCourseLessons: (courseId) => lessons[courseId] || [],
  getLesson: (courseId, lessonId) => {
    const courseLessons = lessons[courseId] || [];
    return courseLessons.find(l => l.id === lessonId);
  },
  getProjectsByUser: (username) => projects.filter(p => p.submittedBy === username),
  getProjectById: (id) => projects.find(p => p.id === id),
};
