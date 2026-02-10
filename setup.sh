#!/bin/bash

# =============================================
# Armely University - Setup Script
# =============================================

echo "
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
╚═══════════════════════════════════════════════════════════╝
"

echo "🚀 Setting up Armely University Demo Platform..."
echo ""

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check for .env file
if [ ! -f ".env" ]; then
    echo "⚠️  No .env file found. Copying from .env.example..."
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo "📝 Please edit .env with your Azure credentials"
    else
        echo "❌ No .env.example file found!"
        exit 1
    fi
else
    echo "✅ .env file found"
fi

# Install backend dependencies
echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo ""
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the application:"
echo ""
echo "  1. Start the backend:"
echo "     cd backend && npm run dev"
echo ""
echo "  2. In another terminal, start the frontend:"
echo "     cd frontend && npm run dev"
echo ""
echo "  3. Open http://localhost:3000 in your browser"
echo ""
echo "Demo Credentials:"
echo "  - Learner:    learner / demo123"
echo "  - Instructor: instructor / demo123"
echo "  - Admin:      admin / demo123"
echo ""
