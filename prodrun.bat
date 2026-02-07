@echo off
TITLE ASIM Installer

ECHO.
ECHO This script will now install all necessary dependencies.
ECHO This may take a few minutes...
ECHO.

REM Install Python Dependencies
ECHO [1/4] Installing Python dependencies for the Analytics Engine...
cd asim-analytics
call pip install Flask flask-cors requests google-search-results nltk
cd ..
ECHO.
ECHO Python dependencies installed.
ECHO.

REM Install Backend Dependencies
ECHO [2/4] Installing Node.js dependencies for the backend...
cd asim-backend
call npm install
cd ..
ECHO.
ECHO Backend dependencies installed.
ECHO.

REM Install Frontend Dependencies
ECHO [3/4] Installing Node.js dependencies for the dashboard...
cd asim-dashboard
call npm install
cd ..
ECHO.
ECHO Frontend dependencies installed.
ECHO.

REM Install Concurrently and Run
ECHO [4/4] Installing main runner and starting the application...
call npm install
ECHO.
ECHO All dependencies installed. Starting all services in a new window...
ECHO.

REM Start the concurrent process in a new terminal window and keep it open
start "ASIM Services" cmd /k "npm start"

REM Wait for servers to start
timeout /t 3 /nobreak > nul

start http://localhost:5173

ECHO.
exit