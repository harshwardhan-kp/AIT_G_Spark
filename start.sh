#!/bin/bash

# AI Oilseed Yield Advisory Platform - Quick Start Script
# This script helps you start the development server quickly

echo "🌾 AI Oilseed Yield Advisory Platform"
echo "======================================"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check for .env.local file
if [ ! -f ".env.local" ]; then
    echo "⚠️  Warning: .env.local file not found"
    echo "💡 Tip: Copy .env.example to .env.local and add your Gemini API key"
    echo "   (The app will work with mock data without it)"
    echo ""
fi

# Display startup information
echo "🚀 Starting development server..."
echo ""
echo "📍 Your app will be available at:"
echo "   → http://localhost:3000"
echo ""
echo "📄 Available routes:"
echo "   → Home:      http://localhost:3000"
echo "   → Dashboard: http://localhost:3000/dashboard"
echo ""
echo "🛑 Press Ctrl+C to stop the server"
echo ""
echo "======================================"
echo ""

# Start the development server
npm run dev
