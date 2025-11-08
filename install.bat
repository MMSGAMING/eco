@echo off
REM Quick installation script for Energy Efficiency Solution (Windows)

echo ================================================
echo Energy Efficiency Solution - Setup Script
echo ================================================
echo.

REM Check Python version
python --version

REM Create virtual environment
echo.
echo Creating virtual environment...
python -m venv venv

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install requirements
echo.
echo Installing dependencies...
pip install -r requirements.txt

echo.
echo ================================================
echo Setup complete! Ready to run:
echo ================================================
echo.
echo 1. Start backend:
echo    python energy_backend.py
echo.
echo 2. In another terminal, serve frontend:
echo    python -m http.server 8000
echo.
echo 3. Open browser:
echo    http://localhost:8000
echo.
echo ================================================
pause
