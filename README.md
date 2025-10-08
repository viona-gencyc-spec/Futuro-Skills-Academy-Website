# Futuro Skills Academy Website

A modern, responsive website for Futuro Skills Academy - a professional skills training platform offering courses in Digital Marketing and Graphic Design.

## 🚀 Features

- **Multilingual Support**: English and French language support
- **Dark/Light Theme**: Toggle between dark and light modes
- **Responsive Design**: Optimized for all device sizes
- **Modern UI/UX**: Built with React, TypeScript, and Tailwind CSS
- **Course Management**: Interactive course listings and enrollment forms
- **Contact Forms**: Integrated contact and enrollment forms

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **State Management**: React Context API
- **Build Tool**: Vite

## 📁 Project Structure

```
├── config/           # Configuration files
├── deployment/       # Deployment configurations
├── docs/            # Documentation files
├── scripts/         # Build and utility scripts
├── src/             # Source code
│   ├── components/  # React components
│   ├── contexts/    # React contexts
│   ├── pages/       # Page components
│   └── ...
├── public/          # Static assets
└── dist/            # Build output
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd futuro-skills-academy-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## 🎨 Customization

### Adding New Courses

Courses are defined in the `src/pages/Courses.tsx` file. To add a new course:

1. Add course data to the `courses` array
2. Update translations in `src/contexts/LanguageContext.tsx`
3. Add course modules and details as needed

### Styling

The project uses Tailwind CSS for styling. Custom styles can be added to:
- `src/index.css` for global styles
- Component files for component-specific styles

### Translations

All text content is managed through the `LanguageContext`. To add new translations:

1. Add keys to both `en` and `fr` objects in `src/contexts/LanguageContext.tsx`
2. Use the `t()` function in components to access translations

## 🚀 Deployment

The project is configured for deployment on various platforms:

- **Vercel**: Use the configuration in `deployment/vercel.json`
- **Plesk**: Follow the guide in `docs/PLESK_DEPLOYMENT_GUIDE.md`
- **Static Hosting**: Build the project and deploy the `dist` folder

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📚 Documentation

- [Google Sheets Integration Guide](docs/GOOGLE_SHEETS_INTEGRATION_GUIDE.md)
- [Plesk Deployment Guide](docs/PLESK_DEPLOYMENT_GUIDE.md)
- [GitHub Setup Guide](docs/README_GITHUB_SETUP.md)
- [Project Structure](PROJECT_STRUCTURE.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is private and proprietary to Futuro Skills Academy.

## 📞 Support

For support or questions, please contact the development team or refer to the documentation in the `docs/` directory.