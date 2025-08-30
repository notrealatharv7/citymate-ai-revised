@echo off
echo ========================================
echo CityMate Backend Startup Script
echo ========================================
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found!
echo.

echo Checking if npm is available...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not available
    echo Please check your Node.js installation
    pause
    exit /b 1
)

echo npm found!
echo.

echo Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo Dependencies installed successfully!
echo.

echo Checking for .env file...
if not exist ".env" (
    echo Creating .env file from template...
    copy "env.example" ".env"
    echo.
    echo IMPORTANT: Please edit the .env file with your configuration
    echo You can find setup instructions in setup.md
    echo.
    pause
)

echo Building the project...
npm run build
if %errorlevel% neq 0 (
    echo ERROR: Failed to build the project
    pause
    exit /b 1
)

echo Build completed successfully!
echo.

echo Starting the development server...
echo The server will be available at: http://localhost:5000
echo Press Ctrl+C to stop the server
echo.

npm run dev

pause
