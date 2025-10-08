# Complete Guide: Linking Course Registration Forms with Google Sheets

This comprehensive guide will walk you through setting up Google Sheets integration for your Futuro Skills Academy course registration forms using Google Apps Script. Each course will have its own separate sheet for organized data collection.

## 🎯 What This Guide Accomplishes

- ✅ **Separate Spreadsheets**: Digital Marketing Mastery and Graphic Design get their own spreadsheets
- ✅ **Automatic Organization**: Forms automatically route to the correct spreadsheet
- ✅ **Real-time Data**: Instant saving of enrollment data
- ✅ **Professional Setup**: Production-ready with error handling
- ✅ **Easy Maintenance**: Simple to add new courses later

## 📋 Table of Contents
1. [Quick Start (5 minutes)](#quick-start-5-minutes)
2. [Detailed Setup Guide](#detailed-setup-guide)
3. [Testing Your Integration](#testing-your-integration)
4. [Troubleshooting](#troubleshooting)
5. [Advanced Features](#advanced-features)
6. [Maintenance & Support](#maintenance--support)

---

## 🚀 Quick Start (5 minutes)

### Step 1: Create Google Spreadsheets
1. Go to [Google Sheets](https://sheets.google.com) → Create **2 new spreadsheets**:
   - **"Digital Marketing Mastery - Registrations"**
   - **"Graphic Design - Registrations"**
2. Copy the Spreadsheet IDs from both URLs (between `/d/` and `/edit`)

### Step 2: Set Up Google Apps Script
1. Go to [Google Apps Script](https://script.google.com) → New Project
2. Replace the default code with the code from `google-apps-script-code.js`
3. Update both Spreadsheet IDs in the configuration
4. Save the project as **"Course Registration Handler"**

### Step 3: Deploy Web App
1. Click **Deploy** → **New deployment**
2. Type: **Web app**
3. Execute as: **Me**
4. Who has access: **Anyone**
5. Click **Deploy** and copy the Web App URL

### Step 4: Configure Your Website
1. Copy `env.example` to `.env`
2. Add your Web App URL: `VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec`
3. Restart your dev server: `npm run dev`

### Step 5: Test It!
1. Go to your courses page
2. Fill out the enrollment form for Digital Marketing Mastery
3. Submit and check your **Digital Marketing spreadsheet**
4. Fill out the enrollment form for Graphic Design
5. Submit and check your **Graphic Design spreadsheet**
6. You should see data in the correct spreadsheets!

---

## 📖 Detailed Setup Guide

### Prerequisites
- Google account with access to Sheets and Apps Script
- Your website already running locally or deployed
- Basic understanding of copy/paste operations

### Step 1: Create Google Spreadsheets

#### 1.1 Create Two New Spreadsheets
1. Navigate to [Google Sheets](https://sheets.google.com)
2. Click **"Blank"** to create the first spreadsheet
3. Rename it to: **"Digital Marketing Mastery - Registrations"**
4. Create another spreadsheet by clicking **"Blank"** again
5. Rename the second one to: **"Graphic Design - Registrations"**

#### 1.2 Get Your Spreadsheet IDs
1. Look at your first spreadsheet URL:
   ```
   https://docs.google.com/spreadsheets/d/1ABC123DEF456GHI789JKL/edit#gid=0
   ```
2. Copy the long string between `/d/` and `/edit`:
   ```
   1ABC123DEF456GHI789JKL
   ```
3. Do the same for your second spreadsheet:
   ```
   https://docs.google.com/spreadsheets/d/2XYZ789ABC123DEF456/edit#gid=0
   ```
   Copy: `2XYZ789ABC123DEF456`
4. **Save both IDs** - you'll need them for the Apps Script configuration

### Step 2: Set Up Google Apps Script

#### 2.1 Create New Apps Script Project
1. Go to [Google Apps Script](https://script.google.com)
2. Click **"New project"**
3. You'll see a default `Code.gs` file with some sample code

#### 2.2 Replace the Code
1. **Delete all existing code** in the `Code.gs` file
2. **Copy the entire contents** of `google-apps-script-code.js` from your project
3. **Paste it** into the Apps Script editor
4. **Save** the project (Ctrl+S or Cmd+S)
5. **Name your project**: "Course Registration Handler"

#### 2.3 Configure the Script
1. In the Apps Script editor, find the `CONFIG` object at the top (around line 7)
2. Replace the placeholder IDs with your actual Spreadsheet IDs:

```javascript
const CONFIG = {
  // Separate spreadsheet IDs for each course
  SPREADSHEETS: {
    'Digital Marketing Mastery': '1ABC123DEF456GHI789JKL', // ← Your Digital Marketing spreadsheet ID
    'Graphic Design': '2XYZ789ABC123DEF456', // ← Your Graphic Design spreadsheet ID
    // Add more courses as needed
  },
  
  // Default spreadsheet ID for unknown courses
  DEFAULT_SPREADSHEET_ID: '1ABC123DEF456GHI789JKL', // ← Use one of your spreadsheet IDs
  
  // Sheet names within each spreadsheet
  SHEET_NAME: 'Registrations'
};
```

#### 2.4 Test Your Configuration
1. In the Apps Script editor, click **"Run"** next to the `testSetup` function
2. Grant permissions when prompted
3. Check the **"Executions"** tab to see if it ran successfully
4. You should see: "Setup test completed successfully"

### Step 3: Deploy the Web App

#### 3.1 Create Deployment
1. In the Apps Script editor, click **"Deploy"** → **"New deployment"**
2. Click the **gear icon** next to "Type" and select **"Web app"**
3. Configure the deployment:
   - **Description**: "Course Registration Form Handler"
   - **Execute as**: "Me"
   - **Who has access**: "Anyone" ⚠️ **Important: This allows your website to submit data**
4. Click **"Deploy"**

#### 3.2 Get Your Web App URL
1. After deployment, you'll see a **Web App URL**
2. It looks like: `https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec`
3. **Copy this URL** - you'll need it for your website configuration

#### 3.3 Authorize the Script
1. When prompted, click **"Review permissions"**
2. Choose your Google account
3. Click **"Advanced"** → **"Go to [Project Name] (unsafe)"**
4. Click **"Allow"**

### Step 4: Configure Your Website

#### 4.1 Set Environment Variable
1. **Copy** the `.env` file from `env.example`:
   ```bash
   cp env.example .env
   ```

2. **Edit** the `.env` file and add your Google Apps Script URL:
   ```
   VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```

#### 4.2 Restart Your Development Server
```bash
npm run dev
```

---

## 🧪 Testing Your Integration

### Test 1: Main Enrollment Form
1. **Navigate** to your website's courses page
2. **Scroll down** to the enrollment form section
3. **Fill out the form** with test data:
   - Name: Test User
   - Email: test@example.com
   - Phone: +1234567890
   - Course: Digital Marketing Mastery
   - Study Plan: Weekday
   - Message: This is a test submission
4. **Click Submit**
5. **Check your Google Spreadsheet** - you should see a new sheet called "Digital_Marketing_Registrations"

### Test 2: Modal Form
1. **Click on a course card** to open the modal
2. **Fill out the modal form** with different test data:
   - Name: Modal Test User
   - Email: modal@example.com
   - Phone: +0987654321
   - Course: Graphic Design
   - Study Plan: Weekend
3. **Click Submit**
4. **Check your Google Spreadsheet** - you should see a new sheet called "Graphic_Design_Registrations"

### Test 3: Verify Data Structure
Each sheet should have these columns:
- **Timestamp** - When the form was submitted
- **Full Name** - Student's name
- **Email** - Contact email
- **Phone** - Phone number
- **Course** - Course name
- **Study Plan** - Preferred schedule
- **Message** - Additional comments
- **Status** - Registration status (Pending)

### Expected Results
✅ **Digital Marketing Mastery** enrollments → `Digital Marketing Mastery - Registrations` spreadsheet  
✅ **Graphic Design** enrollments → `Graphic Design - Registrations` spreadsheet  
✅ **Headers automatically created** with proper formatting  
✅ **Data properly formatted** and timestamped  
✅ **Each spreadsheet has its own "Registrations" sheet**  

---

## 🔧 Troubleshooting

### Common Issues & Solutions

#### ❌ "Google Apps Script URL not configured" Error
**Problem**: The environment variable isn't set correctly  
**Solution**: 
1. Check your `.env` file has the correct URL
2. Restart your development server: `npm run dev`
3. Verify the URL format: `https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec`

#### ❌ CORS Errors in Browser Console
**Problem**: Cross-origin request blocked  
**Solution**: 
1. Ensure your Google Apps Script is deployed with **"Anyone"** access
2. Check that the Web App URL is correct
3. Try redeploying the Apps Script

#### ❌ "Missing required fields" Error
**Problem**: Form data isn't being sent properly  
**Solution**: 
1. Check browser console for JavaScript errors
2. Verify all form fields have proper `name` attributes
3. Ensure the form submission is working locally first

#### ❌ Spreadsheet Not Found Error
**Problem**: Apps Script can't access your spreadsheet  
**Solution**: 
1. Double-check the Spreadsheet ID is correct
2. Ensure the spreadsheet is shared with your Google account
3. Run the `testSetup()` function in Apps Script to verify access

#### ❌ Sheet Not Created
**Problem**: New sheets aren't being created automatically  
**Solution**: 
1. Check Apps Script execution logs for errors
2. Verify course names match exactly between your website and Apps Script
3. Ensure the `SPREADSHEETS` configuration has correct IDs
4. Make sure both spreadsheets are accessible by your Google account

### Debugging Steps

#### 1. Check Apps Script Logs
1. Go to your Apps Script project
2. Click **"Executions"** tab
3. Look for any failed executions or error messages
4. Click on failed executions to see detailed error logs

#### 2. Test the Script Directly
1. In Apps Script, run the `testSetup()` function
2. This will verify your configuration and spreadsheet access
3. Check the execution log for success/failure messages

#### 3. Check Browser Console
1. Open browser developer tools (F12)
2. Go to the **Console** tab
3. Submit a form and look for any JavaScript errors
4. Check the **Network** tab to see if the request is being sent

#### 4. Verify Environment Variables
1. In your browser console, type: `console.log(import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL)`
2. This should show your Google Apps Script URL
3. If it shows `undefined`, your environment variable isn't set correctly

---

## 🚀 Advanced Features

### 1. Email Notifications
Get notified when someone enrolls by adding this to your Apps Script:

```javascript
function sendEmailNotification(data) {
  const subject = `🎓 New Course Registration: ${data.course}`;
  const body = `
    📝 New enrollment received:
    
    👤 Name: ${data.name}
    📧 Email: ${data.email}
    📱 Phone: ${data.phone}
    🎯 Course: ${data.course}
    📅 Study Plan: ${data.plan}
    💬 Message: ${data.message}
    
    ⏰ Submitted: ${new Date().toLocaleString()}
  `;
  
  MailApp.sendEmail({
    to: 'your-email@example.com', // ← Change this to your email
    subject: subject,
    body: body
  });
}
```

Then call it in your `doPost` function after adding data to the sheet.

### 2. Data Validation & Security
Add enhanced validation to your Apps Script:

```javascript
function validateSubmission(data) {
  const errors = [];
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    errors.push('Invalid email format');
  }
  
  // Phone validation
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
    errors.push('Invalid phone number');
  }
  
  // Name validation
  if (data.name.length < 2) {
    errors.push('Name must be at least 2 characters');
  }
  
  return errors;
}
```

### 3. Duplicate Prevention
Prevent duplicate registrations:

```javascript
function isDuplicateRegistration(email, course) {
  const sheet = getOrCreateSheet(course);
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][2] === email) { // Email is in column 3 (index 2)
      return true;
    }
  }
  return false;
}
```

### 4. Analytics Dashboard
Create a summary sheet with registration statistics:

```javascript
function createAnalyticsDashboard() {
  const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  let analyticsSheet = spreadsheet.getSheetByName('📊 Analytics');
  
  if (!analyticsSheet) {
    analyticsSheet = spreadsheet.insertSheet('📊 Analytics');
  }
  
  const stats = getRegistrationStats();
  
  // Add analytics data
  analyticsSheet.getRange('A1').setValue('📊 Course Registration Analytics');
  analyticsSheet.getRange('A1').setFontSize(16).setFontWeight('bold');
  
  analyticsSheet.getRange('A3').setValue('Course');
  analyticsSheet.getRange('B3').setValue('Total Registrations');
  analyticsSheet.getRange('C3').setValue('Last Updated');
  
  // Format headers
  analyticsSheet.getRange('A3:C3').setFontWeight('bold').setBackground('#4285f4').setFontColor('white');
  
  let row = 4;
  Object.keys(stats).forEach(course => {
    analyticsSheet.getRange(`A${row}`).setValue(course);
    analyticsSheet.getRange(`B${row}`).setValue(stats[course].totalRegistrations);
    analyticsSheet.getRange(`C${row}`).setValue(stats[course].lastUpdated);
    row++;
  });
  
  // Auto-resize columns
  analyticsSheet.autoResizeColumns(1, 3);
}
```

### 5. Automatic Backup
Set up daily backups of your registration data:

```javascript
function createDailyBackup() {
  const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  const today = new Date().toISOString().split('T')[0];
  const backupName = `Backup_${today}`;
  
  // Create a copy of the entire spreadsheet
  const backup = DriveApp.getFileById(CONFIG.SPREADSHEET_ID).makeCopy(backupName);
  
  console.log(`Daily backup created: ${backupName}`);
}
```

---

## 🛠️ Maintenance & Support

### Regular Maintenance Tasks

#### Weekly
- ✅ **Check Apps Script logs** for any errors
- ✅ **Monitor form submissions** to ensure they're working
- ✅ **Review registration data** for quality

#### Monthly
- ✅ **Test all forms** to ensure they're working properly
- ✅ **Update course list** if you add new courses
- ✅ **Clean up test data** if needed
- ✅ **Review analytics** and registration trends

#### Quarterly
- ✅ **Backup registration data**
- ✅ **Review and update security settings**
- ✅ **Plan for scaling** if registration volume increases

### Adding New Courses

When you add a new course to your website:

1. **Create a new spreadsheet** for the course in Google Sheets
2. **Update your website** with the new course
3. **Update the Apps Script** configuration:
   ```javascript
   SPREADSHEETS: {
     'Digital Marketing Mastery': '1ABC123DEF456GHI789JKL',
     'Graphic Design': '2XYZ789ABC123DEF456',
     'New Course Name': '3NEW123ABC456DEF789', // ← Add this line with new spreadsheet ID
   }
   ```
4. **Redeploy** the Apps Script
5. **Test** the new course form

### Scaling Considerations

#### For High Volume (100+ registrations/day)
- Consider using Google Cloud Functions instead of Apps Script
- Implement rate limiting to prevent spam
- Use a proper database for better performance
- Set up automated monitoring and alerts

#### For Multiple Websites
- Create separate Apps Script projects for each website
- Use different spreadsheets for different brands
- Implement proper access controls

### Security Best Practices

1. **Regular Access Review**: Check who has access to your spreadsheet monthly
2. **Data Validation**: Always validate data on both client and server side
3. **Rate Limiting**: Consider implementing rate limiting for high-traffic sites
4. **Backup Strategy**: Regular backups of your registration data
5. **Monitoring**: Set up alerts for unusual activity

---

## 📞 Support & Resources

### Getting Help

If you encounter issues not covered in this guide:

1. **Check the logs**: Apps Script execution logs and browser console
2. **Google Apps Script Documentation**: [Official Docs](https://developers.google.com/apps-script)
3. **Google Sheets API**: [Sheets API Docs](https://developers.google.com/sheets/api)
4. **Community Support**: [Google Apps Script Community](https://developers.google.com/apps-script/community)

### Useful Resources

- **Google Apps Script Editor**: [script.google.com](https://script.google.com)
- **Google Sheets**: [sheets.google.com](https://sheets.google.com)
- **Apps Script Documentation**: [developers.google.com/apps-script](https://developers.google.com/apps-script)

### Quick Reference

| Task | Location | Action |
|------|----------|--------|
| Update Spreadsheet IDs | Apps Script `CONFIG.SPREADSHEETS` | Replace placeholder IDs with actual IDs |
| Add New Course | Apps Script `SPREADSHEETS` | Add new course with spreadsheet ID |
| Set Web App URL | Website `.env` file | Add `VITE_GOOGLE_APPS_SCRIPT_URL` |
| Test Configuration | Apps Script | Run `testSetup()` function |
| Check Logs | Apps Script | Go to "Executions" tab |
| Debug Forms | Browser | Open Developer Tools (F12) |

---

## 🎉 Congratulations!

You now have a fully functional Google Sheets integration for your course registration forms! 

**What you've accomplished:**
- ✅ Separate spreadsheets for Digital Marketing Mastery and Graphic Design
- ✅ Automatic data organization and formatting
- ✅ Real-time form submission to Google Sheets
- ✅ Professional error handling and user feedback
- ✅ Scalable system ready for additional courses

**Next steps:**
1. Monitor your first few registrations
2. Set up email notifications if desired
3. Create analytics dashboards for insights
4. Plan for future course additions

Your Futuro Skills Academy now has a professional, automated registration system! 🚀
