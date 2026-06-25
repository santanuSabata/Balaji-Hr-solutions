import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, ArrowUp, Send, CheckCircle, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';
import { Page } from '../types';
import Logo from './Logo';
import { useSettings } from '../context/SettingsContext';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  onOpenNewsletter: () => void;
}

export default function Footer({ setCurrentPage, onOpenNewsletter }: FooterProps) {
  const { settings } = useSettings();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => {
        setIsSubscribed(false);
      }, 5000);
    }
  };

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-maroon-950 text-white pt-16 pb-8 border-t-2 border-gold-400 relative" id="app-footer">
      {/* Absolute top glow/accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12" id="footer-grid">
          {/* Brand Intro Column */}
          <div className="flex flex-col gap-5" id="footer-col-brand">
            <Logo light />
            <p className="text-sm text-gray-300 leading-relaxed font-sans">
              {settings.footerDesc}
            </p>
            <div className="flex items-center gap-3 mt-2 flex-wrap" id="footer-social-icons">
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-maroon-900 border border-gold-500/30 flex items-center justify-center text-gold-300 hover:text-white hover:bg-gold-500 transition-all duration-300 hover:-translate-y-1"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-maroon-900 border border-gold-500/30 flex items-center justify-center text-gold-300 hover:text-white hover:bg-gold-500 transition-all duration-300 hover:-translate-y-1"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-maroon-900 border border-gold-500/30 flex items-center justify-center text-gold-300 hover:text-white hover:bg-gold-500 transition-all duration-300 hover:-translate-y-1"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.twitterUrl && (
                <a
                  href={settings.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-maroon-900 border border-gold-500/30 flex items-center justify-center text-gold-300 hover:text-white hover:bg-gold-500 transition-all duration-300 hover:-translate-y-1"
                  aria-label="Twitter/X"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-maroon-900 border border-gold-500/30 flex items-center justify-center text-gold-300 hover:text-white hover:bg-gold-500 transition-all duration-300 hover:-translate-y-1"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
              {settings.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="w-8 h-8 rounded-full bg-maroon-900 border border-gold-500/30 flex items-center justify-center text-gold-300 hover:text-white hover:bg-gold-500 transition-all duration-300 hover:-translate-y-1"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links Navigation */}
          <div className="flex flex-col gap-4" id="footer-col-links">
            <h4 className="font-serif text-lg font-bold text-gold-300 tracking-wider">Useful Navigation</h4>
            <div className="h-[2px] w-12 bg-gold-400 rounded-full" />
            <ul className="flex flex-col gap-2.5 text-sm text-gray-300 font-sans">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="hover:text-gold-300 hover:translate-x-1.5 transition-all duration-300 flex items-center cursor-pointer"
                >
                  Home & Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-gold-300 hover:translate-x-1.5 transition-all duration-300 flex items-center cursor-pointer"
                >
                  Company Story & Leadership
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('services')}
                  className="hover:text-gold-300 hover:translate-x-1.5 transition-all duration-300 flex items-center cursor-pointer"
                >
                  Our Professional HR Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('gallery')}
                  className="hover:text-gold-300 hover:translate-x-1.5 transition-all duration-300 flex items-center cursor-pointer"
                >
                  Office Gallery & Moments
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="hover:text-gold-300 hover:translate-x-1.5 transition-all duration-300 flex items-center cursor-pointer"
                >
                  Connect / Request Placement
                </button>
              </li>
            </ul>
          </div>

          {/* Core Contacts Column */}
          <div className="flex flex-col gap-4" id="footer-col-contact">
            <h4 className="font-serif text-lg font-bold text-gold-300 tracking-wider">Our Headquarters</h4>
            <div className="h-[2px] w-12 bg-gold-400 rounded-full" />
            <ul className="flex flex-col gap-3.5 text-sm text-gray-300 font-sans" id="footer-contact-items">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {settings.officeAddress}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-400 shrink-0" />
                <div className="flex flex-col">
                  <a href={`tel:${settings.primaryMobile}`} className="hover:text-gold-300 transition-colors">
                    {settings.primaryMobile}
                  </a>
                  {settings.secondaryMobile && (
                    <a href={`tel:${settings.secondaryMobile}`} className="hover:text-gold-300 transition-colors mt-0.5">
                      {settings.secondaryMobile}
                    </a>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-400 shrink-0" />
                <div className="flex flex-col">
                  <a href={`mailto:${settings.contactEmail}`} className="hover:text-gold-300 transition-colors">
                    {settings.contactEmail}
                  </a>
                  {settings.alternateEmail && (
                    <a href={`mailto:${settings.alternateEmail}`} className="hover:text-gold-300 transition-colors mt-0.5">
                      {settings.alternateEmail}
                    </a>
                  )}
                </div>
              </li>
            </ul>
          </div>

          {/* Luxury Newsletter Column */}
          <div className="flex flex-col gap-4" id="footer-col-newsletter">
            <h4 className="font-serif text-lg font-bold text-gold-300 tracking-wider">Executive Insights</h4>
            <div className="h-[2px] w-12 bg-gold-400 rounded-full" />
            <p className="text-sm text-gray-300 leading-relaxed font-sans">
              Subscribe to our monthly newsletter for human capital analytics, compensation reports, and leadership articles.
            </p>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                onOpenNewsletter();
              }} 
              className="flex flex-col gap-2.5 mt-2" 
              id="footer-newsletter-form"
            >
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter executive email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-maroon-900 border border-gold-500/30 rounded px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-gold-400 transition-all font-sans"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bg-gradient-to-r from-gold-500 to-gold-600 text-maroon-950 p-1.5 rounded hover:from-gold-400 hover:to-gold-500 transition-all cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              
              <button
                type="button"
                onClick={onOpenNewsletter}
                className="w-full border border-gold-500/30 hover:border-gold-400 text-gold-300 hover:text-white bg-maroon-900/50 hover:bg-maroon-900 font-sans font-bold text-[10px] uppercase tracking-widest py-2.5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                id="footer-newsletter-modal-trigger"
              >
                Join Executive Circle
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-maroon-900 flex flex-col sm:flex-row justify-between items-center gap-4" id="footer-bottom">
          <p className="text-xs text-gray-400 font-sans">
            {settings.copyrightText}
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-400 font-sans">
            <a href="#" className="hover:text-gold-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-300 transition-colors">Terms of Service</a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center gap-1.5 text-gold-300 hover:text-white transition-colors uppercase font-semibold cursor-pointer"
            >
              Back to Top
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
