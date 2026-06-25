import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { servicesData, teamMembers, testimonials, galleryItems } from '../../src/data/hrData';

const DB_DIR = path.join(process.cwd(), 'backend', 'data');
const DB_FILE = path.join(DB_DIR, 'db.json');

export interface GeneralSettings {
  websiteName: string;
  websiteLogo: string;
  websiteFavicon: string;
  websiteTagline: string;
  primaryMobile: string;
  secondaryMobile: string;
  contactEmail: string;
  alternateEmail: string;
  whatsAppNumber: string;
  officeAddress: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
  footerDesc: string;
  copyrightText: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export const defaultSettings: GeneralSettings = {
  websiteName: "Balaji HR Solutions",
  websiteLogo: "",
  websiteFavicon: "",
  websiteTagline: "Building Successful Careers & Stronger Businesses.",
  primaryMobile: "+91 94391 58281",
  secondaryMobile: "+91 90887 12345",
  contactEmail: "sabatasantanu@gmail.com",
  alternateEmail: "info@balajihr.com",
  whatsAppNumber: "+91 94391 58281",
  officeAddress: "M/S Balaji Solutions, Near IDBI Bank, Bhubaneswar, Odisha, 751001",
  facebookUrl: "https://facebook.com/balajihrsolutions",
  instagramUrl: "https://instagram.com/balajihrsolutions",
  linkedinUrl: "https://linkedin.com/company/balajihrsolutions",
  twitterUrl: "https://twitter.com/balajihr",
  youtubeUrl: "https://youtube.com/balajihrsolutions",
  footerDesc: "Balaji HR Solutions is Odisha's leading executive search, workforce recruitment, and premium HR advisory consultant partner.",
  copyrightText: "© 2026 Balaji HR Solutions. All Rights Reserved.",
  metaTitle: "Balaji HR Solutions - Premium HR Sourcing & Recruiting Services",
  metaDescription: "Partner with Odisha's most trusted executive recruitment, payroll auditing, and compliance advisory consulting group.",
  metaKeywords: "HR Solutions, Recruitment, Executive Search, Odisha, Bhubaneswar, Staffing, Payroll, Compliance"
};

export interface DatabaseSchema {
  users: any[];
  cms: {
    home: {
      heroTitle: string;
      heroSubtitle: string;
      heroCtaText: string;
      section1Title: string;
      section1Desc: string;
    };
    about: {
      companyDescription: string;
      mission: string;
      vision: string;
      values: string[];
    };
    contact: {
      phone: string;
      email: string;
      address: string;
      socialLinks: {
        linkedin: string;
        twitter: string;
        facebook: string;
      };
    };
  };
  gallery: any[];
  services: any[];
  teamMembers: any[];
  testimonials: any[];
  enquiries: any[];
  settings?: GeneralSettings;
}

let dbInMemory: DatabaseSchema = {
  users: [],
  cms: {
    home: {
      heroTitle: "Elite Talent For Global Industrial Leaders",
      heroSubtitle: "Odisha's premier executive recruitment and human capital consulting firm, matching industry-defining leaders with forward-thinking enterprises.",
      heroCtaText: "Partner With Us",
      section1Title: "Who We Are",
      section1Desc: "With over 10 years of human resource matching, we handle end-to-end personnel, statutory audits, and payroll systems."
    },
    about: {
      companyDescription: "Balaji HR Solutions was founded with a single-minded purpose: to bridge professional talent with forward-thinking industrial giants. We guide executive recruitment with discrete, precision headhunting.",
      mission: "To fuel enterprise growth by identifying and securing elite talent, while maintaining the highest standard of statutory transparency and client success.",
      vision: "To be India's most trusted executive consulting partner, setting the benchmark for recruitment accuracy, employee care, and payroll compliance.",
      values: [
        "Uncompromising Integrity & Transparency",
        "Deep Sector Competency & Sourcing Expertise",
        "Discretion & Confidentiality in Executive Headhunting",
        "Continuous Support & Onboarding Care"
      ]
    },
    contact: {
      phone: "+91 94391 58281",
      email: "sabatasantanu@gmail.com",
      address: "M/S Balaji Solutions, Near IDBI Bank, Bhubaneswar, Odisha, 751001",
      socialLinks: {
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        facebook: "https://facebook.com"
      }
    }
  },
  gallery: [],
  services: [],
  teamMembers: [],
  testimonials: [],
  enquiries: [],
  settings: defaultSettings
};

// Load database from disk
export function loadDatabase(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }

    if (fs.existsSync(DB_FILE)) {
      const dataStr = fs.readFileSync(DB_FILE, 'utf8');
      dbInMemory = JSON.parse(dataStr);
      if (!dbInMemory.settings) {
        dbInMemory.settings = { ...defaultSettings };
        saveDatabase();
      }
      return dbInMemory;
    } else {
      // Seed Database
      seedDatabase();
      saveDatabase();
      return dbInMemory;
    }
  } catch (err) {
    console.error("Failed to load local JSON database:", err);
    return dbInMemory;
  }
}

// Save database to disk
export function saveDatabase(): void {
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(dbInMemory, null, 2), 'utf8');
  } catch (err) {
    console.error("Failed to save local JSON database:", err);
  }
}

// Get the current database reference
export function getDb(): DatabaseSchema {
  return dbInMemory;
}

// Seed helper
function seedDatabase() {
  console.log("Seeding local database with default HR data...");
  
  // 1. Seed default Admin User
  const salt = bcrypt.genSaltSync(10);
  const hashedPassword = bcrypt.hashSync("adminpassword", salt);
  dbInMemory.users = [
    {
      id: "u1",
      username: "BalajiAdmin",
      email: "admin@balajihr.com",
      password: hashedPassword,
      role: "super_admin",
      name: "Suresh Balaji",
      status: "active",
      createdAt: new Date().toISOString()
    },
    {
      id: "u2",
      username: "StaffEditor",
      email: "editor@balajihr.com",
      password: bcrypt.hashSync("editorpassword", salt),
      role: "editor",
      name: "Anjali Sharma",
      status: "active",
      createdAt: new Date().toISOString()
    }
  ];

  // 2. Seed services from static hrData
  dbInMemory.services = servicesData.map(item => ({
    ...item,
    status: 'active'
  }));

  // 3. Seed team members
  dbInMemory.teamMembers = teamMembers.map(item => ({
    ...item,
    status: 'active'
  }));

  // 4. Seed testimonials
  dbInMemory.testimonials = testimonials.map(item => ({
    ...item,
    status: 'active'
  }));

  // 5. Seed gallery
  dbInMemory.gallery = galleryItems.map(item => ({
    ...item,
    status: 'active'
  }));

  // 6. Enquiries
  dbInMemory.enquiries = [
    {
      id: "eq1",
      fullName: "Animesh Patnaik",
      email: "animesh@tata_steel.com",
      phoneNumber: "+91 90887 12345",
      companyName: "Tata Steel Odisha Division",
      requirementDetails: "We are seeking on-site contractor management and workforce compliance auditing services for our Kalinganagar plant. Looking to staff 150 associates.",
      createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(), // 36 hours ago
      status: "new"
    },
    {
      id: "eq2",
      fullName: "Subash Mohanty",
      email: "subash@odishapower.co.in",
      phoneNumber: "+91 94371 99882",
      companyName: "Odisha Power Generation",
      requirementDetails: "Need executive search consultation for our Director of Operations role. Sourcing brief is ready.",
      createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(), // 12 hours ago
      status: "contacted"
    }
  ];

  dbInMemory.settings = { ...defaultSettings };
}
