-- =============================================
-- Armely University Demo Platform
-- Seed Data for Demo Environment
-- =============================================

-- Demo Users
INSERT INTO Users (id, username, email, name, role) VALUES
('11111111-1111-1111-1111-111111111111', 'learner', 'learner@armely.demo', 'Demo Learner', 'learner'),
('22222222-2222-2222-2222-222222222222', 'instructor', 'instructor@armely.demo', 'Dr. Demo Instructor', 'instructor'),
('33333333-3333-3333-3333-333333333333', 'admin', 'admin@armely.demo', 'Platform Admin', 'admin');

-- Courses
INSERT INTO Courses (id, title, description, category, level, duration, color) VALUES
('cloud-fundamentals', 'Cloud Computing Fundamentals', 'Master the essentials of cloud computing with Azure, AWS, and GCP.', 'Cloud', 'Beginner', '8 weeks', '#0078D4'),
('azure-architecture', 'Azure Solutions Architecture', 'Design and implement scalable solutions on Microsoft Azure.', 'Cloud', 'Advanced', '10 weeks', '#00BCF2'),
('data-engineering', 'Modern Data Engineering', 'Build robust data pipelines and analytics solutions.', 'Data', 'Intermediate', '12 weeks', '#E91E63'),
('sql-mastery', 'SQL Mastery & Optimization', 'Advanced queries, performance tuning, and optimization.', 'Data', 'Intermediate', '6 weeks', '#FF5722'),
('ai-fundamentals', 'AI & Machine Learning Foundations', 'Introduction to AI and machine learning concepts.', 'AI', 'Beginner', '10 weeks', '#9C27B0'),
('azure-openai', 'Azure OpenAI & Generative AI', 'Build intelligent applications with Azure OpenAI.', 'AI', 'Advanced', '8 weeks', '#673AB7');

-- Sample Lessons for Cloud Fundamentals
INSERT INTO Lessons (id, course_id, title, description, duration, lesson_type, order_index) VALUES
('cf-01', 'cloud-fundamentals', 'Introduction to Cloud Computing', 'Understanding cloud fundamentals', '45 min', 'video', 1),
('cf-02', 'cloud-fundamentals', 'Cloud Service Models', 'IaaS, PaaS, SaaS deep dive', '60 min', 'video', 2),
('cf-03', 'cloud-fundamentals', 'Your First Azure Deployment', 'Hands-on lab', '90 min', 'lab', 3),
('cf-04', 'cloud-fundamentals', 'Cloud Security Basics', 'Security fundamentals', '55 min', 'video', 4);

-- Sample Lessons for AI Fundamentals  
INSERT INTO Lessons (id, course_id, title, description, duration, lesson_type, order_index) VALUES
('ai-01', 'ai-fundamentals', 'What is AI?', 'Introduction to AI concepts', '40 min', 'video', 1),
('ai-02', 'ai-fundamentals', 'Machine Learning Basics', 'ML fundamentals', '60 min', 'video', 2),
('ai-03', 'ai-fundamentals', 'Your First ML Model', 'Hands-on lab', '90 min', 'lab', 3);

-- Enrollments for Demo Learner
INSERT INTO Enrollments (user_id, course_id, progress_percentage) VALUES
('11111111-1111-1111-1111-111111111111', 'cloud-fundamentals', 65),
('11111111-1111-1111-1111-111111111111', 'azure-architecture', 30),
('11111111-1111-1111-1111-111111111111', 'sql-mastery', 85),
('11111111-1111-1111-1111-111111111111', 'ai-fundamentals', 45);

-- Lesson Progress
INSERT INTO LessonProgress (user_id, lesson_id, is_completed, completed_at) VALUES
('11111111-1111-1111-1111-111111111111', 'cf-01', 1, GETUTCDATE()),
('11111111-1111-1111-1111-111111111111', 'cf-02', 1, GETUTCDATE()),
('11111111-1111-1111-1111-111111111111', 'cf-03', 1, GETUTCDATE()),
('11111111-1111-1111-1111-111111111111', 'ai-01', 1, GETUTCDATE()),
('11111111-1111-1111-1111-111111111111', 'ai-02', 1, GETUTCDATE());

-- Sample Projects
INSERT INTO Projects (user_id, course_id, title, status, grade, feedback) VALUES
('11111111-1111-1111-1111-111111111111', 'cloud-fundamentals', 'E-Commerce Cloud Architecture', 'reviewed', 'A', 'Excellent work!'),
('11111111-1111-1111-1111-111111111111', 'ai-fundamentals', 'Customer Churn Prediction Model', 'pending', NULL, NULL);
