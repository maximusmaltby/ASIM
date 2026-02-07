@echo off
ECHO Starting ASIM Application...

REM Start the Python Analytics Engine
ECHO Starting Python Analytics Engine (asim-analytics)...
start "Python Analytics" cmd /k "cd asim-analytics && python main.py"

REM Start the Node.js Backend
ECHO Starting Node.js Backend (asim-backend)...
start "Node.js Backend" cmd /k "cd asim-backend && node App.js"

REM Start the React Frontend
ECHO Starting React Frontend (asim-dashboard)...
start "React Frontend" cmd /k "cd asim-dashboard && npm run dev"

REM Wait for servers to start
ECHO Waiting for servers to initialize...
timeout /t 3 /nobreak > nul

start http://localhost:5173

exit