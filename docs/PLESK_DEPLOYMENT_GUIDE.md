# Complete Plesk Deployment Guide for Futuro Skills Academy

## 🎯 Overview
This guide will help you deploy your React + Vite website with Google Sheets integration to Plesk hosting.

## 📋 Prerequisites
- ✅ Plesk hosting account
- ✅ Domain: `futuroskillsacademy.com`
- ✅ GitHub repository: `https://github.com/viona-gencyc-spec/Futuro-Skills-Academy-Website.git`
- ✅ Google Apps Script deployed and working

## 🚀 Deployment Methods

### Method 1: Git Integration (Recommended)

#### Step 1: Prepare Repository
1. **Push latest code to GitHub**:
   ```bash
   git add .
   git commit -m "Ready for production deployment"
   git push origin main
   ```

#### Step 2: Plesk Git Setup
1. **Login to Plesk Control Panel**
2. **Select your domain**: `futuroskillsacademy.com`
3. **Navigate to "Git"** (left sidebar)
4. **Click "Add Repository"**
5. **Configure repository**:
   - **Repository URL**: `https://github.com/viona-gencyc-spec/Futuro-Skills-Academy-Website.git`
   - **Branch**: `main`
   - **Deployment Path**: `httpdocs`
   - **Enable Auto-Deploy**: ✅

#### Step 3: Build Process
1. **Check if Node.js is available** in Plesk
2. **If available**: The build process will run automatically
3. **If not available**: Use Method 2 (Manual Upload)

### Method 2: Manual Upload (If Git Integration Fails)

#### Step 1: Build Locally
```bash
npm run build
```

#### Step 2: Upload Files
1. **Login to Plesk Control Panel**
2. **Go to "File Manager"**
3. **Navigate to `httpdocs` folder**
4. **Upload these files/folders**:
   - `dist/index.html` → `index.html`
   - `dist/assets/` → `assets/`
   - `dist/_redirects` → `_redirects`
   - `.htaccess` (from project root)
   - `production.env` → `.env`

#### Step 3: Set Permissions
1. **Set file permissions**:
   - Files: `644`
   - Folders: `755`

### Method 3: SSH Deployment (If SSH Access Available)

#### Step 1: Connect via SSH
```bash
ssh your-username@futuroskillsacademy.com
```

#### Step 2: Clone Repository
```bash
cd /var/www/vhosts/futuroskillsacademy.com/
git clone https://github.com/viona-gencyc-spec/Futuro-Skills-Academy-Website.git
cd Futuro-Skills-Academy-Website
```

#### Step 3: Build and Deploy
```bash
# Install dependencies
npm install

# Build the project
npm run build

# Copy files to httpdocs
cp -r dist/* ../httpdocs/
cp .htaccess ../httpdocs/
cp production.env ../httpdocs/.env

# Set permissions
chmod 644 ../httpdocs/*
chmod 755 ../httpdocs/assets/
```

## 🔧 Configuration

### Environment Variables
1. **Upload `production.env`** to `httpdocs` folder
2. **Rename it to `.env`**
3. **Verify the Google Apps Script URL** is correct

### .htaccess Configuration
1. **Upload `.htaccess`** to `httpdocs` folder
2. **This ensures**:
   - React Router works properly
   - Static assets are cached
   - Security headers are set

## 🧪 Testing After Deployment

### Step 1: Basic Functionality
1. **Visit your website**: `https://futuroskillsacademy.com`
2. **Check all pages load** correctly
3. **Verify navigation** works

### Step 2: Google Sheets Integration
1. **Go to Courses page**
2. **Fill out enrollment form**
3. **Submit the form**
4. **Check Google Spreadsheet** for new data

### Step 3: Console Testing
1. **Open browser Developer Tools** (F12)
2. **Check Console tab** for any errors
3. **Check Network tab** for successful requests

## 🔍 Troubleshooting

### Common Issues

#### Issue: 404 Errors on Page Refresh
**Solution**: Ensure `.htaccess` is uploaded and configured correctly

#### Issue: Google Sheets Integration Not Working
**Solutions**:
1. **Check `.env` file** is uploaded and contains correct URL
2. **Verify Google Apps Script** is deployed with "Anyone" access
3. **Check browser console** for CORS errors

#### Issue: Assets Not Loading
**Solutions**:
1. **Check file permissions** (644 for files, 755 for folders)
2. **Verify `assets/` folder** is uploaded correctly
3. **Check `.htaccess`** cache rules

#### Issue: Build Process Fails
**Solutions**:
1. **Use Method 2** (Manual Upload) instead
2. **Contact hosting provider** about Node.js support
3. **Build locally** and upload `dist/` folder

## 📞 Support

### If You Need Help
1. **Check Plesk documentation** for Git integration
2. **Contact your hosting provider** for Node.js support
3. **Verify Google Apps Script** permissions

### Files to Upload
- `dist/index.html` → `index.html`
- `dist/assets/` → `assets/`
- `dist/_redirects` → `_redirects`
- `.htaccess`
- `production.env` → `.env`

## ✅ Success Checklist

After deployment, verify:
- [ ] Website loads at `https://futuroskillsacademy.com`
- [ ] All pages navigate correctly
- [ ] Forms submit successfully
- [ ] Data appears in Google Sheets
- [ ] No console errors
- [ ] Mobile responsiveness works
- [ ] SSL certificate is active

## 🎉 Congratulations!

Your Futuro Skills Academy website with Google Sheets integration is now live!
