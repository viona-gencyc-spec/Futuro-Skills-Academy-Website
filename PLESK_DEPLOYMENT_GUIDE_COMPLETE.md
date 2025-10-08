# 🚀 Complete Plesk Deployment Guide - Futuro Skills Academy

## 📋 Project Overview
- **Project**: React + Vite + TypeScript website
- **Domain**: `futuroskillsacademy.com`
- **Repository**: `https://github.com/viona-gencyc-spec/Futuro-Skills-Academy-Website.git`
- **Features**: Google Sheets integration, multi-language support, responsive design

## ✅ Prerequisites Checklist
- [ ] Plesk hosting account with domain access
- [ ] Domain `futuroskillsacademy.com` configured in Plesk
- [ ] GitHub repository access
- [ ] Google Apps Script deployed and accessible
- [ ] Node.js support (check with hosting provider)

## 🎯 Deployment Methods (Choose One)

### Method 1: Git Integration (Recommended) ⭐

#### Step 1: Prepare Your Repository
```bash
# In your local project directory
git add .
git commit -m "Production deployment ready"
git push origin main
```

#### Step 2: Configure Plesk Git Integration
1. **Login to Plesk Control Panel**
2. **Select Domain**: `futuroskillsacademy.com`
3. **Navigate to "Git"** (left sidebar)
4. **Click "Add Repository"**
5. **Configure Repository Settings**:
   ```
   Repository URL: https://github.com/viona-gencyc-spec/Futuro-Skills-Academy-Website.git
   Branch: main
   Deployment Path: httpdocs
   Enable Auto-Deploy: ✅ (if available)
   ```

#### Step 3: Build Configuration
If Node.js is available in Plesk:
- The build process will run automatically
- Files will be deployed to `httpdocs`

If Node.js is NOT available:
- Use Method 2 (Manual Upload)

---

### Method 2: Manual Upload (Most Reliable) 🔧

#### Step 1: Build Your Project Locally
```bash
# Install dependencies
npm install

# Build for production
npm run build
```

#### Step 2: Prepare Files for Upload
After building, you'll have these files in the `dist/` folder:
- `index.html` (main page)
- `assets/` folder (CSS, JS, images)
- `_redirects` (for routing)

#### Step 3: Upload via Plesk File Manager
1. **Login to Plesk Control Panel**
2. **Go to "File Manager"**
3. **Navigate to `httpdocs` folder**
4. **Upload these files/folders**:
   ```
   dist/index.html → index.html
   dist/assets/ → assets/
   dist/_redirects → _redirects
   .htaccess (from project root)
   deployment/production.env → .env
   ```

#### Step 4: Set File Permissions
1. **Select all uploaded files**
2. **Set permissions**:
   - Files: `644`
   - Folders: `755`

---

### Method 3: SSH Deployment (If SSH Access Available) 💻

#### Step 1: Connect via SSH
```bash
ssh your-username@futuroskillsacademy.com
```

#### Step 2: Clone and Build
```bash
# Navigate to domain directory
cd /var/www/vhosts/futuroskillsacademy.com/

# Clone repository
git clone https://github.com/viona-gencyc-spec/Futuro-Skills-Academy-Website.git
cd Futuro-Skills-Academy-Website

# Install dependencies
npm install

# Build project
npm run build

# Copy files to httpdocs
cp -r dist/* ../httpdocs/
cp .htaccess ../httpdocs/
cp deployment/production.env ../httpdocs/.env

# Set permissions
chmod 644 ../httpdocs/*
chmod 755 ../httpdocs/assets/
```

---

## 🔧 Essential Configuration Files

### 1. Environment Variables (`.env`)
Upload `deployment/production.env` as `.env` to `httpdocs/`:
```env
VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycbzaGsGvtjldHLxZtp3JMFoQV7RXLnphbyduRJT7JlDWU6qqX4KBNbqgu5dOqxwM2R6u/exec
```

### 2. Apache Configuration (`.htaccess`)
Upload `.htaccess` to `httpdocs/` for:
- React Router support
- Security headers
- Asset caching
- GZIP compression

### 3. Build Configuration (`vite.config.ts`)
Your current configuration is production-ready:
- Output directory: `dist`
- Assets directory: `assets`
- Source maps disabled for production
- Optimized chunking

---

## 🧪 Post-Deployment Testing

### Step 1: Basic Functionality Test
1. **Visit**: `https://futuroskillsacademy.com`
2. **Check**: All pages load correctly
3. **Verify**: Navigation works properly
4. **Test**: Mobile responsiveness

### Step 2: Google Sheets Integration Test
1. **Navigate to**: Courses page
2. **Fill out**: Enrollment form
3. **Submit**: Form data
4. **Verify**: Data appears in Google Spreadsheet

### Step 3: Technical Verification
1. **Open**: Browser Developer Tools (F12)
2. **Check**: Console tab for errors
3. **Monitor**: Network tab for failed requests
4. **Verify**: SSL certificate is active

---

## 🔍 Troubleshooting Guide

### Common Issues & Solutions

#### ❌ Issue: 404 Errors on Page Refresh
**Cause**: Missing `.htaccess` file
**Solution**: 
1. Upload `.htaccess` to `httpdocs/`
2. Verify Apache mod_rewrite is enabled
3. Check file permissions (644)

#### ❌ Issue: Google Sheets Integration Not Working
**Causes & Solutions**:
1. **Missing `.env` file**: Upload `production.env` as `.env`
2. **Wrong URL**: Verify Google Apps Script URL is correct
3. **CORS errors**: Check Google Apps Script permissions
4. **Script not deployed**: Redeploy Google Apps Script with "Anyone" access

#### ❌ Issue: Assets Not Loading (CSS/JS/Images)
**Solutions**:
1. **Check file permissions**: Files (644), Folders (755)
2. **Verify `assets/` folder**: Ensure it's uploaded correctly
3. **Check `.htaccess`**: Verify cache rules are working
4. **Clear browser cache**: Hard refresh (Ctrl+F5)

#### ❌ Issue: Build Process Fails
**Solutions**:
1. **Use Method 2**: Manual upload instead
2. **Contact hosting provider**: Ask about Node.js support
3. **Build locally**: Upload `dist/` folder contents

#### ❌ Issue: SSL Certificate Problems
**Solutions**:
1. **Check SSL status**: In Plesk SSL/TLS section
2. **Force HTTPS**: Update `.htaccess` with redirect rules
3. **Contact support**: If certificate issues persist

---

## 📁 File Structure After Deployment

Your `httpdocs/` folder should contain:
```
httpdocs/
├── index.html              # Main HTML file
├── .env                    # Environment variables
├── .htaccess              # Apache configuration
├── _redirects             # Routing rules
└── assets/                # Static assets
    ├── index-CJlfV2Wn.js  # Main JavaScript bundle
    ├── index-B6MT_ngP.css # Main CSS bundle
    ├── logo.png           # Logo image
    └── logo-2.png         # Secondary logo
```

---

## 🚀 Quick Deployment Commands

### For Local Build:
```bash
npm install
npm run build
```

### For Git Push:
```bash
git add .
git commit -m "Deploy to production"
git push origin main
```

### For File Upload (if using File Manager):
1. Build locally first
2. Upload `dist/` contents to `httpdocs/`
3. Upload `.htaccess` and `.env` files
4. Set permissions

---

## ✅ Success Checklist

After deployment, verify:
- [ ] Website loads at `https://futuroskillsacademy.com`
- [ ] All pages navigate correctly (Home, About, Courses, Contact)
- [ ] Enrollment form submits successfully
- [ ] Data appears in Google Sheets
- [ ] No console errors in browser
- [ ] Mobile responsiveness works
- [ ] SSL certificate is active and valid
- [ ] Page load speed is acceptable
- [ ] All images and assets load properly

---

## 📞 Support & Next Steps

### If You Need Help:
1. **Check Plesk Documentation**: Git integration guides
2. **Contact Hosting Provider**: Node.js support questions
3. **Verify Google Apps Script**: Permissions and deployment
4. **Test Locally First**: Ensure everything works before deployment

### Performance Optimization:
1. **Enable GZIP**: Already configured in `.htaccess`
2. **Set Cache Headers**: Already configured for assets
3. **Monitor Performance**: Use browser dev tools
4. **Consider CDN**: For better global performance

---

## 🎉 Congratulations!

Your Futuro Skills Academy website with Google Sheets integration is now live! 

**Live URL**: `https://futuroskillsacademy.com`

Remember to:
- Monitor the website regularly
- Update content as needed
- Keep Google Apps Script URL current
- Backup your configuration files

---

*This guide covers all deployment methods for your React + Vite project. Choose the method that works best with your hosting setup and technical access level.*
