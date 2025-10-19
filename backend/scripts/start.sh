#!/bin/bash

# TravelBuddies Backend Startup Script

echo "🚀 Starting TravelBuddies Backend API..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Copying from .env.example..."
    cp .env.example .env
    echo "📝 Please edit .env file with your Supabase credentials before starting the server."
    exit 1
fi

# Start the development server
echo "🔥 Starting development server..."
npm run start:dev