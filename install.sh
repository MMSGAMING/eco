#!/bin/bash
# Quick installation script for Energy Efficiency Solution

echo "================================================"
echo "Energy Efficiency Solution - Setup Script"
echo "================================================"
echo ""

# Check Python version
python_version=$(python --version 2>&1 | awk '{print $2}')
echo "Python version: $python_version"

# Create virtual environment
echo ""
echo "Creating virtual environment..."
python -m venv venv

# Activate virtual environment
echo "Activating virtual environment..."
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

# Install requirements
echo ""
echo "Installing dependencies..."
pip install -r requirements.txt

echo ""
echo "================================================"
echo "Setup complete! Ready to run:"
echo "================================================"
echo ""
echo "1. Start backend:"
echo "   python energy_backend.py"
echo ""
echo "2. In another terminal, serve frontend:"
echo "   python -m http.server 8000"
echo ""
echo "3. Open browser:"
echo "   http://localhost:8000"
echo ""
echo "================================================"
