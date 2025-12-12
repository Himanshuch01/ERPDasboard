#!/bin/bash

# University ERP - Quick Start Script
# This script sets up and starts both backend and frontend

echo "🚀 University ERP System - Quick Start"
echo "======================================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Backend Setup
echo -e "${YELLOW}Setting up Backend...${NC}"
cd server

if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
else
    echo "Backend dependencies already installed"
fi

# Check if MongoDB is running
if ! command -v mongod &> /dev/null; then
    echo -e "${RED}MongoDB not found. Please install MongoDB or ensure it's in PATH${NC}"
else
    echo -e "${GREEN}MongoDB found${NC}"
fi

# Start backend server
echo -e "${GREEN}Starting backend server on port 5000...${NC}"
npm run dev &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Frontend Setup
echo -e "${YELLOW}Setting up Frontend...${NC}"
cd ..

if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
else
    echo "Frontend dependencies already installed"
fi

# Start frontend server
echo -e "${GREEN}Starting frontend server on port 5173...${NC}"
npm run dev &
FRONTEND_PID=$!

echo ""
echo -e "${GREEN}✅ System started successfully!${NC}"
echo ""
echo "📍 Access the application:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:5000/api/v1"
echo ""
echo "📝 Default test credentials:"
echo "   Email: test@example.com"
echo "   Password: password123"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for both processes
wait
