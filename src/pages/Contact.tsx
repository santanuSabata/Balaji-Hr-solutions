import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, CheckCircle, Send, AlertCircle, Sparkles, Building, PhoneCall, Clock } from 'lucide-react';
import { ContactFormData } from '../types';
import Helmet from '../components/Helmet';
import { useSettings } from '../context/SettingsContext';

interface ContactProps {
  selectedRequirement?: string;
  setSelectedRequirement?: (req: string) => void;
}

export default function Contact({ selectedRequirement = '', setSelectedRequirement }: ContactProps) {
  const { settings } = useSettings();
  // 1. Contact Form States
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phoneNumber: '',
    companyName: '',
    requirementDetails: selectedRequirement || ''
  });

  const [formErrors, setFormErrors] = useState<Partial<ContactFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);

  // 2. Form Field Validator
  const validateForm = () => {
    const errors: Partial<ContactFormData> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+() \-]{10,15}$/;

    if (!formData.fullName.trim()) errors.fullName = 'Full Name is required.';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email)) {
      errors.email = 'Please provide a valid corporate email.';
    }
    if (!formData.phoneNumber.trim()) {
      errors.phoneNumber = 'Phone Number is required.';
    } else if (!phoneRegex.test(formData.phoneNumber)) {
      errors.phoneNumber = 'Provide a valid 10-15 digit phone number.';
    }
    if (!formData.companyName.trim()) errors.companyName = 'Company name is required.';
    if (!formData.requirementDetails.trim()) errors.requirementDetails = 'Please specify your requirement details.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // 3. Form submission handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setSubmittedData({ ...formData });
        setIsSubmitting(false);
        setIsSuccessModalOpen(true);
        // Clear form
        setFormData({
          fullName: '',
          email: '',
          phoneNumber: '',
          companyName: '',
          requirementDetails: ''
        });
        if (setSelectedRequirement) {
          setSelectedRequirement('');
        }
      }, 1500);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear specific field error as user types
    if (formErrors[name as keyof ContactFormData]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="pt-20 min-h-screen overflow-x-hidden font-sans bg-[#fdfcfb]" id="contact-page-container">
      <Helmet 
        title="Contact & Corporate Sourcing Intake" 
        description="Connect with Balaji HR Solutions' principal partners in Odisha. Submit your corporate hiring briefing dossier or payroll management inquiry, and we'll respond within 4 hours."
        keywords="Contact Balaji HR, HR Agency Address, Sourcing Inquiry, Executive Headhunters Odisha Phone, Hire Staff Bhubaneswar, Corporate Briefing"
      />
      
      {/* PAGE BANNER HERO */}
      <section className="relative bg-[#fdfcfb] py-24 px-4 sm:px-6 lg:px-8 text-center border-b border-[#80000010]" id="contact-hero">
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center gap-2">
          <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#800000] uppercase">
            Request Proposal
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#800000] tracking-tight mt-2">
            Connect With Balaji HR Solutions
          </h1>
          <div className="h-[1px] w-20 bg-[#D4AF37] mt-4" />
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed mt-4">
            Our consulting division operates with swift compliance and deep alignment. Fill out our briefing dossier below, and a principal recruiter will respond within 4 business hours.
          </p>
        </div>
      </section>

      {/* CORE CONTACT AND BRIEFING PANEL */}
      <section className="py-24 bg-[#fdfcfb] border-b border-[#80000010]" id="contact-briefing-division">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Office Meta Details & Mock Map */}
            <div className="lg:col-span-5 flex flex-col gap-8" id="contact-details-column">
              
              {/* Branding and Greeting */}
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase">Our Headquarters</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#800000]">Reach Our Executive Offices</h2>
                <div className="h-[1px] w-12 bg-[#800000] mt-2" />
              </div>

              {/* Specific Contact details block */}
              <div className="flex flex-col gap-6 bg-[#fdfcfb] p-8 rounded-none border border-[#80000015] hover:border-[#800000] transition-colors shadow-none" id="office-contact-card">
                
                {/* Physical address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-none bg-[#f5f2ed] text-[#800000] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#800000] mb-1">Corporate Headquarters</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {settings.officeAddress}
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-none bg-[#f5f2ed] text-[#800000] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#800000] mb-1">Direct Consulting Lines</h4>
                    <div className="flex flex-col">
                      <a href={`tel:${settings.primaryMobile}`} className="text-[#800000] hover:text-[#500000] text-sm font-semibold transition-colors">
                        {settings.primaryMobile}
                      </a>
                      {settings.secondaryMobile && (
                        <a href={`tel:${settings.secondaryMobile}`} className="text-[#800000] hover:text-[#500000] text-sm font-semibold transition-colors mt-1">
                          {settings.secondaryMobile}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Email address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-none bg-[#f5f2ed] text-[#800000] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#800000] mb-1">Corporate Sourcing Email</h4>
                    <div className="flex flex-col">
                      <a href={`mailto:${settings.contactEmail}`} className="text-[#800000] hover:text-[#500000] text-sm font-semibold transition-colors">
                        {settings.contactEmail}
                      </a>
                      {settings.alternateEmail && (
                        <a href={`mailto:${settings.alternateEmail}`} className="text-[#800000] hover:text-[#500000] text-sm font-semibold transition-colors mt-1">
                          {settings.alternateEmail}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Work hours */}
                <div className="flex items-start gap-4 pt-4 border-t border-[#80000010]">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <p className="text-xs text-gray-500 leading-relaxed">
                    <strong>Operating Hours:</strong> Monday - Saturday (09:30 AM - 06:30 PM). Sunday Closed.
                  </p>
                </div>

              </div>

              {/* Google Map Mock - Beautiful and completely self-contained SVG Road Map */}
              <div className="flex flex-col gap-2.5" id="mock-map-section">
                <h4 className="font-serif text-base font-bold text-[#800000] flex items-center gap-2">
                  <span>Jayadev Vihar Location Hub</span>
                </h4>
                
                <div className="relative rounded-none overflow-hidden border border-[#80000015] aspect-[16/10] bg-[#FAF8F5] select-none group shadow-sm" id="svg-road-map">
                  
                  {/* Decorative map grids and routes */}
                  <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    {/* Background parks */}
                    <rect x="10%" y="10%" width="30%" height="25%" fill="#E3ECCF" rx="0" />
                    <rect x="65%" y="55%" width="25%" height="30%" fill="#E3ECCF" rx="0" />
                    
                    {/* Roads and Avenues */}
                    <path d="M 0,40 L 400,40" stroke="#FFFFFF" strokeWidth="12" />
                    <path d="M 0,40 L 400,40" stroke="#E2DED6" strokeWidth="2" />
                    
                    <path d="M 120,0 L 120,300" stroke="#FFFFFF" strokeWidth="14" />
                    <path d="M 120,0 L 120,300" stroke="#E2DED6" strokeWidth="2" />
 
                    <path d="M 0,160 L 400,160" stroke="#FFFFFF" strokeWidth="16" />
                    <path d="M 0,160 L 400,160" stroke="#E5D9C4" strokeWidth="2" />
 
                    <path d="M 280,0 L 280,300" stroke="#FFFFFF" strokeWidth="10" />
                    <path d="M 280,0 L 280,300" stroke="#E2DED6" strokeWidth="2" />
 
                    {/* Neighborhood Text indicators */}
                    <text x="135" y="25" fill="#A5A096" fontSize="8" fontFamily="sans-serif" letterSpacing="1">NATIONAL HIGHWAY 16</text>
                    <text x="10" y="150" fill="#A5A096" fontSize="8" fontFamily="sans-serif" letterSpacing="1">JAYADEV VIHAR RD</text>
                    
                    {/* Floating Office Pointer pin */}
                    <g transform="translate(280, 160)" className="cursor-pointer">
                      {/* Pulse ring */}
                      <circle cx="0" cy="0" r="14" fill="#800000" opacity="0.15" className="animate-ping" />
                      <circle cx="0" cy="0" r="8" fill="#800000" opacity="0.3" />
                      
                      {/* Pin marker */}
                      <path d="M 0,0 C -5,-5 -8,-12 -8,-16 C -8,-21 -4,-25 0,-25 C 4,-25 8,-21 8,-16 C 8,-12 5,-5 0,0 Z" fill="#800000" stroke="#FFFFFF" strokeWidth="1" />
                      <circle cx="0" cy="-16" r="3" fill="#D4AF37" />
                    </g>
                  </svg>
 
                  {/* Absolute map overlay card */}
                  <div className="absolute bottom-3 left-3 bg-[#fdfcfb]/95 backdrop-blur-sm p-3 rounded-none shadow-sm border border-[#80000015] max-w-[200px]" id="map-address-overlay">
                    <h5 className="text-[11px] font-bold text-[#800000] font-serif mb-0.5">{settings.websiteName} HQ</h5>
                    <p className="text-[9px] text-gray-500 leading-tight">{settings.officeAddress}</p>
                  </div>
                  
                  {/* Floating zoom indicator */}
                  <div className="absolute top-3 right-3 bg-white py-1 px-2.5 rounded-none text-[9px] font-bold text-gray-400 border border-gray-200">
                    Interactive Map Active
                  </div>
                </div>
 
              </div>
 
            </div>
 
            {/* Right Column: Premium Interactive Contact Form */}
            <div className="lg:col-span-7" id="contact-form-column">
              <div className="bg-[#fdfcfb] p-8 sm:p-10 rounded-none border border-[#80000015] hover:border-[#800000] transition-colors relative overflow-hidden shadow-none" id="corporate-intake-form">
                
                {/* Visual top border line */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-[#800000]" />
                
                <div className="flex flex-col gap-2 mb-8">
                  <span className="font-mono text-[9px] font-bold text-[#D4AF37] uppercase tracking-[0.25em] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Executive Briefing Dossier</span>
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#800000]">Let’s Find The Right Talent</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Provide your enterprise requirements, and our sourcing managers will compile a specialized candidate blueprint for your division.
                  </p>
                </div>
 
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" id="contact-form">
                  
                  {/* Row 1: Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" id="form-row-1">
                    {/* Full Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="fullName" className="text-xs font-semibold text-gray-700 uppercase tracking-wider font-sans">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Suresh Kumar"
                        className={`w-full bg-[#fdfcfb] border rounded-none px-3 py-2.5 text-sm focus:outline-none transition-colors ${
                          formErrors.fullName ? 'border-red-400 focus:border-red-500' : 'border-[#80000015] focus:border-[#800000]'
                        }`}
                      />
                      {formErrors.fullName && (
                        <span className="text-[10px] text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.fullName}
                        </span>
                      )}
                    </div>
 
                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-gray-700 uppercase tracking-wider font-sans">
                        Corporate Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. suresh@enterprise.com"
                        className={`w-full bg-[#fdfcfb] border rounded-none px-3 py-2.5 text-sm focus:outline-none transition-colors ${
                          formErrors.email ? 'border-red-400 focus:border-red-500' : 'border-[#80000015] focus:border-[#800000]'
                        }`}
                      />
                      {formErrors.email && (
                        <span className="text-[10px] text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.email}
                        </span>
                      )}
                    </div>
                  </div>
 
                  {/* Row 2: Phone and Company Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" id="form-row-2">
                    {/* Phone Number */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phoneNumber" className="text-xs font-semibold text-gray-700 uppercase tracking-wider font-sans">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phoneNumber"
                        name="phoneNumber"
                        required
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        placeholder="e.g. +91 98765 43210"
                        className={`w-full bg-[#fdfcfb] border rounded-none px-3 py-2.5 text-sm focus:outline-none transition-colors ${
                          formErrors.phoneNumber ? 'border-red-400 focus:border-red-500' : 'border-[#80000015] focus:border-[#800000]'
                        }`}
                      />
                      {formErrors.phoneNumber && (
                        <span className="text-[10px] text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.phoneNumber}
                        </span>
                      )}
                    </div>
 
                    {/* Company Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="companyName" className="text-xs font-semibold text-gray-700 uppercase tracking-wider font-sans">
                        Company Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleInputChange}
                        placeholder="e.g. Apex Global Ltd"
                        className={`w-full bg-[#fdfcfb] border rounded-none px-3 py-2.5 text-sm focus:outline-none transition-colors ${
                          formErrors.companyName ? 'border-red-400 focus:border-red-500' : 'border-[#80000015] focus:border-[#800000]'
                        }`}
                      />
                      {formErrors.companyName && (
                        <span className="text-[10px] text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.companyName}
                        </span>
                      )}
                    </div>
                  </div>
 
                  {/* Requirement Details */}
                  <div className="flex flex-col gap-1.5" id="form-row-requirement">
                    <label htmlFor="requirementDetails" className="text-xs font-semibold text-gray-700 uppercase tracking-wider font-sans">
                      Requirement Details & Roles Needed <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="requirementDetails"
                      name="requirementDetails"
                      required
                      rows={5}
                      value={formData.requirementDetails}
                      onChange={handleInputChange}
                      placeholder="e.g. Looking to hire 3 Lead Software Engineers and 1 VP of Operations. Kindly share candidates shortlist timeframe..."
                      className={`w-full bg-[#fdfcfb] border rounded-none px-3 py-2.5 text-sm focus:outline-none transition-colors resize-none ${
                        formErrors.requirementDetails ? 'border-red-400 focus:border-red-500' : 'border-[#80000015] focus:border-[#800000]'
                      }`}
                    />
                    {formErrors.requirementDetails && (
                      <span className="text-[10px] text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {formErrors.requirementDetails}
                      </span>
                    )}
                  </div>
 
                  {/* Submission Action Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 group relative w-full inline-flex items-center justify-center gap-2 bg-[#800000] hover:bg-[#600000] text-white font-sans text-xs font-bold py-4 px-6 rounded-none shadow-none transition-all duration-300 disabled:opacity-75 cursor-pointer overflow-hidden uppercase tracking-widest"
                    id="btn-submit-contact"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Verifying Parameters...</span>
                        </>
                      ) : (
                        <>
                          <span>Transmit Briefing Dossier</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </span>
                  </button>
 
                  <p className="text-[10px] text-center text-gray-400 mt-2">
                    Balaji HR Solutions strictly protects corporate intellectual capital under NDAs.
                  </p>
 
                </form>
 
              </div>
            </div>
 
          </div>
 
        </div>
      </section>
 
      {/* LUXURY SUCCESS MODAL FEEDBACK */}
      <AnimatePresence>
        {isSuccessModalOpen && submittedData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSuccessModalOpen(false)}
            className="fixed inset-0 bg-[#140000]/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            id="success-modal-overlay"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#fdfcfb] rounded-none max-w-lg w-full p-8 shadow-2xl border border-[#D4AF37]/30 relative text-center"
              id="success-modal-card"
            >
              {/* Gold Top line */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-[#800000]" />
 
              {/* Animated checkmark icon */}
              <div className="w-14 h-14 rounded-none bg-green-50 text-green-700 flex items-center justify-center mx-auto mb-6 border border-green-200">
                <CheckCircle className="w-8 h-8" />
              </div>
 
              {/* Success Messages */}
              <span className="font-mono text-[9px] font-bold text-[#D4AF37] uppercase tracking-[0.25em] block mb-1">
                Dossier Transmitted Successfully
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#800000] mb-3">
                Thank You, {submittedData.fullName}
              </h3>
              <p className="text-gray-600 text-xs leading-relaxed max-w-md mx-auto mb-6">
                Your resource procurement requirements have been safely logged under Balaji HR’s secure database. A principal recruiter is auditing your profile and will coordinate candidates blueprints shortly.
              </p>
 
              {/* Logged Parameters Summary */}
              <div className="bg-[#f5f2ed] p-4 rounded-none border border-[#80000015] text-left text-xs mb-6 flex flex-col gap-2.5">
                <div className="flex justify-between items-center py-1 border-b border-[#80000010]">
                  <span className="font-semibold text-gray-500 uppercase tracking-wider font-mono text-[9px]">Client Company</span>
                  <span className="font-bold text-[#800000]">{submittedData.companyName}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-[#80000010]">
                  <span className="font-semibold text-gray-500 uppercase tracking-wider font-mono text-[9px]">Transmitted Email</span>
                  <span className="font-medium text-gray-700">{submittedData.email}</span>
                </div>
                <div className="flex flex-col gap-1 py-1">
                  <span className="font-semibold text-gray-500 uppercase tracking-wider font-mono text-[9px]">Logged Requirements</span>
                  <p className="text-gray-600 italic line-clamp-2 leading-relaxed">"{submittedData.requirementDetails}"</p>
                </div>
              </div>
 
              {/* Dismiss controls */}
              <button
                onClick={() => setIsSuccessModalOpen(false)}
                className="w-full bg-[#800000] hover:bg-[#600000] text-white font-sans text-xs font-bold py-3.5 rounded-none tracking-widest uppercase transition-colors cursor-pointer"
                id="btn-close-success"
              >
                Return To Workspace
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
 
    </div>
  );
}
