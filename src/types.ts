export type Page = 'home' | 'about' | 'services' | 'gallery' | 'contact' | 'admin' | 'admin-login';

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  category: 'recruitment' | 'consulting' | 'management';
  iconName: string;
  features: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  imageUrl: string;
  linkedin?: string;
  email?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  feedback: string;
  imageUrl: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'office' | 'team' | 'events' | 'consulting';
  imageUrl: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  details: string[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  companyName: string;
  requirementDetails: string;
}
