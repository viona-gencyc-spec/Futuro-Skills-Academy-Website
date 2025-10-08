# Website Configuration Script for Google Sheets Integration
Write-Host "🚀 Configuring your website for Google Sheets integration..." -ForegroundColor Green

# Create .env file from example
if (-not (Test-Path ".env")) {
    Write-Host "📝 Creating .env file..." -ForegroundColor Yellow
    Copy-Item "env.example" ".env"
    Write-Host "✅ .env file created successfully!" -ForegroundColor Green
} else {
    Write-Host "⚠️  .env file already exists" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🔧 Next steps to complete the setup:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. 📋 Deploy your Google Apps Script as a Web App:" -ForegroundColor White
Write-Host "   - Go to your Google Apps Script project" -ForegroundColor Gray
Write-Host "   - Click 'Deploy' → 'New deployment'" -ForegroundColor Gray
Write-Host "   - Select 'Web app' as type" -ForegroundColor Gray
Write-Host "   - Set 'Execute as': Me" -ForegroundColor Gray
Write-Host "   - Set 'Who has access': Anyone" -ForegroundColor Gray
Write-Host "   - Click 'Deploy'" -ForegroundColor Gray
Write-Host ""
Write-Host "2. 📝 Update your .env file:" -ForegroundColor White
Write-Host "   - Copy the Web App URL from the deployment" -ForegroundColor Gray
Write-Host "   - Replace 'YOUR_SCRIPT_ID' in .env with your actual script ID" -ForegroundColor Gray
Write-Host "   - The URL should look like: https://script.google.com/macros/s/ACTUAL_ID/exec" -ForegroundColor Gray
Write-Host ""
Write-Host "3. 🔄 Restart your development server:" -ForegroundColor White
Write-Host "   - Stop your current server (Ctrl+C)" -ForegroundColor Gray
Write-Host "   - Run: npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "4. 🧪 Test the integration:" -ForegroundColor White
Write-Host "   - Go to your courses page" -ForegroundColor Gray
Write-Host "   - Fill out the enrollment form" -ForegroundColor Gray
Write-Host "   - Check your Google Spreadsheet for the data" -ForegroundColor Gray
Write-Host ""
Write-Host "🎉 Your website is ready for Google Sheets integration!" -ForegroundColor Green
