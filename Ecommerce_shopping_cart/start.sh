#!/bin/bash

echo "========================================"
echo "    CartConquer E-commerce Server"
echo "========================================"
echo ""
echo "Starting Python Flask Backend..."
echo ""
echo "Make sure you have Python installed and"
echo "dependencies installed with: pip install -r requirements.txt"
echo ""
echo "Server will be available at: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the server"
echo "========================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    if ! command -v python &> /dev/null; then
        echo "Error: Python is not installed or not in PATH"
        echo "Please install Python 3.8+ and try again"
        exit 1
    else
        python app.py
    fi
else
    python3 app.py
fi
