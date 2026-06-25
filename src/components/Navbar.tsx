import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, FileText, ArrowRight } from 'lucide-react';
import { Page } from '../types';
import Logo from './Logo';
import { useSettings } from '../context/SettingsContext';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const { settings } = useSettings();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor scroll height to make navbar opaque or float
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About Us', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Contact Us', page: 'contact' },
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 bg-[#fdfcfb]/95 backdrop-blur-md border-b ${
          isScrolled
            ? 'py-3 shadow-md border-[#80000015]'
            : 'py-4 border-[#80000010]'
        }`}
        id="app-navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Clickable Brand Logo */}
            <div
              className="cursor-pointer"
              onClick={() => handleNavClick('home')}
              id="nav-logo"
            >
              <Logo />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-10" id="desktop-nav-links">
              {navLinks.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <button
                    key={link.page}
                    onClick={() => handleNavClick(link.page)}
                    className={`relative font-sans text-[12px] uppercase tracking-widest font-semibold transition-colors duration-300 py-1 cursor-pointer ${
                      isActive
                        ? 'text-[#800000]'
                        : 'text-[#4a4a4a] hover:text-[#800000]'
                    }`}
                    id={`nav-link-${link.page}`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#800000]"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* CTA Button (Desktop) */}
            <div className="hidden md:flex items-center gap-4" id="desktop-nav-cta">
              <a
                href={`tel:${settings.primaryMobile}`}
                className="flex items-center gap-2 text-xs font-mono font-semibold text-[#800000] bg-[#f5f2ed] hover:bg-[#eadecc] py-2 px-3.5 rounded-none transition-colors duration-300 border border-[#80000015]"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{settings.primaryMobile}</span>
              </a>
              <button
                onClick={() => handleNavClick('contact')}
                className="px-8 py-3 bg-[#800000] text-white text-xs uppercase tracking-widest font-bold hover:bg-[#600000] transition-colors rounded-none shadow-sm cursor-pointer"
                id="btn-nav-get-started"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center gap-3" id="mobile-menu-toggle-container">
              <button
                onClick={() => handleNavClick('contact')}
                className="bg-[#f5f2ed] text-[#800000] py-1.5 px-3 rounded-none text-xs font-semibold border border-[#80000015]"
              >
                Connect
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-700 hover:text-[#800000] hover:bg-[#f5f2ed] rounded-none transition-colors duration-300"
                aria-label="Toggle Menu"
                id="btn-mobile-menu-toggle"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            id="mobile-drawer-overlay"
          >
            {/* Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-80 bg-gold-50/98 shadow-2xl border-l border-gold-100 flex flex-col p-6 pt-24 justify-between"
              id="mobile-drawer-panel"
            >
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-center pb-4 border-b border-gold-200">
                  <Logo />
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => {
                    const isActive = currentPage === link.page;
                    return (
                      <button
                        key={link.page}
                        onClick={() => handleNavClick(link.page)}
                        className={`text-left font-sans text-lg font-semibold tracking-wide uppercase py-2.5 px-3 rounded-md transition-all duration-300 ${
                          isActive
                            ? 'text-white bg-maroon-800'
                            : 'text-gray-700 hover:text-maroon-800 hover:bg-maroon-100/50'
                        }`}
                        id={`mobile-nav-link-${link.page}`}
                      >
                        {link.label}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Drawer Footer Details */}
              <div className="flex flex-col gap-4 border-t border-gold-200 pt-6">
                <a
                  href={`tel:${settings.primaryMobile}`}
                  className="flex items-center gap-3 text-sm font-mono font-semibold text-maroon-900"
                >
                  <Phone className="w-4 h-4 text-maroon-600" />
                  <span>{settings.primaryMobile}</span>
                </a>
                <div className="text-xs text-gray-500 leading-relaxed font-sans">
                  {settings.websiteName} <br />
                  {settings.websiteTagline}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
