import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  Target,
  Zap,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Star,
  Users,
  Award,
  TrendingUp,
  UserCheck,
  Crown,
  Compass,
  PieChart,
  ShieldCheck,
  PhoneCall
} from 'lucide-react';
import { Page } from '../types';
import { servicesData, processSteps, statItems, whyChooseUsFeatures, testimonials } from '../data/hrData';
import Helmet from '../components/Helmet';
import { apiService } from '../services/api';
import { useSettings } from '../context/SettingsContext';

interface HomeProps {
  setCurrentPage: (page: Page) => void;
}

export default function Home({ setCurrentPage }: HomeProps) {
  const { settings } = useSettings();
  const [cmsHome, setCmsHome] = useState({
    heroTitle: "Building Successful Careers & Stronger Businesses.",
    heroSubtitle: "Balaji HR Solutions connects global enterprises with high-caliber talent through professional recruitment and luxury-tier HR consulting.",
    heroCtaText: "Explore Services",
    section1Title: "Uncompromising Standards in Human Talent",
    section1Desc: "From high-confidential headhunting to robust statutory compliance, our consultants deploy elite personnel frameworks built to grow your business capacity."
  });
  const [liveTestimonials, setLiveTestimonials] = useState<any[]>(testimonials);

  useEffect(() => {
    // Sync with Live CMS data from Express server
    apiService.cms.fetchCmsData().then(data => {
      if (data && data.home) {
        setCmsHome({
          heroTitle: data.home.heroTitle || cmsHome.heroTitle,
          heroSubtitle: data.home.heroSubtitle || cmsHome.heroSubtitle,
          heroCtaText: data.home.heroCtaText || cmsHome.heroCtaText,
          section1Title: data.home.section1Title || cmsHome.section1Title,
          section1Desc: data.home.section1Desc || cmsHome.section1Desc,
        });
      }
    }).catch(() => {});

    // Sync with Live Testimonials from Express server
    apiService.testimonials.fetchAll().then(data => {
      if (data && data.length > 0) {
        const activeOnly = data.filter((t: any) => t.status === 'active' || t.status === undefined);
        if (activeOnly.length > 0) {
          setLiveTestimonials(activeOnly);
        }
      }
    }).catch(() => {});
  }, []);

  // 1. Text Scroll-Fade Animation Hook (fades out text when scroll is ~30% of hero height)
  const [scrollOpacity, setScrollOpacity] = useState(1);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight || 800;
      const fadeLimit = heroHeight * 0.35; // 35% of screen height
      const currentScroll = window.scrollY;

      if (currentScroll <= 0) {
        setScrollOpacity(1);
      } else if (currentScroll >= fadeLimit) {
        setScrollOpacity(0);
      } else {
        // Linear fade out
        setScrollOpacity(1 - currentScroll / fadeLimit);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Statistics Counter Effect
  useEffect(() => {
    const targets = statItems.map(item => item.value);
    const duration = 2000; // 2 seconds
    const steps = 50;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextCounts = targets.map(target => {
        const increment = target / steps;
        const currentVal = Math.round(increment * currentStep);
        return currentVal > target ? target : currentVal;
      });

      setCounts(nextCounts);

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(targets);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  // 3. Testimonial Slider Controls
  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % liveTestimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + liveTestimonials.length) % liveTestimonials.length);
  };

  // 4. Map icon name to Lucide Icon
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

  return (
    <div className="overflow-x-hidden bg-[#fdfcfb]" id="home-page-container">
      <Helmet 
        title="Elite Recruitment & HR Consulting" 
        description="Balaji HR Solutions is Odisha's premier executive recruitment and human capital consulting firm. Discover premium executive hiring, compliant payroll systems, and statutory solutions."
        keywords="Balaji HR, HR Solutions, Executive Search, Headhunting, Payroll Outsourcing, Statutory Compliance, Staffing, Odisha Hiring, Recruitment Agencies India"
      />
      {/* SECTION 1: HERO SECTION - Editorial Aesthetic Luxury Column Layout */}
      <section
        className="relative min-h-screen bg-[#fdfcfb] flex items-center pt-28 pb-16 overflow-hidden border-b border-[#80000010]"
        id="hero-section"
      >
        {/* Subtle classic paper/cube grid patterns */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" id="hero-pattern-bg">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#800000" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Premium Editorial Copy with border-l design and serif text */}
            <div
              className="lg:col-span-7 flex flex-col justify-center"
              style={{ opacity: scrollOpacity, transition: 'opacity 0.05s ease-out' }}
              id="hero-copy-container"
            >
              <div className="mb-6 inline-flex items-center gap-2">
                <div className="h-[1.5px] w-12 bg-[#D4AF37]"></div>
                <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-[11px] font-bold">Elite Recruitment Group</span>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[72px] leading-[1.05] text-[#800000] mb-8 tracking-tight font-medium" id="hero-main-title">
                {cmsHome.heroTitle}
              </h1>

              <p className="text-[#4a4a4a] text-base sm:text-lg max-w-md leading-relaxed mb-10 border-l-2 border-[#D4AF37] pl-6" id="hero-subtitle">
                {cmsHome.heroSubtitle}
              </p>

              {/* Hero Action Buttons - Sharp Corners & Gold Transitions */}
              <div className="flex flex-wrap gap-4" id="hero-actions">
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="px-10 py-4 bg-[#800000] text-white hover:bg-[#600000] transition-colors rounded-none flex items-center gap-3 uppercase tracking-widest text-xs font-bold shadow-md cursor-pointer group"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {cmsHome.heroCtaText}
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </button>

                <button
                  onClick={() => setCurrentPage('services')}
                  className="px-10 py-4 border border-[#800000] text-[#800000] hover:bg-[#800000]/5 transition-colors rounded-none uppercase tracking-widest text-xs font-bold cursor-pointer"
                >
                  Contact Us
                </button>
              </div>

              {/* Verified Trust Tag */}
              <div className="flex items-center gap-4 mt-12 pt-6 border-t border-[#80000010] opacity-80">
                <div className="flex -space-x-1.5">
                  <img className="w-8 h-8 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="avatar" referrerPolicy="no-referrer" />
                  <img className="w-8 h-8 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="avatar" referrerPolicy="no-referrer" />
                  <img className="w-8 h-8 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=80&q=80" alt="avatar" referrerPolicy="no-referrer" />
                </div>
                <p className="text-[11px] font-sans tracking-wide text-[#4a4a4a]">
                  Connecting leaders for over <strong className="font-semibold text-[#800000]">10+ Years</strong> across global networks.
                </p>
              </div>
            </div>

            {/* Right Column: Visual Brand Element with Overlapping Premium Cards & Badges */}
            <div className="lg:col-span-5 relative flex items-center justify-center" id="hero-3d-environment-container">
              <div className="w-full max-w-[380px] aspect-[4/5] relative bg-[#800000] overflow-hidden shadow-2xl p-10 flex flex-col justify-end">
                {/* Cube texture background */}
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#800000] to-[#400000]" />

                {/* Overlapping Floating Stats Card */}
                <div className="absolute -left-10 top-12 w-52 p-6 bg-white shadow-2xl z-20 border border-[#80000010]">
                  <div className="text-[#D4AF37] font-serif text-3xl sm:text-4xl font-bold mb-1">
                    {counts[0] > 0 ? `${counts[0]}+` : '500+'}
                  </div>
                  <div className="text-[9px] uppercase tracking-wider font-extrabold text-[#800000] opacity-80 mb-3">Successful Placements</div>
                  <div className="h-1 w-full bg-[#f5f2ed] rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-[#D4AF37]"></div>
                  </div>
                </div>

                {/* Main Interactive Frame Area */}
                <div className="w-full h-full bg-[#fdfcfb] border-[10px] border-white shadow-2xl flex flex-col justify-end p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[#80000010] mix-blend-multiply"></div>
                  
                  {/* Decorative circular element */}
                  <div className="absolute -right-8 top-16 w-32 h-32 border border-[#D4AF37]/25 rounded-full pointer-events-none"></div>

                  {/* Sourcing card mock representation */}
                  <div className="z-10 bg-white/95 border border-[#80000010] p-3 mb-4 shadow-sm">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse"></span>
                      <span className="text-[8px] font-mono font-bold uppercase text-gray-400">Live Sourcing</span>
                    </div>
                    <div className="text-xs font-bold text-gray-900 leading-none mb-0.5">Sanjana Sen</div>
                    <div className="text-[9px] text-[#800000] font-semibold">VP - Financial Products</div>
                  </div>

                  <div className="z-10">
                    <div className="text-[#800000] font-serif text-xl sm:text-2xl italic mb-1.5">Executive Search</div>
                    <p className="text-[11px] text-[#4a4a4a] leading-relaxed">Specializing in C-Suite leadership and organizational excellence.</p>
                  </div>
                </div>

                {/* Overlapping Circular Experience Badge */}
                <div className="absolute -bottom-6 -right-10 w-40 h-40 bg-[#D4AF37] text-[#800000] rounded-full flex flex-col items-center justify-center p-6 text-center shadow-2xl border-4 border-white z-20">
                   <span className="text-3xl font-serif font-extrabold leading-none">10+</span>
                   <span className="text-[9px] uppercase font-bold leading-tight mt-1 tracking-wider">Years of Industry Excellence</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: TRUSTED COMPANIES - Premium Trust Bar from the Design HTML */}
      <section className="py-12 bg-[#f5f2ed] border-y border-[#80000010]" id="trusted-companies">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex flex-col gap-3">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#800000] opacity-50">Trusted By Global Leaders</span>
            <div className="flex flex-wrap gap-10 items-center grayscale opacity-40">
               <div className="font-serif text-xl font-black">ELARA</div>
               <div className="font-sans text-lg font-bold tracking-tighter">FORBES</div>
               <div className="font-serif italic text-lg">Vanguard</div>
               <div className="font-sans uppercase text-xs font-light tracking-[0.3em]">Mercer</div>
               <div className="font-serif text-xl font-semibold">STRATTON</div>
            </div>
          </div>
          <div className="flex items-center gap-10">
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase font-bold text-[#800000]">Current Vacancies</span>
              <span className="text-xl font-serif text-[#1a1a1a]">1,240+</span>
            </div>
            <div className="w-[1px] h-10 bg-[#80000020]"></div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase font-bold text-[#800000]">Global Reach</span>
              <span className="text-xl font-serif text-[#1a1a1a]">24 Countries</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES OVERVIEW */}
      <section className="py-24 bg-[#fdfcfb] border-b border-[#80000010]" id="services-overview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-2">
            <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#800000] uppercase">
              What We Deliver
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#800000]">
              Elite HR Solutions Tailored For Enterprise Success
            </h2>
            <div className="h-[1px] w-20 bg-[#D4AF37] mt-3" />
            <p className="font-sans text-gray-600 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
              From high-confidential headhunting to robust statutory compliance, our consultants deploy elite personnel frameworks built to grow your business capacity.
            </p>
          </div>

          {/* Premium Cards Grid - Editorial Sharp-Corner Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="home-services-grid">
            {servicesData.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="group bg-[#fdfcfb] rounded-none border border-[#80000015] p-8 hover:border-[#800000] transition-all duration-300 flex flex-col justify-between hover:shadow-xl"
                id={`service-card-${service.id}`}
              >
                <div>
                  {/* Styled Icon Wrapper */}
                  <div className="w-12 h-12 rounded-none bg-[#f5f2ed] text-[#800000] flex items-center justify-center mb-6 group-hover:bg-[#800000] group-hover:text-[#fdfcfb] transition-all duration-300">
                    {getIconComponent(service.iconName)}
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-[#800000] mb-3">
                    {service.title}
                  </h3>
                  
                  {/* Short description */}
                  <p className="font-sans text-sm text-gray-600 leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>

                  {/* Bullet features */}
                  <ul className="flex flex-col gap-2 mb-8">
                    {service.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-gray-500">
                        <div className="w-1 h-1 bg-[#D4AF37] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card footer CTA */}
                <button
                  onClick={() => {
                    setCurrentPage('services');
                    window.scrollTo({ top: 400, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-2 text-xs font-bold text-[#800000] uppercase tracking-widest group-hover:text-[#D4AF37] transition-colors cursor-pointer self-start"
                >
                  <span>Learn Strategy</span>
                  <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            ))}
          </div>

          {/* Bottom redirection */}
          <div className="mt-16 text-center" id="all-services-link">
            <button
              onClick={() => {
                setCurrentPage('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-10 py-4 bg-[#800000] text-white hover:bg-[#600000] rounded-none uppercase tracking-widest text-xs font-bold shadow-md cursor-pointer inline-flex items-center gap-3"
            >
              <span>View All 8 Specialized Frameworks</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE BALAJI HR SOLUTIONS */}
      <section className="py-24 bg-[#fdfcfb] border-b border-[#80000010]" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Visual Column */}
            <div className="relative order-2 lg:order-1" id="why-choose-visual">
              <div className="relative rounded-none overflow-hidden border border-[#80000015] shadow-lg">
                <img
                  className="w-full h-[450px] object-cover"
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Business consultation team"
                  referrerPolicy="no-referrer"
                />
                {/* Gold layer overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#800000]/60 via-transparent to-transparent" />
              </div>

              {/* Overlapping Info Counter Card */}
              <div
                className="absolute bottom-6 right-6 bg-white p-6 rounded-none shadow-2xl border border-[#80000010] max-w-[240px] z-10"
                id="quality-trust-box"
              >
                <div className="flex items-center gap-1.5 text-[#D4AF37] mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <h4 className="text-xs font-mono font-bold text-[#800000] uppercase tracking-widest mb-1">
                  Premium Vetting
                </h4>
                <p className="text-xs text-gray-500 font-sans leading-relaxed">
                  "Only <strong className="text-[#800000]">Top 4% Candidates</strong> pass our dynamic evaluation protocols."
                </p>
              </div>
            </div>

            {/* Content Column */}
            <div className="flex flex-col gap-6 order-1 lg:order-2" id="why-choose-content">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
                  Our Corporate Creed
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#800000] leading-tight">
                  {cmsHome.section1Title}
                </h2>
                <div className="h-[1px] w-16 bg-[#800000] mt-2" />
              </div>

              <p className="font-sans text-gray-600 text-sm leading-relaxed mb-4">
                {cmsHome.section1Desc}
              </p>

              {/* Features list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="why-choose-features-grid">
                {whyChooseUsFeatures.map((feat, index) => (
                  <div key={index} className="flex gap-3 items-start" id={`why-choose-feature-${index}`}>
                    <div className="w-10 h-10 rounded-none bg-[#f5f2ed] text-[#800000] flex items-center justify-center shrink-0">
                      {getIconComponent(feat.iconName)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-serif text-base font-bold text-[#800000] mb-1">
                        {feat.title}
                      </h4>
                      <p className="font-sans text-xs text-gray-500 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Core numbers showcase */}
              <div className="mt-6 pt-6 border-t border-[#80000010] flex items-center gap-8">
                <div className="flex flex-col">
                  <span className="text-2xl font-serif font-bold text-[#800000]">100%</span>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-gray-500 mt-1">Compliance Guarantee</span>
                </div>
                <div className="w-[1px] h-10 bg-[#80000020]" />
                <div className="flex flex-col">
                  <span className="text-2xl font-serif font-bold text-[#800000]">30 Days</span>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-gray-500 mt-1">Shortlist Warranty</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: OUR RECRUITMENT PROCESS (Animated Timeline) */}
      <section className="py-24 bg-[#fdfcfb] border-b border-[#80000010]" id="recruitment-process-timeline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-2">
            <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#800000] uppercase">
              How We Execute
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#800000]">
              Our Professional Sourcing Pipeline
            </h2>
            <div className="h-[1px] w-20 bg-[#D4AF37] mt-3" />
            <p className="font-sans text-gray-600 text-sm mt-4 leading-relaxed max-w-xl mx-auto">
              Transparency at every checkpoint. We deploy a systematic 4-phase sourcing mechanism to align expectations and guarantee results.
            </p>
          </div>

          {/* Interactive Timeline */}
          <div className="relative max-w-4xl mx-auto pt-6" id="timeline-container">
            {/* Center Line for desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#80000020]" />

            <div className="flex flex-col gap-12" id="timeline-steps-list">
              {processSteps.map((step, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={step.step}
                    className={`flex flex-col md:flex-row items-center gap-8 ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                    id={`timeline-step-${step.step}`}
                  >
                    {/* Empty block to balance grid on desktop */}
                    <div className="hidden md:block w-1/2" />

                    {/* Step Emblem Marker */}
                    <div className="relative z-10 w-12 h-12 rounded-none bg-[#800000] border border-[#D4AF37] text-[#fdfcfb] flex items-center justify-center font-serif font-bold text-lg shadow-md shrink-0">
                      {step.step}
                    </div>

                    {/* Step Card Content */}
                    <div className="w-full md:w-1/2 bg-[#fdfcfb] rounded-none border border-[#80000015] p-6 hover:border-[#800000] transition-colors">
                      <span className="text-[10px] font-mono font-bold text-[#D4AF37] uppercase tracking-widest">
                        PHASE 0{step.step}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#800000] mt-1 mb-2">
                        {step.title}
                      </h3>
                      <p className="font-sans text-xs text-gray-600 leading-relaxed mb-4">
                        {step.description}
                      </p>
                      
                      <div className="flex flex-col gap-1.5 border-t border-[#80000010] pt-4">
                        {step.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-2 text-[11px] text-[#4a4a4a]">
                            <div className="w-1 h-1 bg-[#800000]" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 6: STATISTICS SECTION */}
      <section className="py-20 bg-[#800000] text-white relative overflow-hidden" id="counters-section">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8" id="counters-grid">
            {statItems.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-4" id={`stat-counter-box-${idx}`}>
                <div className="text-4xl sm:text-5xl font-serif font-bold text-[#D4AF37] tracking-tight flex items-baseline justify-center">
                  <span>{counts[idx]}</span>
                  <span>{item.suffix}</span>
                </div>
                <h4 className="font-serif text-sm sm:text-base font-bold text-[#fdfcfb] mt-3 mb-1">
                  {item.label}
                </h4>
                <p className="font-sans text-[11px] text-[#f5f2ed]/80 max-w-[180px] leading-relaxed">
                  {item.sublabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: TESTIMONIALS SLIDER */}
      <section className="py-24 bg-[#fdfcfb] border-b border-[#80000010]" id="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-2">
            <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
              Endorsements & Reviews
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#800000]">
              Retained Partner Endorsements
            </h2>
            <div className="h-[1px] w-16 bg-[#800000] mt-3" />
          </div>

          {/* Testimonial Active Slider Box */}
          <div className="max-w-4xl mx-auto relative bg-[#fdfcfb] border border-[#80000015] rounded-none p-8 sm:p-12 shadow-sm" id="testimonial-slider-card">
            
            {/* Quote design background accent */}
            <span className="absolute top-4 left-6 text-7xl font-serif text-[#D4AF37]/20 pointer-events-none select-none">“</span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center text-center"
                id={`active-testimonial-${activeTestimonial}`}
              >
                {/* User avatar */}
                <img
                  className="w-16 h-16 rounded-none object-cover border border-[#D4AF37] p-0.5 mb-4"
                  src={(liveTestimonials[activeTestimonial] || liveTestimonials[0] || testimonials[0]).imageUrl}
                  alt={(liveTestimonials[activeTestimonial] || liveTestimonials[0] || testimonials[0]).name}
                  referrerPolicy="no-referrer"
                />

                {/* Rating stars */}
                <div className="flex items-center gap-1 text-[#D4AF37] mb-4">
                  {[...Array((liveTestimonials[activeTestimonial] || liveTestimonials[0] || testimonials[0]).rating || 5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                {/* Feedback quote */}
                <blockquote className="font-sans italic text-[#4a4a4a] text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
                  "{(liveTestimonials[activeTestimonial] || liveTestimonials[0] || testimonials[0]).feedback}"
                </blockquote>

                {/* Profile credentials */}
                <cite className="not-italic">
                  <h4 className="text-sm font-serif font-bold text-[#800000]">
                    {(liveTestimonials[activeTestimonial] || liveTestimonials[0] || testimonials[0]).name}
                  </h4>
                  <p className="text-xs font-mono font-bold text-[#D4AF37] uppercase mt-1 tracking-widest">
                    {(liveTestimonials[activeTestimonial] || liveTestimonials[0] || testimonials[0]).role} &bull; {(liveTestimonials[activeTestimonial] || liveTestimonials[0] || testimonials[0]).company}
                  </p>
                </cite>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls */}
            <div className="flex items-center justify-center gap-4 mt-8" id="testimonial-slider-controls">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-none border border-[#80000015] flex items-center justify-center text-[#800000] bg-white hover:bg-[#f5f2ed] hover:text-[#800000] transition-colors cursor-pointer"
                aria-label="Previous Testimonial"
                id="btn-prev-testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              {/* Slide indicators - Square indicators for editorial style */}
              <div className="flex items-center gap-2">
                {liveTestimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`w-2 h-2 transition-all duration-300 ${
                      activeTestimonial === idx ? 'w-6 bg-[#800000]' : 'bg-[#80000020]'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-none border border-[#80000015] flex items-center justify-center text-[#800000] bg-white hover:bg-[#f5f2ed] hover:text-[#800000] transition-colors cursor-pointer"
                aria-label="Next Testimonial"
                id="btn-next-testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section className="py-24 bg-[#800000] text-white relative overflow-hidden" id="final-cta-section">
        {/* Subtle decorative Gold/Maroon gradients */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#D4AF37]/15 to-transparent filter blur-3xl pointer-events-none" />
        <div className="absolute left-[-100px] top-[-100px] w-80 h-80 bg-red-900/10 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center gap-6">
          <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
            Let's Collaborate
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-white tracking-tight leading-tight">
            Let’s Build Your Dream Team Together
          </h2>
          <div className="h-[1px] w-16 bg-[#D4AF37]" />
          <p className="font-sans text-sm sm:text-base text-[#f5f2ed]/80 leading-relaxed max-w-2xl">
            Partner with Balaji HR Solutions to optimize your acquisition funnel, minimize resource constraints, and secure the visionaries required to take your enterprise forward.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-6" id="final-cta-buttons">
            <button
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-[#D4AF37] text-[#800000] text-xs uppercase tracking-widest font-bold hover:bg-[#b59124] transition-colors rounded-none shadow-md cursor-pointer"
              id="btn-cta-contact"
            >
              Contact Our Consultants
            </button>

            <a
              href={`tel:${settings.primaryMobile}`}
              className="px-8 py-4 bg-transparent text-white text-xs uppercase tracking-widest font-bold hover:bg-white/10 transition-colors border border-white/20 rounded-none inline-flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
              <span>Call {settings.primaryMobile}</span>
            </a>
          </div>

          <p className="text-[10px] text-white/50 mt-4 font-mono tracking-wider">
            RETAINED SEARCHES &bull; CONTRACT CONFIGURATIONS &bull; STATUTORY ADVISORY AUDITS
          </p>
        </div>
      </section>
    </div>
  );
}
