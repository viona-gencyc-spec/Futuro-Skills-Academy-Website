#!/bin/bash

# Website Configuration Script for Google Sheets Integration
echo "🚀 Configuring your website for Google Sheets integration..."

# Create .env file from example
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp env.example .env
    echo "✅ .env file created successfully!"
else
    echo "⚠️  .env file already exists"
fi

echo ""
echo "🔧 Next steps to complete the setup:"
echo ""
echo "1. 📋 Deploy your Google Apps Script as a Web App:"
echo "   - Go to your Google Apps Script project"
echo "   - Click 'Deploy' → 'New deployment'"
echo "   - Select 'Web app' as type"
echo "   - Set 'Execute as': Me"
echo "   - Set 'Who has access': Anyone"
echo "   - Click 'Deploy'"
echo ""
echo "2. 📝 Update your .env file:"
echo "   - Copy the Web App URL from the deployment"
echo "   - Replace 'YOUR_SCRIPT_ID' in .env with your actual script ID"
echo "   - The URL should look like: https://script.google.com/macros/s/ACTUAL_ID/exec"
echo ""
echo "3. 🔄 Restart your development server:"
echo "   - Stop your current server (Ctrl+C)"
echo "   - Run: npm run dev"
echo ""
echo "4. 🧪 Test the integration:"
echo "   - Go to your courses page"
echo "   - Fill out the enrollment form"
echo "   - Check your Google Spreadsheet for the data"
echo ""
echo "🎉 Your website is ready for Google Sheets integration!"
