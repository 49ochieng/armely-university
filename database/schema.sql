-- =============================================
-- Armely University Demo Platform
-- Database Schema for Azure SQL Database
-- =============================================

-- Users Table
CREATE TABLE Users (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    username NVARCHAR(50) NOT NULL UNIQUE,
    email NVARCHAR(255) NOT NULL UNIQUE,
    name NVARCHAR(255) NOT NULL,
    role NVARCHAR(20) NOT NULL CHECK (role IN ('learner', 'instructor', 'admin')),
    avatar_url NVARCHAR(500),
    created_at DATETIME2 DEFAULT GETUTCDATE(),
    updated_at DATETIME2 DEFAULT GETUTCDATE(),
    last_login DATETIME2,
    is_active BIT DEFAULT 1
);

-- Courses Table
CREATE TABLE Courses (
    id NVARCHAR(100) PRIMARY KEY,
    title NVARCHAR(255) NOT NULL,
    description NVARCHAR(MAX),
    category NVARCHAR(50) NOT NULL CHECK (category IN ('Cloud', 'Data', 'AI')),
    level NVARCHAR(20) NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')),
    duration NVARCHAR(50),
    instructor_id UNIQUEIDENTIFIER REFERENCES Users(id),
    color NVARCHAR(7) DEFAULT '#2f5597',
    is_published BIT DEFAULT 0,
    created_at DATETIME2 DEFAULT GETUTCDATE()
);

-- Lessons Table
CREATE TABLE Lessons (
    id NVARCHAR(100) PRIMARY KEY,
    course_id NVARCHAR(100) NOT NULL REFERENCES Courses(id),
    title NVARCHAR(255) NOT NULL,
    description NVARCHAR(MAX),
    content NVARCHAR(MAX),
    duration NVARCHAR(50),
    lesson_type NVARCHAR(20) CHECK (lesson_type IN ('video', 'lab', 'quiz', 'project', 'reading')),
    order_index INT NOT NULL,
    created_at DATETIME2 DEFAULT GETUTCDATE()
);

-- Enrollments Table
CREATE TABLE Enrollments (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    user_id UNIQUEIDENTIFIER NOT NULL REFERENCES Users(id),
    course_id NVARCHAR(100) NOT NULL REFERENCES Courses(id),
    enrolled_at DATETIME2 DEFAULT GETUTCDATE(),
    progress_percentage INT DEFAULT 0,
    UNIQUE(user_id, course_id)
);

-- Lesson Progress Table
CREATE TABLE LessonProgress (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    user_id UNIQUEIDENTIFIER NOT NULL REFERENCES Users(id),
    lesson_id NVARCHAR(100) NOT NULL REFERENCES Lessons(id),
    completed_at DATETIME2,
    is_completed BIT DEFAULT 0,
    UNIQUE(user_id, lesson_id)
);

-- Projects Table
CREATE TABLE Projects (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    user_id UNIQUEIDENTIFIER NOT NULL REFERENCES Users(id),
    course_id NVARCHAR(100) REFERENCES Courses(id),
    title NVARCHAR(255) NOT NULL,
    content NVARCHAR(MAX),
    status NVARCHAR(20) DEFAULT 'pending',
    grade NVARCHAR(5),
    feedback NVARCHAR(MAX),
    submitted_at DATETIME2 DEFAULT GETUTCDATE()
);

-- AI Interactions Table
CREATE TABLE AIInteractions (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    user_id UNIQUEIDENTIFIER NOT NULL REFERENCES Users(id),
    interaction_type NVARCHAR(50) NOT NULL,
    total_tokens INT,
    created_at DATETIME2 DEFAULT GETUTCDATE()
);

-- Indexes
CREATE INDEX IX_Enrollments_UserId ON Enrollments(user_id);
CREATE INDEX IX_Projects_Status ON Projects(status);
CREATE INDEX IX_AIInteractions_CreatedAt ON AIInteractions(created_at);
