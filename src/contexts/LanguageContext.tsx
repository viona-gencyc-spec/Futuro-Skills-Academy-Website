import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.courses': 'Courses',
    'nav.contact': 'Contact',
    
    // Home Page
    'home.hero.title': 'Shape Your Future with',
    'home.hero.subtitle': 'Professional Skills Training',
    'home.hero.description': 'Unlock your potential with our cutting-edge courses designed for the modern workforce. Join thousands of students who have transformed their careers.',
    'home.hero.cta': 'Explore Courses',
    'home.hero.cta2': 'Enroll Now',
    
    'home.features.title': 'Why Choose Futuro Skills?',
    'home.features.expert': 'Expert Instructors',
    'home.features.expert.desc': 'Learn from industry professionals with years of real-world experience.',
    'home.features.flexible': 'Flexible Learning',
    'home.features.flexible.desc': 'Study at your own pace with our flexible online and offline programs.',
    'home.features.career': 'Career Support',
    'home.features.career.desc': 'Get personalized career guidance and job placement assistance.',
    'home.features.community': 'Active Community',
    'home.features.community.desc': 'Join a vibrant community of learners and professionals.',
    
    'home.courses.title': 'Popular Courses',
    'home.courses.subtitle': 'Discover our most sought-after programs',
    'home.courses.cta': 'View All Courses',
    
    'home.stats.students': 'Happy Students',
    'home.stats.courses': 'Available Courses',
    'home.stats.instructors': 'Expert Instructors',
    'home.stats.satisfaction': 'Satisfaction Rate',
    
    // About Page
    'about.hero.title': 'About Futuro Skills Academy',
    'about.hero.description': 'Empowering learners to build the skills they need for tomorrow\'s careers.',
    
    'about.mission.title': 'Our Mission',
    'about.mission.description': 'To provide accessible, high-quality education that bridges the gap between traditional learning and industry demands, preparing students for successful careers in the digital age.',
    
    'about.vision.title': 'Our Vision',
    'about.vision.description': 'To become the leading platform for professional skill development, creating a global community of empowered learners and successful professionals.',
    
    'about.values.title': 'Our Values',
    'about.values.excellence': 'Excellence',
    'about.values.excellence.desc': 'We maintain the highest standards in everything we do.',
    'about.values.innovation': 'Innovation',
    'about.values.innovation.desc': 'We continuously evolve our methods and technologies.',
    'about.values.accessibility': 'Accessibility',
    'about.values.accessibility.desc': 'Quality education should be available to everyone.',
    'about.values.community': 'Community',
    'about.values.community.desc': 'We foster a supportive learning environment.',
    
    // Courses Page
    'courses.hero.title': 'Our Courses',
    'courses.hero.description': 'Choose from our comprehensive range of professional development courses.',
    
    // Course Categories
    'courses.categories.all': 'All Courses',
    'courses.categories.marketing': 'Digital Marketing',
    'courses.categories.design': 'Design',
    
    // Course Details
    'courses.digital.marketing.title': 'Digital Marketing Mastery',
    'courses.digital.marketing.description': 'Explore the world of digital marketing with our comprehensive program. You\'ll gain practical skills to manage impactful social media campaigns, optimize websites for search engines, and analyze performance to improve results. This program equips you with the tools and knowledge to succeed and opens the door to diverse and dynamic career opportunities in the digital marketing field.',
    
    'courses.graphic.design.title': 'Graphic Design',
    'courses.graphic.design.description': 'Learn graphic design fundamentals, typography, color theory, and modern design tools.',
    
    // Course Modules - Digital Marketing
    'courses.modules.dm.fundamentals.title': 'Fundamentals of Digital Marketing',
    'courses.modules.dm.fundamentals.details': 'What is Digital Marketing? • Traditional Marketing vs. Digital Marketing • Digital Marketing Channels and Platforms • Digital Marketing Strategy.',
    
    'courses.modules.dm.website.title': 'Website and Content Marketing',
    'courses.modules.dm.website.details': 'Fundamentals of the Website • Basics of Content Marketing • Basics of SEO',
    
    'courses.modules.dm.sem.title': 'Search Engine Marketing (SEM)',
    'courses.modules.dm.sem.details': 'Introduction to the SEM • Pay-Per-Click Advertising (PPC) • Measure the Performance of the SEM',
    
    'courses.modules.dm.social.title': 'Social Media Marketing',
    'courses.modules.dm.social.details': 'Overview of Social Media Platforms • Create a Social Media Strategy • Advertising on Social Media • Commitment and Community Building',
    
    'courses.modules.dm.email.title': 'Email Marketing',
    'courses.modules.dm.email.details': 'Fundamentals of Email Marketing • Create effective email campaigns • Email Marketing Tools and Metrics',
    
    'courses.modules.dm.analysis.title': 'Analysis and Reporting',
    'courses.modules.dm.analysis.details': 'Introduction to Digital Marketing Analysis • Web Analytics • Measure and Optimize Performance',
    
    // Course Modules - Graphic Design
    'courses.modules.gd.introduction.title': 'An Introduction to the World of Design',
    'courses.modules.gd.introduction.details': 'What is Graphic Design? • Installation and Configuration of Software',
    
    'courses.modules.gd.academic.title': 'The Academic Rules in Design',
    'courses.modules.gd.academic.details': 'The principles of design • Psychology of Colors and Schemes • Selection and Hierarchy of Fonts',
    
    'courses.modules.gd.tools.title': 'Using Design Tools',
    'courses.modules.gd.tools.details': 'First Steps with the Design Tools • Adobe Photoshop • Adobe Illustrator',
    
    'courses.modules.gd.branding.title': 'Creation of Logo and Brand Identity',
    'courses.modules.gd.branding.details': 'Understanding the Brand Identity • Effective Logo Design Principles • Creation of a Vector Logo and Applications',
    
    'courses.modules.gd.social.title': 'Design for Social Media and Digital Supports',
    'courses.modules.gd.social.details': 'Adaptation of Designs for Different Platforms • Creation of Attractive Content for Social Networks • Design Optimization for the Web',
    
    'courses.modules.gd.portfolio.title': 'Final Project and Portfolio Development',
    'courses.modules.gd.portfolio.details': 'Planning and Creation of a Complete Project • Constitution of a Portfolio of Designs • Presentation of the Works and Professional Perspectives',
    
    // Course UI Elements
    'courses.level': 'Level',
    'courses.duration': 'Duration',
    'courses.places': 'Places',
    'courses.rating': 'Rating',
    'courses.more.details': 'More details',
    'courses.what.you.learn': 'What you\'ll learn',
    'courses.enroll': 'Enroll',
    'courses.close': 'Close',
    'courses.beginner': 'Beginner',
    'courses.weeks': 'weeks',
    
    // Modal Form
    'courses.modal.form.title': 'Enroll Now',
    'courses.modal.form.fullname': 'Full Name',
    'courses.modal.form.email': 'Email Address',
    'courses.modal.form.phone': 'Phone Number',
    'courses.modal.form.plan': 'Study Plan',
    'courses.modal.form.plan.weekday': 'Week Day',
    'courses.modal.form.plan.weekend': 'Weekend',
    'courses.modal.form.plan.online': 'Online',
    'courses.modal.form.submit': 'Submit Enrollment',
    
    'courses.enrollment.title': 'Ready to Start Learning?',
    'courses.enrollment.description': 'Fill out the form below to enroll in your chosen course.',
    
    'courses.form.name': 'Full Name',
    'courses.form.email': 'Email Address',
    'courses.form.phone': 'Phone Number',
    'courses.form.course': 'Select Course',
    'courses.form.message': 'Additional Message (Optional)',
    'courses.form.submit': 'Submit Enrollment',
    'courses.form.success': 'Thank you! Your enrollment request has been submitted successfully.',
    'courses.form.error': 'Please fill in all required fields.',
    
    // Contact Page
    'contact.hero.title': 'Get in Touch',
    'contact.hero.description': 'Have questions? We\'re here to help you start your learning journey.',
    
    'contact.info.title': 'Contact Information',
    'contact.info.address': 'Address',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    'contact.info.hours': 'Office Hours',
    'contact.info.hours.value': 'Monday - Friday: 9:00 AM - 6:00 PM',
    
    'contact.form.title': 'Send us a Message',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send Message',
    
    // Footer
    'footer.description': 'Empowering the next generation of professionals with cutting-edge skills and knowledge.',
    'footer.quicklinks': 'Quick Links',
    'footer.contact': 'Contact Info',
    'footer.follow': 'Follow Us',
    'footer.rights': 'All rights reserved.',
    
    // Common
    'common.loading': 'Loading...',
    'common.learnmore': 'Learn More',
    'common.close': 'Close',
    'common.submit': 'Submit',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À Propos',
    'nav.courses': 'Formations',
    'nav.contact': 'Contact',
    
    // Home Page
    'home.hero.title': 'Façonnez Votre Avenir avec',
    'home.hero.subtitle': 'Formation Professionnelle',
    'home.hero.description': 'Libérez votre potentiel avec nos cours de pointe conçus pour la main-d\'œuvre moderne. Rejoignez des milliers d\'étudiants qui ont transformé leur carrière.',
    'home.hero.cta': 'Explorer les Formations',
    'home.hero.cta2': 'S\'inscrire Maintenant',
    
    'home.features.title': 'Pourquoi Choisir Futuro Skills ?',
    'home.features.expert': 'Instructeurs Experts',
    'home.features.expert.desc': 'Apprenez avec des professionnels de l\'industrie ayant des années d\'expérience.',
    'home.features.flexible': 'Apprentissage Flexible',
    'home.features.flexible.desc': 'Étudiez à votre rythme avec nos programmes en ligne et hors ligne flexibles.',
    'home.features.career': 'Support Carrière',
    'home.features.career.desc': 'Bénéficiez de conseils personnalisés et d\'assistance pour le placement professionnel.',
    'home.features.community': 'Communauté Active',
    'home.features.community.desc': 'Rejoignez une communauté dynamique d\'apprenants et de professionnels.',
    
    'home.courses.title': 'Formations Populaires',
    'home.courses.subtitle': 'Découvrez nos programmes les plus demandés',
    'home.courses.cta': 'Voir Toutes les Formations',
    
    'home.stats.students': 'Étudiants Satisfaits',
    'home.stats.courses': 'Formations Disponibles',
    'home.stats.instructors': 'Instructeurs Experts',
    'home.stats.satisfaction': 'Taux de Satisfaction',
    
    // About Page
    'about.hero.title': 'À Propos de Futuro Skills Academy',
    'about.hero.description': 'Permettre aux apprenants de développer les compétences nécessaires pour les carrières de demain.',
    
    'about.mission.title': 'Notre Mission',
    'about.mission.description': 'Fournir une éducation accessible et de haute qualité qui comble l\'écart entre l\'apprentissage traditionnel et les demandes de l\'industrie, préparant les étudiants à des carrières réussies à l\'ère numérique.',
    
    'about.vision.title': 'Notre Vision',
    'about.vision.description': 'Devenir la plateforme leader pour le développement des compétences professionnelles, créant une communauté mondiale d\'apprenants autonomes et de professionnels prospères.',
    
    'about.values.title': 'Nos Valeurs',
    'about.values.excellence': 'Excellence',
    'about.values.excellence.desc': 'Nous maintenons les plus hauts standards dans tout ce que nous faisons.',
    'about.values.innovation': 'Innovation',
    'about.values.innovation.desc': 'Nous faisons continuellement évoluer nos méthodes et technologies.',
    'about.values.accessibility': 'Accessibilité',
    'about.values.accessibility.desc': 'Une éducation de qualité devrait être accessible à tous.',
    'about.values.community': 'Communauté',
    'about.values.community.desc': 'Nous favorisons un environnement d\'apprentissage solidaire.',
    
    // Courses Page
    'courses.hero.title': 'Nos Formations',
    'courses.hero.description': 'Choisissez parmi notre gamme complète de cours de développement professionnel.',
    
    // Course Categories
    'courses.categories.all': 'Toutes les Formations',
    'courses.categories.marketing': 'Marketing Digital',
    'courses.categories.design': 'Design',
    
    // Course Details
    'courses.digital.marketing.title': 'Maîtrise du Marketing Digital',
    'courses.digital.marketing.description': 'Explorez le monde du marketing digital avec notre programme complet. Vous acquerrez des compétences pratiques pour gérer des campagnes de médias sociaux impactantes, optimiser les sites web pour les moteurs de recherche, et analyser les performances pour améliorer les résultats. Ce programme vous équipe des outils et connaissances nécessaires pour réussir et ouvre la porte à des opportunités de carrière diverses et dynamiques dans le domaine du marketing digital.',
    
    'courses.graphic.design.title': 'Design Graphique',
    'courses.graphic.design.description': 'Apprenez les fondamentaux du design graphique, la typographie, la théorie des couleurs et les outils de design modernes.',
    
    // Course Modules - Digital Marketing
    'courses.modules.dm.fundamentals.title': 'Fondamentaux du Marketing Digital',
    'courses.modules.dm.fundamentals.details': 'Qu\'est-ce que le Marketing Digital ? • Marketing Traditionnel vs. Marketing Digital • Canaux et Plateformes du Marketing Digital • Stratégie de Marketing Digital.',
    
    'courses.modules.dm.website.title': 'Site Web et Marketing de Contenu',
    'courses.modules.dm.website.details': 'Fondamentaux du Site Web • Bases du Marketing de Contenu • Bases du SEO',
    
    'courses.modules.dm.sem.title': 'Marketing par Moteur de Recherche (SEM)',
    'courses.modules.dm.sem.details': 'Introduction au SEM • Publicité Pay-Per-Click (PPC) • Mesurer la Performance du SEM',
    
    'courses.modules.dm.social.title': 'Marketing des Médias Sociaux',
    'courses.modules.dm.social.details': 'Aperçu des Plateformes de Médias Sociaux • Créer une Stratégie de Médias Sociaux • Publicité sur les Médias Sociaux • Engagement et Construction de Communauté',
    
    'courses.modules.dm.email.title': 'Marketing par Email',
    'courses.modules.dm.email.details': 'Fondamentaux du Marketing par Email • Créer des Campagnes Email Efficaces • Outils et Métriques de Marketing par Email',
    
    'courses.modules.dm.analysis.title': 'Analyse et Reporting',
    'courses.modules.dm.analysis.details': 'Introduction à l\'Analyse du Marketing Digital • Web Analytics • Mesurer et Optimiser la Performance',
    
    // Course Modules - Graphic Design
    'courses.modules.gd.introduction.title': 'Une Introduction au Monde du Design',
    'courses.modules.gd.introduction.details': 'Qu\'est-ce que le Design Graphique ? • Installation et Configuration des Logiciels',
    
    'courses.modules.gd.academic.title': 'Les Règles Académiques en Design',
    'courses.modules.gd.academic.details': 'Les principes du design • Psychologie des Couleurs et Schémas • Sélection et Hiérarchie des Polices',
    
    'courses.modules.gd.tools.title': 'Utilisation des Outils de Design',
    'courses.modules.gd.tools.details': 'Premiers Pas avec les Outils de Design • Adobe Photoshop • Adobe Illustrator',
    
    'courses.modules.gd.branding.title': 'Création de Logo et Identité de Marque',
    'courses.modules.gd.branding.details': 'Comprendre l\'Identité de Marque • Principes de Conception de Logo Efficaces • Création d\'un Logo Vectoriel et Applications',
    
    'courses.modules.gd.social.title': 'Design pour les Médias Sociaux et Supports Numériques',
    'courses.modules.gd.social.details': 'Adaptation des Designs pour Différentes Plateformes • Création de Contenu Attrayant pour les Réseaux Sociaux • Optimisation du Design pour le Web',
    
    'courses.modules.gd.portfolio.title': 'Projet Final et Développement de Portfolio',
    'courses.modules.gd.portfolio.details': 'Planification et Création d\'un Projet Complet • Constitution d\'un Portfolio de Designs • Présentation des Œuvres et Perspectives Professionnelles',
    
    // Course UI Elements
    'courses.level': 'Niveau',
    'courses.duration': 'Durée',
    'courses.places': 'Places',
    'courses.rating': 'Note',
    'courses.more.details': 'Plus de détails',
    'courses.what.you.learn': 'Ce que vous apprendrez',
    'courses.enroll': 'S\'inscrire',
    'courses.close': 'Fermer',
    'courses.beginner': 'Débutant',
    'courses.weeks': 'semaines',
    
    // Modal Form
    'courses.modal.form.title': 'S\'inscrire Maintenant',
    'courses.modal.form.fullname': 'Nom Complet',
    'courses.modal.form.email': 'Adresse E-mail',
    'courses.modal.form.phone': 'Numéro de Téléphone',
    'courses.modal.form.plan': 'Plan d\'Étude',
    'courses.modal.form.plan.weekday': 'Jour de Semaine',
    'courses.modal.form.plan.weekend': 'Weekend',
    'courses.modal.form.plan.online': 'En Ligne',
    'courses.modal.form.submit': 'Soumettre l\'Inscription',
    
    'courses.enrollment.title': 'Prêt à Commencer l\'Apprentissage ?',
    'courses.enrollment.description': 'Remplissez le formulaire ci-dessous pour vous inscrire à votre formation choisie.',
    
    'courses.form.name': 'Nom Complet',
    'courses.form.email': 'Adresse E-mail',
    'courses.form.phone': 'Numéro de Téléphone',
    'courses.form.course': 'Sélectionner une Formation',
    'courses.form.message': 'Message Supplémentaire (Optionnel)',
    'courses.form.submit': 'Soumettre l\'Inscription',
    'courses.form.success': 'Merci ! Votre demande d\'inscription a été soumise avec succès.',
    'courses.form.error': 'Veuillez remplir tous les champs obligatoires.',
    
    // Contact Page
    'contact.hero.title': 'Contactez-nous',
    'contact.hero.description': 'Vous avez des questions ? Nous sommes là pour vous aider à commencer votre parcours d\'apprentissage.',
    
    'contact.info.title': 'Informations de Contact',
    'contact.info.address': 'Adresse',
    'contact.info.phone': 'Téléphone',
    'contact.info.email': 'E-mail',
    'contact.info.hours': 'Heures d\'Ouverture',
    'contact.info.hours.value': 'Lundi - Vendredi : 9h00 - 18h00',
    
    'contact.form.title': 'Envoyez-nous un Message',
    'contact.form.name': 'Nom',
    'contact.form.email': 'E-mail',
    'contact.form.subject': 'Sujet',
    'contact.form.message': 'Message',
    'contact.form.send': 'Envoyer le Message',
    
    // Footer
    'footer.description': 'Donner les moyens à la prochaine génération de professionnels avec des compétences et des connaissances de pointe.',
    'footer.quicklinks': 'Liens Rapides',
    'footer.contact': 'Contact',
    'footer.follow': 'Suivez-nous',
    'footer.rights': 'Tous droits réservés.',
    
    // Common
    'common.loading': 'Chargement...',
    'common.learnmore': 'En Savoir Plus',
    'common.close': 'Fermer',
    'common.submit': 'Soumettre',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'fr' : 'en');
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};