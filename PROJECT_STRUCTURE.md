# Futuro Skills Academy Website - Project Structure

## 📁 Directory Organization

This project has been organized into a clean, professional structure for better maintainability and development workflow.

### Root Directory
```
├── 📁 config/           # Configuration files
├── 📁 deployment/       # Deployment configurations
├── 📁 docs/            # Documentation files
├── 📁 scripts/         # Build and utility scripts
├── 📁 src/             # Source code
├── 📁 public/          # Static assets
├── 📁 dist/            # Build output
├── 📁 node_modules/     # Dependencies
├── 📄 package.json     # Project configuration
├── 📄 README.md        # Main project documentation
├── 📄 .env             # Environment variables
└── 📄 env.example      # Environment variables template
```

## 📁 Directory Details

### `/config/` - Configuration Files
Contains all project configuration files:
- `eslint.config.js` - ESLint configuration
- `postcss.config.js` - PostCSS configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `vite.config.ts` - Vite build tool configuration
- `tsconfig.json` - TypeScript main configuration
- `tsconfig.app.json` - TypeScript app configuration
- `tsconfig.node.json` - TypeScript node configuration

### `/deployment/` - Deployment Configurations
Contains deployment-related files:
- `vercel.json` - Vercel deployment configuration
- `production.env` - Production environment variables

### `/docs/` - Documentation
Contains all project documentation:
- `GOOGLE_SHEETS_INTEGRATION_GUIDE.md` - Google Sheets integration guide
- `PLESK_DEPLOYMENT_GUIDE.md` - Comprehensive Plesk deployment guide
- `plesk-deployment-guide.md` - Alternative Plesk guide
- `README_GITHUB_SETUP.md` - GitHub setup instructions

### `/scripts/` - Build and Utility Scripts
Contains all automation and utility scripts:
- `deploy.sh` - Automated deployment script
- `google-apps-script-code.js` - Google Apps Script code
- `push_to_github.sh` - GitHub push automation
- `setup-website.ps1` - Windows PowerShell setup script
- `setup-website.sh` - Linux/macOS setup script

### `/src/` - Source Code
Contains all application source code:
- `App.tsx` - Main application component
- `main.tsx` - Application entry point
- `index.css` - Global styles
- `vite-env.d.ts` - Vite environment types
- `components/` - React components
- `pages/` - Page components
- `contexts/` - React contexts

## 🚀 Development Commands

All commands now reference the organized configuration files:

```bash
# Development
npm run dev          # Start development server

# Building
npm run build        # Build for production

# Linting
npm run lint         # Run ESLint

# Type checking
npm run typecheck    # Run TypeScript type checking

# Preview
npm run preview      # Preview production build
```

## 📋 Benefits of This Organization

1. **Clean Root Directory**: Only essential files in the root
2. **Logical Grouping**: Related files are grouped together
3. **Easy Navigation**: Developers can quickly find what they need
4. **Scalability**: Easy to add new files in appropriate directories
5. **Professional Structure**: Follows industry best practices
6. **Maintainability**: Easier to maintain and update configurations

## 🔧 Configuration Updates

The following files have been updated to work with the new structure:
- `package.json` - Updated script paths to reference `/config/` directory
- `tsconfig.app.json` - Updated to reference `../src` directory
- `tsconfig.node.json` - Updated to reference `../config/vite.config.ts`

## 📝 Notes

- All functionality remains the same
- No breaking changes to the application
- All scripts and commands work as before
- Environment variables and build process unchanged
- Deployment configurations preserved

This organization makes the project more professional and easier to maintain while preserving all existing functionality.
