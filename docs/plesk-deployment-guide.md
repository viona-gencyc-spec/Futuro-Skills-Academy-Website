# Plesk Deployment Guide for Futuro Skills Academy

## Current Issue
- Git directory doesn't exist: `/var/www/vhosts/futuroskillsacademy.com/git/Futuro-Skills-Academy-Website`
- Need to initialize Git repository in Plesk

## Solution Options

### Option 1: Use Plesk Git Integration
1. **Go to Git section** in Plesk
2. **Click "Add Repository"** or **"Import from Git"**
3. **Enter Repository URL**: `https://github.com/viona-gencyc-spec/Futuro-Skills-Academy-Website.git`
4. **Set Branch**: `main`
5. **Set Deployment Path**: `httpdocs`
6. **Enable Auto-Deploy** if available

### Option 2: Manual Git Setup via SSH
If you have SSH access:
```bash
cd /var/www/vhosts/futuroskillsacademy.com/
git clone https://github.com/viona-gencyc-spec/Futuro-Skills-Academy-Website.git
cd Futuro-Skills-Academy-Website
npm install
npm run build
cp -r dist/* ../httpdocs/
```

### Option 3: Use Plesk File Manager + GitHub
1. **Download ZIP** from GitHub: https://github.com/viona-gencyc-spec/Futuro-Skills-Academy-Website/archive/refs/heads/main.zip
2. **Upload to Plesk** via File Manager
3. **Extract in httpdocs**
4. **Run build commands** (if Node.js is available)

## Recommended Next Steps
1. Try **Option 1** first (Plesk Git Integration)
2. If that fails, use **Option 3** (Manual upload)
3. Contact your hosting provider if Git integration isn't working

## Files Ready for Deployment
- `index.html` (main page)
- `.htaccess` (routing configuration)
- `assets/` folder (CSS, JS, images)


