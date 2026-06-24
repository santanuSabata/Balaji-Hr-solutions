import { ServiceItem, TeamMember, Testimonial, GalleryItem, ProcessStep, StatItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'permanent-hiring',
    title: 'Permanent Hiring & Placement',
    shortDescription: 'Securing top-tier long-term talent to lead and grow your core business divisions.',
    longDescription: 'Our permanent placement service is designed to find individuals who not only possess the exact technical skillset required but also fit seamlessly into your organizational culture for long-term growth and stability.',
    category: 'recruitment',
    iconName: 'UserCheck',
    features: [
      'Comprehensive candidate profiling',
      'Rigorous background & credential checks',
      'Cultural alignment assessments',
      'Full guarantee period on selections'
    ]
  },
  {
    id: 'executive-search',
    title: 'Executive Search & Leadership',
    shortDescription: 'C-suite and senior leadership headhunting for visionary organizational impact.',
    longDescription: 'We connect elite global businesses with industry-defining leaders. Our search methodology is discrete, highly targeted, and built on extensive networks of active and passive executives.',
    category: 'recruitment',
    iconName: 'Crown',
    features: [
      'Direct confidential headhunting',
      'Market mapping & competitive intelligence',
      'Deep leadership competency evaluation',
      'Negotiation & onboarding transition support'
    ]
  },
  {
    id: 'contract-staffing',
    title: 'Contract & Temporary Staffing',
    shortDescription: 'Agile workforce scaling to meet project deadlines and seasonal business demands.',
    longDescription: 'When business demands fluctuate or specific project expertise is required, our flexible contract staffing solutions ensure your operations continue smoothly without headcount constraints.',
    category: 'recruitment',
    iconName: 'Users',
    features: [
      'Pre-vetted expert contract pool',
      'Rapid deployment under tight schedules',
      'Full compliance & payroll administration',
      'Contract-to-hire transition pathways'
    ]
  },
  {
    id: 'hr-strategy',
    title: 'HR Strategy & Policy Consulting',
    shortDescription: 'Aligning HR frameworks with overall business objectives for sustainable scaling.',
    longDescription: 'We help businesses architect high-performance cultures. From designing comprehensive employee handbooks to restructuring departments, we ensure your people strategy drives your business strategy.',
    category: 'consulting',
    iconName: 'TrendingUp',
    features: [
      'Regulatory compliance audits',
      'Performance management design',
      'Compensation & benefits benchmarking',
      'Employee engagement roadmaps'
    ]
  },
  {
    id: 'workforce-planning',
    title: 'Workforce Planning & Analytics',
    shortDescription: 'Data-driven insights to optimize team structures, budgets, and future skill gaps.',
    longDescription: 'Analyze your organizational footprint to make smarter decisions. We identify resource bottlenecks, prepare succession plans, and budget for talent acquisition aligned with your 3-5 year roadmap.',
    category: 'consulting',
    iconName: 'PieChart',
    features: [
      'Current capacity bottleneck audits',
      'Predictive talent gap mapping',
      'Resource cost optimization models',
      'Succession planning matrices'
    ]
  },
  {
    id: 'talent-solutions',
    title: 'Talent Acquisition & Management',
    shortDescription: 'Full-cycle recruitment outsourcing to optimize speed, quality, and onboarding.',
    longDescription: 'Let us handle the entire talent lifecycle. We optimize your employer brand, build active talent pipelines, and streamline candidate communications to elevate the overall onboarding experience.',
    category: 'management',
    iconName: 'Award',
    features: [
      'Employer branding strategy',
      'Optimized applicant funnel tracking',
      'Structured interview panel coaching',
      'Automated pre-onboarding workflows'
    ]
  },
  {
    id: 'candidate-screening',
    title: 'Advanced Candidate Screening',
    shortDescription: 'Multidimensional vetting of technical skills, emotional intelligence, and cognitive fit.',
    longDescription: 'Go beyond the resume. Our customized vetting frameworks include professional case-study reviews, skill drills, and cognitive tests that filter out noise to deliver only top-tier performers.',
    category: 'management',
    iconName: 'ShieldCheck',
    features: [
      'Behavioral-event interviewing',
      'Standardized skill verification tests',
      'Reference verification reports',
      'Pre-hire psychometric insights'
    ]
  },
  {
    id: 'career-consulting',
    title: 'Career & Outplacement Consulting',
    shortDescription: 'Empowering senior candidates with expert resume, resume branding, and mock interviews.',
    longDescription: 'We support transitioning employees and help prospective executives build magnetic professional identities. Our career coaches map out strategic action plans for career shifts.',
    category: 'consulting',
    iconName: 'Compass',
    features: [
      'Resume branding & optimization',
      'Executive career transition mapping',
      'Mock interview simulations & coaching',
      'Market compensation advice'
    ]
  }
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Understand Business Needs',
    description: 'We conduct a thorough consultation to analyze your exact technical requirements, team culture, budget, and long-term business goals.',
    details: [
      'Stakeholder discovery workshops',
      'Defining technical & cultural success criteria',
      'Market compensation advisory'
    ]
  },
  {
    step: 2,
    title: 'Candidate Search & Sourcing',
    description: 'We leverage our extensive private executive network, referral hubs, and proactive headhunting strategies to find candidate fits.',
    details: [
      'Targeted passive candidate headhunting',
      'Mining proprietary talent database',
      'Discreet industry network referrals'
    ]
  },
  {
    step: 3,
    title: 'Interview & Selection',
    description: 'Candidates undergo rigorous preliminary screening, professional vetting, and cultural evaluation before presenting the elite shortlist.',
    details: [
      'Structured competency assessments',
      'Comprehensive profile presentation dossier',
      'Managing client-candidate interview scheduling'
    ]
  },
  {
    step: 4,
    title: 'Successful Placement',
    description: 'We facilitate offer negotiations, contract finalization, and manage transition activities to ensure a seamless first-day onboarding.',
    details: [
      'Offer structure and negotiation strategy',
      'Resignation advisory & counter-offer guidance',
      '30-60-90 day post-onboarding follow-ups'
    ]
  }
];

export const statItems: StatItem[] = [
  { value: 500, suffix: '+', label: 'Successful Placements', sublabel: 'Placing elite talent in top roles' },
  { value: 200, suffix: '+', label: 'Happy Clients', sublabel: 'Durable enterprise partnerships built' },
  { value: 10, suffix: '+', label: 'Years Experience', sublabel: 'Pioneering human capital excellence' },
  { value: 1000, suffix: '+', label: 'Candidates Connected', sublabel: 'Empowering career path advancements' }
];

export const whyChooseUsFeatures = [
  {
    title: 'Experienced HR Professionals',
    description: 'Our consultants have over a decade of deep sector knowledge, spanning IT, Finance, Healthcare, and Executive Leadership.',
    iconName: 'Briefcase'
  },
  {
    title: 'Precision Talent Matching',
    description: 'We do not just match keywords; we match organizational culture, work philosophy, and future ambitions using custom-vetted profiles.',
    iconName: 'Target'
  },
  {
    title: 'Accelerated Recruitment Speed',
    description: 'Our active pre-vetted talent pipelines allow us to cut average time-to-fill by up to 40% compared to traditional HR strategies.',
    iconName: 'Zap'
  },
  {
    title: 'Sustainable Growth Support',
    description: 'We provide post-placement support and ongoing workforce planning advisory to guarantee your new hires deliver true business value.',
    iconName: 'Sparkles'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Subramanian',
    role: 'Chief Technology Officer',
    company: 'Vanguard FinTech Solutions',
    feedback: 'Balaji HR Solutions revolutionized our engineering team setup. They filled three highly specialized lead architect positions within 15 days. The candidates fit our core culture perfectly and have already driven major engineering wins.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5
  },
  {
    id: 't2',
    name: 'Priya Deshmukh',
    role: 'Director of Human Resources',
    company: 'Apex Global Healthcare Group',
    feedback: 'We have partnered with Balaji HR Solutions for over 4 years. Their commitment to understanding our exact staffing criteria is exceptional. They are highly responsive, discrete, and consistently deliver professional executives.',
    imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5
  },
  {
    id: 't3',
    name: 'Vikram Mehta',
    role: 'Managing Director',
    company: 'Elegance Retail Enterprises',
    feedback: 'Our temporary staffing scale-up during peak seasons was always a logistical nightmare until Balaji HR Solutions stepped in. They deployed over 120 verified associates smoothly, handling compliance, payroll, and logistics seamlessly.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: 'm1',
    name: 'Suresh Balaji',
    position: 'Founder & Principal Consultant',
    bio: 'With over 18 years of executive recruitment and HR consulting experience, Suresh guides the strategic direction of Balaji HR Solutions, bridging major corporate gaps with world-class leaders.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80',
    linkedin: '#',
    email: 'suresh@balajihr.com'
  },
  {
    id: 'm2',
    name: 'Anjali Sharma',
    position: 'VP, Talent Acquisition (Executive Search)',
    bio: 'Anjali leads our senior headhunting practices. She has an elite background in mapping global C-suite talent across Manufacturing, Telecom, and Tech corporations.',
    imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&h=400&q=80',
    linkedin: '#',
    email: 'anjali@balajihr.com'
  },
  {
    id: 'm3',
    name: 'Rohan Joshi',
    position: 'Head of Staffing & Compliance Operations',
    bio: 'Rohan manages temporary staffing operations, statutory compliance audits, and client contract services. He ensures seamless payroll transitions for over 500+ deployed associates.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80',
    linkedin: '#',
    email: 'rohan@balajihr.com'
  },
  {
    id: 'm4',
    name: 'Dr. Meera Iyer',
    position: 'Chief HR Strategy Consultant',
    bio: 'Meera holds a PhD in Organizational Psychology and helps corporations redesign corporate policies, perform competency mapping, and execute strategic workforce transitions.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80',
    linkedin: '#',
    email: 'meera@balajihr.com'
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Elite Executive Briefing Room',
    category: 'office',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    description: 'Where our team holds key corporate screening reviews and handles client onboarding sessions.'
  },
  {
    id: 'g2',
    title: 'Creative Collaboration Session',
    category: 'team',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    description: 'Our talent acquisition experts collaborating to map active recruitment pipelines.'
  },
  {
    id: 'g3',
    title: 'National HR Leadership Panel',
    category: 'events',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    description: 'Balaji HR hosting our annual corporate human capital panel, discussing future talent paradigms.'
  },
  {
    id: 'g4',
    title: 'Client Business Consulting',
    category: 'consulting',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    description: 'Strategic workforce layout briefing with one of our core pharmaceutical partners.'
  },
  {
    id: 'g5',
    title: 'Interactive Candidate Evaluation',
    category: 'consulting',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    description: 'A deep competency assessment being conducted by our executive talent panel.'
  },
  {
    id: 'g6',
    title: 'Vibrant Corporate Workspace',
    category: 'office',
    imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
    description: 'The energetic engine room where our sourcing specialists match candidates daily.'
  },
  {
    id: 'g7',
    title: 'Annual Team Milestone Dinner',
    category: 'team',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
    description: 'Celebrating 500+ successful career milestones and placed executives.'
  },
  {
    id: 'g8',
    title: 'Recruitment Career Drive',
    category: 'events',
    imageUrl: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80',
    description: 'Connecting top-tier engineering students with innovative industrial leaders.'
  },
  {
    id: 'g9',
    title: 'Executive Boardroom Briefing',
    category: 'office',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    description: 'A critical presentation outlining nationwide sourcing pathways for a manufacturing partner.'
  },
  {
    id: 'g10',
    title: 'Precision Technical Vetting',
    category: 'consulting',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    description: 'Direct skill verification and on-site assessments for high-precision engineering positions.'
  }
];
