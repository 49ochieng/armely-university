# Armely University - Demo Platform

<p align="center">
  <strong>Cloud • Data • AI - Unified Learning Experience</strong>
</p>

---

## Overview

Armely University is a comprehensive demo platform showcasing the integration of Cloud, Data, and AI capabilities through a realistic university learning portal. This platform demonstrates how modern technologies come together to create intelligent, personalized educational experiences.

## Features

### 🎓 Learner Portal
- Interactive dashboard with progress tracking
- Course catalog (Cloud, Data, AI tracks)
- Lesson viewer with rich content
- **AI Tutor** - Personalized learning assistance
- **Project Checker** - AI-powered project review
- Progress analytics

### 👨‍🏫 Instructor Portal
- Course management overview
- Learner progress monitoring
- Project review queue
- **AI Content Generator** - Create lesson outlines and quizzes
- Analytics dashboard

### 🛡️ Admin Portal
- Platform overview and metrics
- User management (mocked)
- Course analytics
- AI usage statistics
- System health monitoring

## Demo Credentials

| Role       | Username   | Password  |
|------------|------------|-----------|
| Learner    | learner    | demo123   |
| Instructor | instructor | demo123   |
| Admin      | admin      | demo123   |

> ⚠️ **Demo Mode**: This platform uses simplified authentication for demonstration purposes only.

## 🔐 Security Features

The platform includes enterprise-grade security:

- ✅ **Password Hashing** - bcrypt with 12 salt rounds
- ✅ **Rate Limiting** - Protection against brute force attacks
- ✅ **Session Management** - Secure session tracking with refresh tokens
- ✅ **JWT Security** - Secure token generation and validation
- ✅ **Security Headers** - Helmet.js for HTTP security
- ✅ **Input Validation** - Comprehensive request validation

For detailed security documentation, see [SECURITY.md](./SECURITY.md).

## Tech Stack

### Frontend
- **Next.js 14** - React framework
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **React Query** - Data fetching

### Backend
- **Node.js + Express** - API server
- **Azure OpenAI** - AI capabilities
- **Azure SQL Database** - Data persistence
- **Azure Blob Storage** - Asset storage
- **Application Insights** - Telemetry

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Azure resources configured

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd armely-university

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Copy environment file
cp ../.env.example ../.env
# Edit .env with your Azure credentials

# Start backend server
cd ../backend
npm run dev

# In another terminal, start frontend
cd ../frontend
npm run dev
```

### Access
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Project Structure

```
armely-university/
├── frontend/              # Next.js application
│   ├── src/
│   │   ├── pages/         # Route pages
│   │   ├── components/    # React components
│   │   ├── styles/        # Global styles
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Helper functions
│   │   └── context/       # React context providers
│   └── public/            # Static assets
│
├── backend/               # Express API server
│   ├── api/               # Route handlers
│   ├── ai/                # AI service integrations
│   ├── data/              # Data access layer
│   ├── auth/              # Authentication logic
│   ├── middleware/        # Express middleware
│   └── telemetry/         # Application Insights
│
├── database/              # Database scripts
│   ├── schema.sql         # Table definitions
│   └── seed.sql           # Demo data
│
└── storage/               # Asset storage
    └── assets/            # Static files
```

## AI Capabilities

### Learner AI (Tutor Mode)
- Explains concepts clearly with examples
- Answers questions about course material
- Provides encouraging, supportive feedback
- Adapts explanations to learner level

### Instructor AI (Content Mode)
- Generates lesson outlines
- Creates quiz questions
- Suggests improvements for content
- Reviews learner progress summaries

### Admin AI (Analytics Mode)
- Summarizes system activity
- Explains platform metrics
- Suggests operational improvements
- Provides health assessments

## Brand Guidelines

- **Primary Color**: Armely Blue `#2f5597`
- **Typography**: Professional, clean fonts
- **Tone**: Professional, not playful
- **UX**: Fast navigation, clear role separation

## Development

### Environment Variables

See `.env.example` for required configuration. Key variables:

| Variable | Description |
|----------|-------------|
| `AZURE_OPENAI_ENDPOINT` | Azure OpenAI service endpoint |
| `AZURE_OPENAI_KEY` | API key for Azure OpenAI |
| `AZURE_SQL_CONNECTION_STRING` | Database connection |
| `APPINSIGHTS_INSTRUMENTATIONKEY` | Telemetry key |

### Security

⚠️ **Important**: Never commit `.env` files. The `.gitignore` is configured to exclude:
- `.env`
- `.env.local`
- All `*.env` files

## License

Proprietary - Armely Technologies

---

<p align="center">
  <em>Built with ❤️ to demonstrate Cloud, Data, and AI excellence</em>
</p>
