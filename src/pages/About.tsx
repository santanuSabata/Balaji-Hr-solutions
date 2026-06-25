import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Eye, Shield, Target, Award, Sparkles, CheckCircle2, Mail, Linkedin, ArrowRight } from 'lucide-react';
import { teamMembers } from '../data/hrData';
import { Page } from '../types';
import Helmet from '../components/Helmet';
import { apiService } from '../services/api';

interface AboutProps {
  setCurrentPage: (page: Page) => void;
}

export default function About({ setCurrentPage }: AboutProps) {
  const [cmsAbout, setCmsAbout] = useState({
    companyDescription: "Balaji HR Solutions was founded with a singular, high-integrity purpose: to replace the chaotic keyword-matching of traditional recruitment with a precise, culture-focused, and relationship-driven headhunting strategy.\n\nWhat began as a localized staffing division in Odisha has expanded into a premier national HR solutions group. Today, we partner with industry-disrupting technology groups, high-security financial entities, heavy industrial plants, and advanced healthcare providers across India. Our growth is anchored in a persistent commitment to human connection.",
    mission: "To empower premium businesses with elite human capital that accelerates operational capability, while sculpting rewarding, high-trajectory careers for ambitious candidates.",
    vision: "To be India’s most trusted premium human resource consulting firm, redefining professional recruitment with ethical transparency, modern technology, and sustainable connections."
  });
  const [liveTeam, setLiveTeam] = useState<any[]>(teamMembers);

  useEffect(() => {
    // Fetch CMS
    apiService.cms.fetchCmsData().then(data => {
      if (data && data.about) {
        setCmsAbout({
          companyDescription: data.about.companyDescription || cmsAbout.companyDescription,
          mission: data.about.mission || cmsAbout.mission,
          vision: data.about.vision || cmsAbout.vision
        });
      }
    }).catch(() => {});

    // Fetch live team members roster
    apiService.team.fetchAll().then(data => {
      if (data && data.length > 0) {
        const activeOnly = data.filter((m: any) => m.status === 'active' || m.status === undefined);
        if (activeOnly.length > 0) {
          setLiveTeam(activeOnly);
        }
      }
    }).catch(() => {});
  }, []);

  // Stats auto-fill effect
  const [successRate, setSuccessRate] = useState(0);
  const [experienceYrs, setExperienceYrs] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSuccessRate(98);
      setExperienceYrs(10);
      setSatisfaction(99);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="pt-20 overflow-x-hidden bg-[#fdfcfb]" id="about-page-container">
      <Helmet 
        title="Our Heritage & Executive Sourcing Team" 
        description="Learn about Balaji HR Solutions' corporate journey, our core consulting principles, and our team of senior headhunters bridging professional talent with industrial leaders."
        keywords="About Balaji HR, HR Sourcing Team, Executive Recruitment Heritage, Professional Recruitment, Headhunting Team Odisha, HR Leaders"
      />
      {/* PAGE HEADER HERO */}
      <section className="relative bg-[#fdfcfb] py-24 px-4 sm:px-6 lg:px-8 text-center border-b border-[#80000010]" id="about-hero">
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center gap-2">
          <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#800000] uppercase">
            Learn Our Heritage
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#800000] tracking-tight mt-2">
            About Balaji HR Solutions
          </h1>
          <div className="h-[1px] w-20 bg-[#D4AF37] mt-4" />
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed mt-4">
            A decade of bridging talent capability with enterprise vision, built upon the bedrock of unyielding traditional trust and cutting-edge market analytics.
          </p>
        </div>
      </section>

      {/* COMPANY STORY */}
      <section className="py-24 bg-[#fdfcfb] border-b border-[#80000010]" id="company-story">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Story text */}
            <div className="flex flex-col gap-6" id="story-content">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
                  Pioneering Trust since 2016
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#800000] leading-tight">
                  The Journey of Human Capital Excellence
                </h2>
                <div className="h-[1px] w-12 bg-[#800000] mt-2" />
              </div>

              {cmsAbout.companyDescription.split('\n\n').map((para, pIdx) => (
                <p key={pIdx} className="text-gray-600 text-sm leading-relaxed">
                  {para}
                </p>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4" id="story-highlights">
                <div className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-[#800000] shrink-0 mt-1" />
                  <span>Licensed statutory compliance operators</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-[#800000] shrink-0 mt-1" />
                  <span>Confidential executive retained search</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-[#800000] shrink-0 mt-1" />
                  <span>Guaranteed 30-day candidate replacements</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-[#800000] shrink-0 mt-1" />
                  <span>Structured psychological onboarding</span>
                </div>
              </div>
            </div>

            {/* Story Visual Frame */}
            <div className="relative" id="story-visual-container">
              <div className="relative rounded-none overflow-hidden border border-[#80000015] shadow-lg">
                <img
                  className="w-full h-[400px] object-cover"
                  src="https://images.unsplash.com/photo-1513829096900-ee038e7111f4?auto=format&fit=crop&w=800&q=80"
                  alt="Traditional hand shake representing corporate trust"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#800000]/40 via-transparent to-transparent" />
              </div>

              {/* Decorative Floating seal */}
              <div className="absolute top-[-20px] left-[-20px] w-24 h-24 rounded-none bg-[#D4AF37] text-[#800000] flex flex-col items-center justify-center text-center shadow-2xl border border-white p-2">
                <Award className="w-5 h-5 mb-1 text-[#800000]" />
                <span className="text-[8px] font-bold font-mono tracking-widest leading-tight uppercase">ISO 9001<br />Certified</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MISSION, VISION, VALUES */}
      <section className="py-24 bg-[#fdfcfb] border-b border-[#80000010]" id="mission-vision-values">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="m-v-v-grid">
            {/* Mission Card */}
            <div className="bg-[#fdfcfb] rounded-none p-8 border border-[#80000015] hover:border-[#800000] transition-colors" id="card-mission">
              <div className="w-12 h-12 rounded-none bg-[#f5f2ed] text-[#800000] flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#800000] mb-3">Our Mission</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {cmsAbout.mission}
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-[#fdfcfb] rounded-none p-8 border border-[#80000015] hover:border-[#800000] transition-colors" id="card-vision">
              <div className="w-12 h-12 rounded-none bg-[#f5f2ed] text-[#800000] flex items-center justify-center mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#800000] mb-3">Our Vision</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {cmsAbout.vision}
              </p>
            </div>

            {/* Core Values Card */}
            <div className="bg-[#fdfcfb] rounded-none p-8 border border-[#80000015] hover:border-[#800000] transition-colors" id="card-values">
              <div className="w-12 h-12 rounded-none bg-[#f5f2ed] text-[#800000] flex items-center justify-center mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#800000] mb-3">Core Values</h3>
              <ul className="flex flex-col gap-3 text-gray-600 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#800000] shrink-0" />
                  <span><strong className="text-[#800000]">Unyielding Integrity:</strong> Strict confidentiality</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#800000] shrink-0" />
                  <span><strong className="text-[#800000]">Quality over Volume:</strong> Rigorous pre-screening</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#800000] shrink-0" />
                  <span><strong className="text-[#800000]">Human Centered:</strong> Empathy in every placement</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* LEADERSHIP SECTION */}
      <section className="py-24 bg-[#fdfcfb] border-b border-[#80000010]" id="leadership-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-2">
            <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
              Our Visionary Leadership
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#800000]">
              The Minds Behind Our Excellence
            </h2>
            <div className="h-[1px] w-12 bg-[#800000] mt-3" />
            <p className="text-gray-600 text-sm mt-4 max-w-lg mx-auto leading-relaxed">
              Our executive consultants combine decades of cross-disciplinary industrial experience to guide complex personnel assignments smoothly.
            </p>
          </div>

          {/* Leaders Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" id="leaders-grid">
            {liveTeam.map((member) => (
              <div
                key={member.id}
                className="group bg-[#fdfcfb] rounded-none border border-[#80000015] overflow-hidden hover:border-[#800000] transition-colors flex flex-col"
                id={`team-card-${member.id}`}
              >
                {/* Member portrait */}
                <div className="relative overflow-hidden aspect-[4/5] bg-gray-100">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={member.imageUrl}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Maroon hover overlay */}
                  <div className="absolute inset-0 bg-[#800000]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Member Meta */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-mono font-bold text-[#D4AF37] uppercase tracking-widest leading-none">
                      {member.position}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-[#800000] mt-2 mb-2">
                      {member.name}
                    </h4>
                    <p className="text-gray-600 text-xs leading-relaxed mb-6">
                      {member.bio}
                    </p>
                  </div>

                  {/* Connect channels */}
                  <div className="flex items-center gap-3 pt-3 border-t border-[#80000010]">
                    <a
                      href={`mailto:${member.email}`}
                      className="text-[#800000]/60 hover:text-[#800000] transition-colors flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email</span>
                    </a>
                    <div className="w-[1px] h-3 bg-[#80000010]" />
                    <a
                      href={member.linkedin}
                      className="text-[#D4AF37] hover:text-[#800000] transition-colors flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider"
                      aria-label={`LinkedIn of ${member.name}`}
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* COMPANY ACHIEVEMENTS SECTION (Animated stats) */}
      <section className="py-24 bg-[#800000] text-[#fdfcfb] relative overflow-hidden" id="about-achievements">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#600000] to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column: Achievements Info */}
            <div className="flex flex-col gap-6" id="achievements-copy">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
                  Verified Benchmarks
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-white">
                  Guaranteeing Success in Every Assignment
                </h2>
                <div className="h-[1px] w-12 bg-[#D4AF37] mt-3" />
              </div>

              <p className="text-[#f5f2ed]/85 text-sm leading-relaxed">
                Our operations are governed by rigid performance key metrics. We believe client satisfaction and placements success must be fully transparent, audited, and continuous.
              </p>

              <div className="flex flex-col gap-6 mt-4" id="achievements-bullets">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-none bg-[#D4AF37] text-[#800000] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-white">Direct Sourcing Superiority</h4>
                    <p className="text-[#f5f2ed]/70 text-xs mt-1">Over 84% of placements are sourced directly from passive channels, avoiding general job portal clutter.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-none bg-[#D4AF37] text-[#800000] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-white">Unbeaten Shortlist-to-Hire Ratio</h4>
                    <p className="text-[#f5f2ed]/70 text-xs mt-1">We maintain a 3:1 shortlist-to-hire ratio, saving corporate stakeholders hours of interview burnout.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Key Progress Indicators */}
            <div className="bg-[#fdfcfb] text-[#1a1a1a] p-8 rounded-none border border-[#D4AF37]/30 flex flex-col gap-8 shadow-2xl" id="achievements-indicators">
              
              {/* Placement Success Rate */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-end text-sm">
                  <span className="font-serif font-bold text-[#800000]">Recruitment Placement Success Rate</span>
                  <span className="font-mono font-bold text-[#D4AF37]">{successRate}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#80000010] rounded-none overflow-hidden">
                  <div
                    className="h-full bg-[#800000] rounded-none transition-all duration-1000"
                    style={{ width: `${successRate}%` }}
                  />
                </div>
                <p className="text-[10px] text-gray-500">Placements successfully completing probationary parameters.</p>
              </div>

              {/* Client Satisfaction Index */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-end text-sm">
                  <span className="font-serif font-bold text-[#800000]">Client Partnership Satisfaction Index</span>
                  <span className="font-mono font-bold text-[#D4AF37]">{satisfaction}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#80000010] rounded-none overflow-hidden">
                  <div
                    className="h-full bg-[#800000] rounded-none transition-all duration-1000"
                    style={{ width: `${satisfaction}%` }}
                  />
                </div>
                <p className="text-[10px] text-gray-500">Evaluated on responsive speed, vetting quality, and operational compliance.</p>
              </div>

              {/* Years of Service milestone */}
              <div className="flex items-center gap-4 bg-[#f5f2ed] p-5 rounded-none border border-[#80000015]">
                <div className="text-4xl font-serif font-bold text-[#800000]">{experienceYrs}+</div>
                <div className="text-xs text-gray-700 leading-relaxed">
                  <strong>Years of Industry Experience</strong> as Odisha's premier luxury HR solutions framework.
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-24 bg-[#fdfcfb] border-b border-[#80000010] text-center" id="about-cta">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6">
          <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#800000] uppercase">
            Work With Our Specialists
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#800000] leading-tight mt-2">
            Ready to Build a Resilient, High-Performing Workforce?
          </h2>
          <div className="h-[1px] w-12 bg-[#800000] mt-2" />
          <p className="text-gray-600 text-sm leading-relaxed max-w-xl">
            Our principal consultant Suresh Balaji is available for deep corporate workforce consultations and structural policy audits.
          </p>
          <button
            onClick={() => {
              setCurrentPage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-10 py-4 bg-[#800000] text-white hover:bg-[#600000] rounded-none uppercase tracking-widest text-xs font-bold shadow-md cursor-pointer inline-flex items-center gap-3 mt-4"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
