@echo off
REM University ERP - Quick Start Script for Windows
REM This script sets up and starts both backend and frontend

echo.
echo ======================================
echo 🚀 University ERP System - Quick Start
echo ======================================
echo.

REM Backend Setup
echo Setting up Backend...
cd server

if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
) else (
    echo Backend dependencies already installed
)

REM Start backend server
echo.
echo Starting backend server on port 5000...
start cmd /k npm run dev

REM Wait for backend to start
timeout /t 3 /nobreak

REM Frontend Setup
echo.
echo Setting up Frontend...
cd ..

if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
) else (
    echo Frontend dependencies already installed
)

REM Start frontend server
echo.
echo Starting frontend server on port 5173...
start cmd /k npm run dev

echo.
echo ✅ System started successfully!
echo.
echo 📍 Access the application:
echo    Frontend: http://localhost:5173
echo    Backend:  http://localhost:5000/api/v1
echo.
echo 📝 Default test credentials:
echo    Email: test@example.com
echo    Password: password123
echo.
echo Press Ctrl+C to stop the servers
echo.

pause
