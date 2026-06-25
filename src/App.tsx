import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import NewsletterModal from './components/NewsletterModal';
import { PhoneCall } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import { Page } from './types';
import { useSettings } from './context/SettingsContext';

export default function App() {
  const { settings } = useSettings();
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedRequirement, setSelectedRequirement] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);

  // Auto-trigger newsletter subscription modal for high-intent visitors
  useEffect(() => {
    const isSubscribed = localStorage.getItem('balaji_newsletter_subscribed');
    const isModalDismissed = sessionStorage.getItem('balaji_newsletter_dismissed');
    
    if (!isSubscribed && !isModalDismissed) {
      const timer = setTimeout(() => {
        setIsNewsletterOpen(true);
      }, 8000); // 8-second premium engagement delay
      return () => clearTimeout(timer);
    }
  }, []);

  // Track scroll progress for top-of-page reading indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    
    // Initial call to set correct progress state
    handleScroll();

    // Small delay ensures correct state is captured after DOM layout transitions
    const timer = setTimeout(handleScroll, 120);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      clearTimeout(timer);
    };
  }, [currentPage]);

  // 1. Sync state with window location hash for deep-linking and back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as Page;
      const validPages: Page[] = ['home', 'about', 'services', 'gallery', 'contact', 'admin', 'admin-login'];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage('home');
      }
    };

    // Initialize on load
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    window.location.hash = page;
  };

  // Render correct page
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={handlePageChange} />;
      case 'about':
        return <About setCurrentPage={handlePageChange} />;
      case 'services':
        return (
          <Services
            setCurrentPage={handlePageChange}
            setSelectedRequirement={setSelectedRequirement}
          />
        );
      case 'gallery':
        return <Gallery setCurrentPage={handlePageChange} />;
      case 'contact':
        return (
          <Contact
            selectedRequirement={selectedRequirement}
            setSelectedRequirement={setSelectedRequirement}
          />
        );
      case 'admin-login':
        return <AdminLogin setCurrentPage={handlePageChange} />;
      case 'admin':
        return <AdminDashboard setCurrentPage={handlePageChange} />;
      default:
        return <Home setCurrentPage={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gold-50/5" id="balaji-hr-app">
      {/* Subtle Top-of-Page Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 w-full h-[3.5px] bg-[#f5f2ed]/35 z-[60] pointer-events-none" 
        id="reading-progress-container"
      >
        <div 
          className="h-full bg-[#D4AF37] transition-all duration-75 ease-out origin-left shadow-[0_1px_4px_rgba(212,175,55,0.4)]"
          style={{ width: `${scrollProgress}%` }}
          id="reading-progress-bar"
        />
      </div>

      {/* Floating Header */}
      <Navbar currentPage={currentPage} setCurrentPage={handlePageChange} />

      {/* Main Content Area with elegant scroll transition animations */}
      <main className="flex-grow" id="app-main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Corporate footer */}
      <Footer 
        setCurrentPage={handlePageChange} 
        onOpenNewsletter={() => setIsNewsletterOpen(true)}
      />

      {/* Elegant newsletter lead capturing modal */}
      <NewsletterModal 
        isOpen={isNewsletterOpen} 
        onClose={() => {
          setIsNewsletterOpen(false);
          sessionStorage.setItem('balaji_newsletter_dismissed', 'true');
        }} 
      />

      {/* Floating Call Action Trigger (Positioned perfectly above WhatsApp) */}
      <motion.a
        href={`tel:${settings.primaryMobile}`}
        className="fixed bottom-[88px] right-6 z-50 flex items-center gap-2 group cursor-pointer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5, type: 'spring', stiffness: 120 }}
        id="floating-call-trigger"
      >
        {/* Hover Label Text */}
        <span 
          className="bg-[#fdfcfb] text-[#800000] border border-[#80000015] shadow-lg px-4 py-2.5 rounded-none text-[10px] font-sans font-bold uppercase tracking-widest translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 select-none pointer-events-none"
          id="call-label-popover"
        >
          Call Executive Sourcing
        </span>

        {/* Call Icon Circle */}
        <div 
          className="w-14 h-14 bg-[#800000] hover:bg-[#600000] text-[#D4AF37] hover:text-[#fffefb] rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 relative border border-[#D4AF37]/30"
          id="call-icon-wrapper"
        >
          {/* Animated pulsing outer rings */}
          <span className="absolute inset-0 rounded-full bg-[#800000] opacity-30 animate-ping pointer-events-none" />
          
          <PhoneCall className="w-5.5 h-5.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]" />
        </div>
      </motion.a>

      {/* Floating WhatsApp Action Trigger */}
      <motion.a
        href={`https://api.whatsapp.com/send?phone=${settings.whatsAppNumber || settings.primaryMobile}&text=Hello%20${encodeURIComponent(settings.websiteName || 'Balaji HR Solutions')}%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group cursor-pointer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, type: 'spring', stiffness: 120 }}
        id="floating-whatsapp-trigger"
      >
        {/* Hover Label Text */}
        <span 
          className="bg-[#fdfcfb] text-[#800000] border border-[#80000015] shadow-lg px-4 py-2.5 rounded-none text-[10px] font-sans font-bold uppercase tracking-widest translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 select-none pointer-events-none"
          id="whatsapp-label-popover"
        >
          Consult Sourcing Specialist
        </span>

        {/* WhatsApp Icon Circle */}
        <div 
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 relative border border-white/20"
          id="whatsapp-icon-wrapper"
        >
          {/* Animated pulsing outer rings */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none" />
          
          {/* Official WhatsApp Vector Icon */}
          <svg 
            viewBox="0 0 24 24" 
            fill="currentColor" 
            className="w-6.5 h-6.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.263 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.414 9.863-9.84.002-2.63-1.023-5.101-2.887-6.963C16.578 1.94 14.113.916 11.49.916 6.058.916 1.633 5.33 1.631 10.758c-.001 1.714.453 3.39 1.313 4.877L1.97 20.137l4.677-1.229c1.475.804 3.123 1.228 4.792 1.228h.001zM17.5 14.61c-.302-.15-1.785-.88-2.062-.98-.277-.1-.478-.15-.678.15-.2.3-.778.98-.953 1.18-.175.2-.35.225-.65.075-.3-.15-1.27-.468-2.418-1.492-.893-.797-1.496-1.782-1.671-2.08-.175-.3-.018-.463.13-.612.134-.133.302-.35.452-.524.15-.174.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.678-1.633-.93-2.24-.244-.587-.492-.507-.678-.516-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8 1.15-.277.301-1.055 1.05-1.055 2.56 0 1.511 1.1 2.97 1.25 3.17.15.2 2.164 3.307 5.241 4.634.732.315 1.303.504 1.748.645.736.234 1.405.201 1.933.122.589-.088 1.785-.73 2.036-1.436.252-.705.252-1.31.175-1.437-.075-.125-.275-.2-.577-.35z" />
          </svg>
        </div>
      </motion.a>
    </div>
  );
}
