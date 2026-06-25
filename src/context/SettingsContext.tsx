import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/api';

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

interface SettingsContextType {
  settings: GeneralSettings;
  loading: boolean;
  refreshSettings: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<GeneralSettings>(defaultSettings);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const data = await apiService.settings.fetch();
      if (data) {
        setSettings({
          ...defaultSettings,
          ...data
        });
      }
    } catch (error) {
      console.error("Error fetching general settings from backend:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Update dynamic favicon if present
  useEffect(() => {
    if (settings.websiteFavicon) {
      let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.getElementsByTagName('head')[0].appendChild(link);
      }
      link.href = settings.websiteFavicon;
    }
  }, [settings.websiteFavicon]);

  return (
    <SettingsContext.Provider value={{ settings, loading, refreshSettings: fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
