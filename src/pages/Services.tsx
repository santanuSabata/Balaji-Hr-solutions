import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  Target,
  Zap,
  Sparkles,
  ChevronRight,
  UserCheck,
  Crown,
  Users,
  TrendingUp,
  PieChart,
  Award,
  ShieldCheck,
  Compass,
  ArrowRight,
  ShieldAlert,
  SlidersHorizontal,
  PhoneCall,
  Plus,
  Minus
} from 'lucide-react';
import { servicesData } from '../data/hrData';
import { Page, ServiceItem } from '../types';
import Helmet from '../components/Helmet';
import { apiService } from '../services/api';

interface ServicesProps {
  setCurrentPage: (page: Page) => void;
  setSelectedRequirement?: (req: string) => void;
}

type CategoryFilter = 'all' | 'recruitment' | 'consulting' | 'management';

export default function Services({ setCurrentPage, setSelectedRequirement }: ServicesProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [liveServices, setLiveServices] = useState<any[]>(servicesData);

  useEffect(() => {
    // Sync with Live Services from Express DB
    apiService.services.fetchAll().then(data => {
      if (data && data.length > 0) {
        const activeOnly = data.filter((s: any) => s.status === 'active' || s.status === undefined);
        if (activeOnly.length > 0) {
          setLiveServices(activeOnly);
        }
      }
    }).catch(() => {});
  }, []);

  const faqItems = [
    {
      question: "What is Balaji HR Solutions' typical turnaround time for executive hiring?",
      answer: "For premium and executive search assignments, we typically deliver our first fully vetted shortlist of candidates within 7 to 10 business days. General staffing or replacement hires are often ready in under 5 business days, thanks to our actively maintained database of passive talent."
    },
    {
      question: "How does your 30-day candidate replacement guarantee operate?",
      answer: "If a placed candidate leaves the organization or fails to meet the predefined operational and performance parameters within their first 30 days of onboarding, we initiate an immediate priority search to provide a qualified replacement at absolutely zero additional cost to your enterprise."
    },
    {
      question: "Do you manage end-to-end statutory compliance like PF, ESIC, and labor regulations?",
      answer: "Yes, our specialized operations division acts as a fully licensed statutory contractor. We manage end-to-end compliance including Provident Fund (PF) registrations and deposits, Employee State Insurance Corporation (ESIC) filings, professional tax deductions, and state labor contract license registrations."
    },
    {
      question: "Which industries do you specialize in for recruitment services?",
      answer: "Our key areas of operational expertise include Technology, Manufacturing & Heavy Industrials, Financial Services, Healthcare & Pharmaceuticals, and Retail & Logistics. We adapt our deep market insights to fit both regional Odisha requirements and nationwide pan-India searches."
    },
    {
      question: "How does your fee structure work for HR consultancy and executive search?",
      answer: "We offer highly customized fee frameworks aligned with your business scale. These range from percentage-based contingency recruitment fees to retained search arrangements for sensitive leadership roles, as well as monthly subscription agreements for outsourced payroll and compliance auditing."
    }
  ];

  // Filter services dynamically
  const filteredServices = liveServices.filter(
    (service) => activeFilter === 'all' || service.category === activeFilter
  );

  const getIconComponent = (name: string) => {
    switch (name) {
      case 'Briefcase': return <Briefcase className="w-6 h-6" />;
      case 'Target': return <Target className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6" />;
      case 'Crown': return <Crown className="w-6 h-6" />;
      case 'Users': return <Users className="w-6 h-6" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6" />;
      case 'PieChart': return <PieChart className="w-6 h-6" />;
      case 'Award': return <Award className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Compass': return <Compass className="w-6 h-6" />;
      default: return <Briefcase className="w-6 h-6" />;
    }
  };

  const handleRequestService = (serviceTitle: string) => {
    if (setSelectedRequirement) {
      setSelectedRequirement(serviceTitle);
    }
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoriesList: { label: string; filter: CategoryFilter }[] = [
    { label: 'All Frameworks', filter: 'all' },
    { label: 'Recruitment Solutions', filter: 'recruitment' },
    { label: 'HR Strategy & Consulting', filter: 'consulting' },
    { label: 'Talent Management', filter: 'management' },
  ];

  return (
    <div className="pt-20 overflow-x-hidden bg-[#fdfcfb]" id="services-page-container">
      <Helmet 
        title="Executive Sourcing & HR Management Services" 
        description="Explore our elite HR recruitment solutions, corporate compliance audits, professional headhunting frameworks, and executive searches tailored for multi-office enterprises."
        keywords="Executive Recruiting Services, Sourcing Services, Payroll Outsourcing, Statutory HR Auditing, Labor Contract Odisha, Recruitment Frameworks"
      />
      {/* PAGE BANNER HERO */}
      <section className="relative bg-[#fdfcfb] py-24 px-4 sm:px-6 lg:px-8 text-center border-b border-[#80000010]" id="services-hero">
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center gap-2">
          <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#800000] uppercase">
            Professional Directories
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#800000] tracking-tight mt-2">
            Our Human Capital Frameworks
          </h1>
          <div className="h-[1px] w-20 bg-[#D4AF37] mt-4" />
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed mt-4">
            Highly organized, compliant, and metrics-driven workforce structures engineered to help enterprise businesses acquire high-performance personnel smoothly.
          </p>
        </div>
      </section>

      {/* SERVICE FILTER CONTROLS */}
      <section className="py-8 bg-[#fdfcfb] border-b border-[#80000010]" id="services-filters">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center gap-2 text-[#800000]" id="filter-label">
            <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest">Filter Specialized Practices:</span>
          </div>

          <div className="flex flex-wrap gap-2 justify-center" id="filter-buttons-container">
            {categoriesList.map((cat) => (
              <button
                key={cat.filter}
                onClick={() => setActiveFilter(cat.filter)}
                className={`px-4 py-2.5 rounded-none text-[11px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeFilter === cat.filter
                    ? 'bg-[#800000] text-white shadow-none'
                    : 'bg-[#f5f2ed] text-[#4a4a4a] hover:bg-[#eadecc] hover:text-[#800000]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* DETAILED SERVICE CARDS GRID */}
      <section className="py-24 bg-[#fdfcfb]" id="services-directory-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="services-list-container">
            <AnimatePresence mode="wait">
              {filteredServices.map((service) => {
                const isHovered = hoveredCard === service.id;
                return (
                  <motion.div
                    layout
                    key={service.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    onMouseEnter={() => setHoveredCard(service.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className="bg-[#fdfcfb] rounded-none border border-[#80000015] p-8 hover:border-[#800000] transition-colors flex flex-col justify-between min-h-[380px] hover:shadow-xl"
                    id={`service-card-detailed-${service.id}`}
                  >
                    <div>
                      {/* Category tag */}
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#800000] bg-[#f5f2ed] border border-[#80000010] px-3 py-1.5 rounded-none">
                          {service.category === 'recruitment' && 'Placement Division'}
                          {service.category === 'consulting' && 'Strategic Consultancy'}
                          {service.category === 'management' && 'Operations Division'}
                        </span>
                        
                        <div className={`w-10 h-10 rounded-none bg-[#f5f2ed] text-[#800000] flex items-center justify-center transition-colors duration-300 ${
                          isHovered ? 'bg-[#800000] text-[#fdfcfb]' : ''
                        }`}>
                          {getIconComponent(service.iconName)}
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="font-serif text-2xl font-bold text-[#800000] mb-3">
                        {service.title}
                      </h3>

                      {/* Long Description */}
                      <p className="text-gray-600 text-sm leading-relaxed mb-6">
                        {service.longDescription}
                      </p>

                      {/* Features Checklist */}
                      <div className="mb-8 border-t border-[#80000010] pt-6">
                        <h4 className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                          Operational Features Include:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" id={`features-checklist-${service.id}`}>
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-gray-500">
                              <div className="w-1 h-1 bg-[#D4AF37] shrink-0 mt-2" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action button */}
                    <div className="pt-6 border-t border-[#80000010] flex items-center justify-between">
                      <span className="text-[10px] text-gray-400 font-mono">Retainer Options Available</span>
                      <button
                        onClick={() => handleRequestService(service.title)}
                        className="group inline-flex items-center gap-2 bg-transparent hover:bg-[#800000] text-[#800000] hover:text-white font-sans text-[10px] font-bold py-2.5 px-5 rounded-none border border-[#80000020] transition-colors duration-300 cursor-pointer uppercase tracking-widest"
                      >
                        <span>Request Framework</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ADDITIONAL SPECIALIZED FRAMEWORK SECTION */}
      <section className="py-24 bg-[#800000] text-white relative overflow-hidden" id="compliance-framework">
        <div className="absolute right-[-100px] top-[-100px] w-96 h-96 bg-gradient-to-l from-[#D4AF37]/15 to-transparent filter blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left side text */}
            <div className="lg:col-span-7 flex flex-col gap-6" id="compliance-copy">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
                  Statutory & Compliance Vetting
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-white leading-tight">
                  Guaranteed Zero-Liability Workforce Scaling
                </h2>
                <div className="h-[1px] w-12 bg-[#D4AF37] mt-3" />
              </div>

              <p className="text-[#f5f2ed]/80 text-sm leading-relaxed">
                Balaji HR Solutions maintains elite alignment with local and national labor codes, Provident Fund (PF) mandates, Employee State Insurance (ESI) compliance, and seasonal wage criteria. We ensure your temporary and contractual workforce operates completely liability-free.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                <div className="flex items-center gap-2 text-xs text-[#f5f2ed]">
                  <ShieldAlert className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>100% PF & ESI filing compliance</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#f5f2ed]">
                  <ShieldAlert className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Complete legal payroll auditing</span>
                </div>
              </div>
            </div>

            {/* Right side contact CTA */}
            <div className="lg:col-span-5 bg-[#fdfcfb] text-[#1a1a1a] p-8 rounded-none border border-[#D4AF37]/30 text-center flex flex-col items-center gap-5 shadow-2xl animate-fade-in" id="compliance-card">
              <PhoneCall className="w-10 h-10 text-[#800000]" />
              <h4 className="font-serif text-lg font-bold text-[#800000]">Have A Custom Payroll Or Contract Challenge?</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                We design personalized statutory solutions and flexible scale-up contracts to resolve operational bottlenecks seamlessly.
              </p>
              <button
                onClick={() => handleRequestService('Custom Compliance & Contract Payroll Setup')}
                className="w-full bg-[#800000] hover:bg-[#600000] text-white font-sans text-xs font-bold py-4 rounded-none tracking-widest uppercase transition-colors shadow-md cursor-pointer"
              >
                Schedule A Legal Consultation
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-[#fdfcfb] border-t border-[#80000010]" id="services-faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-16 flex flex-col items-center gap-2" id="faq-header">
            <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#800000] uppercase">
              Addressing Your Curiosities
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#800000] mt-2">
              Frequently Asked Questions
            </h2>
            <div className="h-[1px] w-20 bg-[#D4AF37] mt-4" />
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed mt-4">
              Clear, structured answers regarding our search mechanisms, statutory assurances, and tailored corporate consultancy models.
            </p>
          </div>

          {/* Accordion container */}
          <div className="flex flex-col gap-4" id="faq-accordion-group">
            {faqItems.map((faq, index) => {
              const isOpen = activeFaqIndex === index;
              return (
                <div 
                  key={index}
                  className="border border-[#80000015] bg-[#fdfcfb] hover:border-[#800000] transition-all duration-300 rounded-none overflow-hidden"
                  id={`faq-item-container-${index}`}
                >
                  <button
                    onClick={() => setActiveFaqIndex(isOpen ? null : index)}
                    className="w-full flex justify-between items-center p-6 text-left cursor-pointer select-none group"
                    aria-expanded={isOpen}
                    id={`faq-item-btn-${index}`}
                  >
                    <span className="font-serif text-base sm:text-lg font-bold text-[#800000] group-hover:text-[#600000] transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <span className="ml-4 shrink-0 flex items-center justify-center w-8 h-8 rounded-none bg-[#f5f2ed] text-[#800000] group-hover:bg-[#800000] group-hover:text-[#fdfcfb] transition-all duration-300">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-item-content-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0 border-t border-[#80000010] text-gray-600 text-sm leading-relaxed mt-4 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
}
