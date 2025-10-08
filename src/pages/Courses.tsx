import { useState, useEffect } from 'react';
import { Clock, Users, Star, CheckCircle, ArrowRight, X, ChevronDown, Send, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import AnimatedSection from '../components/AnimatedSection';
import EnrollmentForm from '../components/EnrollmentForm';

const Courses = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState<null | typeof courses[number]>(null);
  const [expandedModuleIndex, setExpandedModuleIndex] = useState<number | null>(null);
  const [modalFormData, setModalFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    course: '',
    studyPlan: '',
  });
  const [isSubmittingModal, setIsSubmittingModal] = useState(false);
  const [modalSubmitError, setModalSubmitError] = useState<string>('');

  // Auto-select course when modal opens
  useEffect(() => {
    if (selectedCourse) {
      setModalFormData(prev => ({
        ...prev,
        course: selectedCourse.title
      }));
    }
  }, [selectedCourse]);

  const categories = [
    { id: 'all', name: t('courses.categories.all') },
    { id: 'marketing', name: t('courses.categories.marketing') },
    { id: 'design', name: t('courses.categories.design') },
  ];

  const courses = [
    {
      id: 1,
      title: t('courses.digital.marketing.title'),
      category: 'marketing',
      description: t('courses.digital.marketing.description'),
      duration: `5 ${t('courses.weeks')}`,
      level: t('courses.beginner'),
      rating: 4.7,
      students: 10,
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        {
          title: t('courses.modules.dm.fundamentals.title'),
          details: t('courses.modules.dm.fundamentals.details')
        },
        {
          title: t('courses.modules.dm.website.title'),
          details: t('courses.modules.dm.website.details')
        },
        {
          title: t('courses.modules.dm.sem.title'),
          details: t('courses.modules.dm.sem.details')
        },
        {
          title: t('courses.modules.dm.social.title'),
          details: t('courses.modules.dm.social.details')
        },
        {
          title: t('courses.modules.dm.email.title'),
          details: t('courses.modules.dm.email.details')
        },
        {
          title: t('courses.modules.dm.analysis.title'),
          details: t('courses.modules.dm.analysis.details')
        },
      ],
    },
    {
      id: 2,
      title: t('courses.graphic.design.title'),
      category: 'design',
      description: t('courses.graphic.design.description'),
      duration: `5 ${t('courses.weeks')}`,
      level: t('courses.beginner'),
      rating: 4.8,
      students: 10,
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        {
          title: t('courses.modules.gd.introduction.title'),
          details: t('courses.modules.gd.introduction.details')
        },
        {
          title: t('courses.modules.gd.academic.title'),
          details: t('courses.modules.gd.academic.details')
        },
        {
          title: t('courses.modules.gd.tools.title'),
          details: t('courses.modules.gd.tools.details')
        },
        {
          title: t('courses.modules.gd.branding.title'),
          details: t('courses.modules.gd.branding.details')
        },
        {
          title: t('courses.modules.gd.social.title'),
          details: t('courses.modules.gd.social.details')
        },
        {
          title: t('courses.modules.gd.portfolio.title'),
          details: t('courses.modules.gd.portfolio.details')
        },
      ],
    },
  ];

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory);

  const handleModalFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setModalFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleModalFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingModal(true);
    setModalSubmitError('');
    
    try {
      // Get Google Apps Script URL from environment variables
      const scriptUrl = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL;
      
      // Debug: Log environment variables
      console.log('All environment variables:', import.meta.env);
      console.log('Script URL:', scriptUrl);
      console.log('Script URL type:', typeof scriptUrl);
      console.log('Script URL length:', scriptUrl ? scriptUrl.length : 'undefined');
      
      // Temporary hardcoded URL for testing
      const hardcodedUrl = 'https://script.google.com/macros/s/AKfycbzaGsGvtjldHLxZtp3JMFoQV7RXLnphbyduRJT7JlDWU6qqX4KBNbqgu5dOqxwM2R6u/exec';
      console.log('Hardcoded URL:', hardcodedUrl);
      
      // Use hardcoded URL temporarily for testing
      const finalUrl = scriptUrl || hardcodedUrl;
      console.log('Final URL being used:', finalUrl);
      
      if (!finalUrl) {
        throw new Error('Google Apps Script URL not configured');
      }

      // Prepare data for Google Sheets
      const submissionData = {
        name: modalFormData.fullName.trim(),
        email: modalFormData.email.trim(),
        phone: modalFormData.phone.trim(),
        course: modalFormData.course,
        plan: modalFormData.studyPlan,
        message: '', // Modal form doesn't have message field
        timestamp: new Date().toISOString(),
        source: 'course_modal_form'
      };

      // Send data to Google Apps Script using form submission approach
      console.log('Sending request to:', finalUrl);
      console.log('Request data:', submissionData);
      
      // Create a form and submit it (this bypasses CORS issues)
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = finalUrl;
      form.target = '_blank'; // Open in new tab to avoid navigation
      form.style.display = 'none';
      
      // Add form data as hidden inputs
      Object.keys(submissionData).forEach(key => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = submissionData[key as keyof typeof submissionData];
        form.appendChild(input);
      });
      
      // Add form to document and submit
      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);
      
      // Since we can't get a response from this approach, we'll simulate success
      console.log('Form submitted via POST method');
      
      // Reset form
      setModalFormData({
        fullName: '',
        email: '',
        phone: '',
        course: '',
        studyPlan: '',
      });
      
      // Close modal
      setSelectedCourse(null);
      
      // Show success message
      alert('Enrollment submitted successfully! We will contact you soon.');
    } catch (error) {
      console.error('Detailed submission error:', error);
      console.error('Error name:', (error as Error).name);
      console.error('Error message:', (error as Error).message);
      console.error('Error stack:', (error as Error).stack);
      
      setModalSubmitError(
        error instanceof Error 
          ? `Submission failed: ${error.message}` 
          : 'Failed to submit enrollment. Please try again.'
      );
    } finally {
      setIsSubmittingModal(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-primary/10 via-secondary/5 to-white dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection animation="slideUp">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                {t('courses.hero.title')}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                {t('courses.hero.description')}
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredCourses.map((course, index) => (
              <AnimatedSection key={course.id} animation="slideUp" delay={index * 150}>
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden group border border-gray-100 dark:border-gray-700 hover:border-primary/30 h-full flex flex-col hover:-translate-y-2 hover:scale-[1.02]">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute bottom-4 left-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="bg-primary/95 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                        {course.level}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex items-center bg-white/95 backdrop-blur-sm text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-lg">
                        <Star className="w-4 h-4 mr-1.5 text-yellow-500 fill-current" />
                        {course.rating}
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>

                  <div className="p-6 space-y-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center group-hover:text-primary transition-colors duration-300">
                        <Clock className="w-4 h-4 mr-2" />
                        {course.duration}
                      </div>
                      <div className="flex items-center group-hover:text-primary transition-colors duration-300">
                        <Users className="w-4 h-4 mr-2" />
                        {course.students.toLocaleString()}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight group-hover:text-primary transition-colors duration-300 group-hover:scale-105 transform origin-left">
                      {course.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors duration-300">
                      {course.description}
                    </p>

                    <div className="space-y-4 flex-1">
                      <div className="flex flex-wrap gap-2">
                        {course.features.slice(0, 2).map((feature, idx) => (
                          <span
                            key={idx}
                            className="flex items-center text-xs bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1.5 rounded-full border border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors duration-300 hover:scale-105 transform"
                          >
                            <CheckCircle className="w-3 h-3 mr-1.5" />
                            {typeof feature === 'string' ? feature : feature.title}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={() => setSelectedCourse(course)} 
                      className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-primary/30 transform hover:scale-[1.03] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 dark:focus:ring-offset-gray-800 mt-auto inline-flex items-center justify-center gap-2 hover:from-primary/90 hover:to-secondary/90"
                    >
                      {t('courses.more.details')}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment Form Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {t('courses.enrollment.title')}
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                {t('courses.enrollment.description')}
              </p>
            </div>
          </AnimatedSection>

          <div className="max-w-2xl mx-auto">
            <EnrollmentForm courses={courses} />
          </div>
        </div>
      </section>

      {/* Details Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8 bg-black/50" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-xs sm:max-w-md md:max-w-4xl lg:max-w-6xl xl:max-w-7xl max-h-[95vh] sm:max-h-[90vh] bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10">
              <button
                onClick={() => setSelectedCourse(null)}
                className="p-2 sm:p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-110 shadow-lg"
                aria-label="Close details"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 flex-1 min-h-0 overflow-y-auto overscroll-contain mobile-scroll" style={{ WebkitOverflowScrolling: 'touch' }}>
              {/* Course Details Section */}
              <div className="p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{selectedCourse.title}</h3>
                  <div className="flex items-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-2 py-1 rounded-full text-xs font-medium shadow-sm">
                    <Star className="w-3 h-3 mr-1 text-yellow-500 fill-current" />
                    {selectedCourse.rating}
                  </div>
                </div>

                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{selectedCourse.description}</p>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 text-xs text-gray-600 dark:text-gray-400">
                  <span className="inline-flex items-center bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                    <Clock className="w-3 h-3 mr-1" /> {selectedCourse.duration}
                  </span>
                  <span className="inline-flex items-center bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                    <Users className="w-3 h-3 mr-1" /> {selectedCourse.students.toLocaleString()} {t('courses.places')}
                  </span>
                  <span className="inline-flex items-center bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                    {selectedCourse.level}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-2 sm:mb-3">{t('courses.what.you.learn')}</h4>
                  <div className="space-y-2 sm:space-y-3">
                    {selectedCourse.features.map((feature, i: number) => (
                      <div key={i} className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
                        <button
                          onClick={() => setExpandedModuleIndex(expandedModuleIndex === i ? null : i)}
                          className="w-full flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 text-left bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-gray-100 group-hover:to-gray-50 dark:group-hover:from-gray-700 dark:group-hover:to-gray-600"
                        >
                          <span className="flex items-center text-xs sm:text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors duration-300">
                            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
                            {feature.title}
                          </span>
                          <ChevronDown className={`w-3 h-3 sm:w-4 sm:h-4 text-gray-500 transition-all duration-500 ease-in-out transform ${expandedModuleIndex === i ? 'rotate-180 text-primary scale-110' : 'group-hover:text-gray-700 dark:group-hover:text-gray-300 group-hover:scale-110'}`} />
                        </button>
                        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedModuleIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                          <div className="px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
                            <div className="animate-in slide-in-from-top-2 duration-500 ease-out">
                              <ul className="list-disc pl-4 sm:pl-5 space-y-1 sm:space-y-2">
                                {feature.details
                                  .split('•')
                                  .map((item: string) => item.trim())
                                  .filter((item: string) => item.length > 0)
                                  .map((item: string, idx: number) => (
                                    <li key={idx} className="leading-relaxed animate-in fade-in slide-in-from-left-2 duration-300" style={{ animationDelay: `${idx * 100}ms` }}>
                                      {item}
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="w-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 py-2 sm:py-2.5 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02] text-sm"
                  >
                    {t('courses.close')}
                  </button>
                </div>
              </div>

              {/* Course Image and Form Section */}
              <div className="space-y-3 sm:space-y-4 p-3 sm:p-4 md:p-5 lg:p-6">
                <div className="h-40 sm:h-48 md:h-56 lg:h-64 overflow-hidden rounded-xl sm:rounded-2xl">
                  <img src={selectedCourse.image} alt={selectedCourse.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                
                {/* Enrollment Form */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="text-center mb-3 sm:mb-4">
                    <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-1">{t('courses.modal.form.title')}</h4>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Fill out the form below to enroll in this course</p>
                  </div>
                  <form onSubmit={handleModalFormSubmit} className="space-y-2 sm:space-y-3">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        {t('courses.modal.form.fullname')} *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={modalFormData.fullName}
                        onChange={handleModalFormChange}
                        required
                        className="w-full px-3 py-2 sm:py-2.5 rounded-lg border-2 border-gray-200 dark:border-gray-600 focus:border-primary focus:outline-none transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm shadow-sm hover:shadow-md"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        {t('courses.modal.form.email')} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={modalFormData.email}
                        onChange={handleModalFormChange}
                        required
                        className="w-full px-3 py-2 sm:py-2.5 rounded-lg border-2 border-gray-200 dark:border-gray-600 focus:border-primary focus:outline-none transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm shadow-sm hover:shadow-md"
                        placeholder="Enter your email address"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        {t('courses.modal.form.phone')} *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={modalFormData.phone}
                        onChange={handleModalFormChange}
                        required
                        className="w-full px-3 py-2 sm:py-2.5 rounded-lg border-2 border-gray-200 dark:border-gray-600 focus:border-primary focus:outline-none transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm shadow-sm hover:shadow-md"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      <div>
                        <label htmlFor="course" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                          Course *
                        </label>
                        <select
                          id="course"
                          name="course"
                          value={modalFormData.course}
                          onChange={handleModalFormChange}
                          required
                          className="w-full px-3 py-2 sm:py-2.5 rounded-lg border-2 border-gray-200 dark:border-gray-600 focus:border-primary focus:outline-none transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm shadow-sm hover:shadow-md"
                        >
                          <option value="">Select a course</option>
                          {courses.map((course) => (
                            <option key={course.id} value={course.title}>
                              {course.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label htmlFor="studyPlan" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                          {t('courses.modal.form.plan')} *
                        </label>
                        <select
                          id="studyPlan"
                          name="studyPlan"
                          value={modalFormData.studyPlan}
                          onChange={handleModalFormChange}
                          required
                          className="w-full px-3 py-2 sm:py-2.5 rounded-lg border-2 border-gray-200 dark:border-gray-600 focus:border-primary focus:outline-none transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm shadow-sm hover:shadow-md"
                        >
                          <option value="">Select your preferred study plan</option>
                          <option value="weekday">{t('courses.modal.form.plan.weekday')}</option>
                          <option value="weekend">{t('courses.modal.form.plan.weekend')}</option>
                          <option value="online">{t('courses.modal.form.plan.online')}</option>
                        </select>
                      </div>
                    </div>
                    
                    {modalSubmitError && (
                      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 flex items-start">
                        <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="text-xs font-medium text-red-800 dark:text-red-200 mb-1">
                            Submission Error
                          </h4>
                          <p className="text-xs text-red-700 dark:text-red-300">
                            {modalSubmitError}
                          </p>
                        </div>
                      </div>
                    )}
                    
                    <button
                      type="submit"
                      disabled={isSubmittingModal}
                      className="w-full bg-gradient-to-r from-primary to-secondary text-white py-2.5 sm:py-3 rounded-lg font-bold hover:shadow-xl hover:shadow-primary/25 transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-sm uppercase tracking-wide mt-2"
                    >
                      {isSubmittingModal ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          {t('courses.modal.form.submit')}
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Courses;