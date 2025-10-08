#!/bin/bash
# Deployment script for Plesk
# This script should be run after Git pull

echo "Starting deployment process..."

# Navigate to the project directory
cd /var/www/vhosts/futuroskillsacademy.com/httpdocs

# Check if Node.js is available
if command -v node &> /dev/null; then
    echo "Node.js found, building project..."
    
    # Install dependencies
    npm install
    
    # Build the project
    npm run build
    
    # Copy built files to httpdocs root
    cp -r dist/* ./
    
    echo "Build completed successfully!"
else
    echo "Node.js not available, using pre-built files..."
    
    # If Node.js is not available, we'll need to upload pre-built files
    echo "Please upload the dist/ folder contents manually"
fi

echo "Deployment completed!"