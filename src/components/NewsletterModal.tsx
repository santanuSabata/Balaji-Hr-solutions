import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Send, CheckCircle, User, Building, Briefcase } from 'lucide-react';

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewsletterModal({ isOpen, onClose }: NewsletterModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    industry: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Auto-close modal on success after a short delay
  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => {
        onClose();
        // Reset state after closing animation
        setTimeout(() => {
          setIsSuccess(false);
          setFormData({ name: '', email: '', organization: '', industry: '' });
        }, 300);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [isSuccess, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.organization) return;
    
    setIsSubmitting(true);
    
    // Simulate API lead capture
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Persist subscription locally to prevent automatic popups
      localStorage.setItem('balaji_newsletter_subscribed', 'true');
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" id="newsletter-modal-overlay">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#210000]/75 backdrop-blur-md"
            id="newsletter-modal-backdrop"
          />

          {/* Premium Modal Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className="relative w-full max-w-lg bg-[#fdfcfb] border-2 border-[#D4AF37] overflow-hidden shadow-[0_25px_50px_-12px_rgba(128,0,0,0.35)] z-10 flex flex-col"
            id="newsletter-modal-card"
          >
            {/* Elegant Top Decorative Border Pattern */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#800000] via-[#D4AF37] to-[#800000]" />

            {/* Subtle Royal Crest / Seal background watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.015] pointer-events-none select-none">
              <svg width="400" height="400" viewBox="0 0 100 100" fill="currentColor" className="text-[#800000]">
                <circle cx="50" cy="50" r="40" />
              </svg>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#800000] p-1.5 hover:bg-[#f5f2ed] transition-all rounded-none cursor-pointer"
              aria-label="Close modal"
              id="newsletter-modal-close-btn"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content Area */}
            <div className="p-8 sm:p-10 flex-grow flex flex-col justify-center" id="newsletter-modal-body">
              {!isSuccess ? (
                <>
                  {/* Premium Heading */}
                  <div className="text-center mb-6 flex flex-col items-center" id="newsletter-modal-header">
                    <span className="font-mono text-[10px] font-bold tracking-[0.3em] text-[#D4AF37] uppercase">
                      Premium Sourcing Reports
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#800000] mt-2 tracking-tight">
                      Join the Executive Circle
                    </h3>
                    <div className="h-[1px] w-16 bg-[#D4AF37] mt-3" />
                    <p className="text-gray-600 text-xs sm:text-sm mt-3 leading-relaxed max-w-sm">
                      Access monthly human capital reports, compensation benchmarks, and executive placement insights in your sector.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-4" id="newsletter-modal-form">
                    {/* Name Input */}
                    <div className="relative" id="form-group-name">
                      <label className="sr-only" htmlFor="modal-input-name">Full Name</label>
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#800000]/60">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        id="modal-input-name"
                        required
                        placeholder="Your Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-[#fdfcfb] border border-[#80000020] focus:border-[#800000] rounded-none pl-10 pr-4 py-3 text-sm text-[#1a1a1a] placeholder-gray-400 outline-none transition-colors"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="relative" id="form-group-email">
                      <label className="sr-only" htmlFor="modal-input-email">Executive Email</label>
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#800000]/60">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        id="modal-input-email"
                        required
                        placeholder="Corporate Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-[#fdfcfb] border border-[#80000020] focus:border-[#800000] rounded-none pl-10 pr-4 py-3 text-sm text-[#1a1a1a] placeholder-gray-400 outline-none transition-colors"
                      />
                    </div>

                    {/* Organization Input */}
                    <div className="relative" id="form-group-org">
                      <label className="sr-only" htmlFor="modal-input-org">Organization</label>
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#800000]/60">
                        <Building className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        name="organization"
                        id="modal-input-org"
                        required
                        placeholder="Organization / Enterprise Name"
                        value={formData.organization}
                        onChange={handleChange}
                        className="w-full bg-[#fdfcfb] border border-[#80000020] focus:border-[#800000] rounded-none pl-10 pr-4 py-3 text-sm text-[#1a1a1a] placeholder-gray-400 outline-none transition-colors"
                      />
                    </div>

                    {/* Industry Sector Select */}
                    <div className="relative" id="form-group-industry">
                      <label className="sr-only" htmlFor="modal-input-industry">Industry Focus</label>
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#800000]/60">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <select
                        name="industry"
                        id="modal-input-industry"
                        required
                        value={formData.industry}
                        onChange={handleChange}
                        className="w-full bg-[#fdfcfb] border border-[#80000020] focus:border-[#800000] rounded-none pl-10 pr-8 py-3 text-sm text-[#1a1a1a] placeholder-gray-400 outline-none transition-colors appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select Your Industry Focus</option>
                        <option value="Technology">Technology & Digital Products</option>
                        <option value="Manufacturing">Manufacturing & Heavy Industry</option>
                        <option value="Finance">Financial Services & Banking</option>
                        <option value="Healthcare">Healthcare & Pharmaceuticals</option>
                        <option value="Logistics">Logistics, Retail & Supply Chain</option>
                        <option value="Other">Other Enterprise Sectors</option>
                      </select>
                      {/* Custom dropdown arrow */}
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#800000] hover:bg-[#600000] disabled:bg-gray-400 text-white font-sans font-bold text-xs uppercase tracking-widest py-4 shadow-md transition-all duration-300 relative overflow-hidden group select-none cursor-pointer"
                      id="newsletter-modal-submit-btn"
                    >
                      {/* Hover Slide Effect */}
                      <span className="absolute inset-0 w-full h-full bg-[#D4AF37]/15 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                      
                      <span className="relative flex items-center justify-center gap-2">
                        {isSubmitting ? (
                          <>
                            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Verifying Credentials...
                          </>
                        ) : (
                          <>
                            Request Access Invitation
                            <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                          </>
                        )}
                      </span>
                    </button>
                  </form>

                  {/* Privacy details */}
                  <p className="text-center text-[10px] text-gray-400 font-sans mt-5">
                    We secure your data with absolute trust. Unsubscribe at any time with a single click.
                  </p>
                </>
              ) : (
                /* Beautiful Gold/Maroon success card */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 flex flex-col items-center"
                  id="newsletter-modal-success"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                  >
                    <CheckCircle className="w-16 h-16 text-[#D4AF37] mb-6 stroke-[1.5]" />
                  </motion.div>
                  <h3 className="font-serif text-2xl font-bold text-[#800000] mb-2 tracking-tight">
                    Invitation Confirmed
                  </h3>
                  <div className="h-[1px] w-12 bg-[#D4AF37] mb-4" />
                  <p className="text-gray-600 text-sm max-w-sm leading-relaxed mb-6 font-sans">
                    Welcome to the Circle, <span className="font-semibold text-gray-800">{formData.name}</span>. Your onboarding brief is winging its way to <span className="font-mono text-xs text-[#800000] font-semibold">{formData.email}</span>.
                  </p>
                  <span className="font-sans text-[10px] text-gray-400 uppercase tracking-widest font-semibold animate-pulse">
                    Onboarding secure... returning shortly
                  </span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
