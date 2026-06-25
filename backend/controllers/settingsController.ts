import { Request, Response } from 'express';
import { getDb, saveDatabase, defaultSettings, GeneralSettings } from '../config/database';

// Phone number regex validation (allows +, -, spaces, parentheses, and numbers, between 6 and 25 characters)
const phoneRegex = /^[\s\d+\-()]{6,25}$/;
// Standard email regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Get global website general settings
 */
export const getSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    const db = getDb();
    const settings = db.settings || defaultSettings;
    res.json(settings);
  } catch (error: any) {
    res.status(500).json({ message: 'Error retrieving settings', error: error.message });
  }
};

/**
 * Update global website general settings
 */
export const updateSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    const db = getDb();
    const currentSettings = db.settings || defaultSettings;
    
    const {
      websiteName,
      websiteLogo,
      websiteFavicon,
      websiteTagline,
      primaryMobile,
      secondaryMobile,
      contactEmail,
      alternateEmail,
      whatsAppNumber,
      officeAddress,
      facebookUrl,
      instagramUrl,
      linkedinUrl,
      twitterUrl,
      youtubeUrl,
      footerDesc,
      copyrightText,
      metaTitle,
      metaDescription,
      metaKeywords
    } = req.body;

    // Validation checks
    if (contactEmail && !emailRegex.test(contactEmail)) {
      res.status(400).json({ message: 'Invalid primary contact email format' });
      return;
    }

    if (alternateEmail && !emailRegex.test(alternateEmail)) {
      res.status(400).json({ message: 'Invalid alternate contact email format' });
      return;
    }

    if (primaryMobile && !phoneRegex.test(primaryMobile.replace(/\s/g, ''))) {
      res.status(400).json({ message: 'Invalid primary mobile number format' });
      return;
    }

    if (secondaryMobile && !phoneRegex.test(secondaryMobile.replace(/\s/g, ''))) {
      res.status(400).json({ message: 'Invalid secondary mobile number format' });
      return;
    }

    if (whatsAppNumber && !phoneRegex.test(whatsAppNumber.replace(/\s/g, ''))) {
      res.status(400).json({ message: 'Invalid WhatsApp number format' });
      return;
    }

    // Merge settings
    const updatedSettings: GeneralSettings = {
      websiteName: websiteName !== undefined ? websiteName : currentSettings.websiteName,
      websiteLogo: websiteLogo !== undefined ? websiteLogo : currentSettings.websiteLogo,
      websiteFavicon: websiteFavicon !== undefined ? websiteFavicon : currentSettings.websiteFavicon,
      websiteTagline: websiteTagline !== undefined ? websiteTagline : currentSettings.websiteTagline,
      primaryMobile: primaryMobile !== undefined ? primaryMobile : currentSettings.primaryMobile,
      secondaryMobile: secondaryMobile !== undefined ? secondaryMobile : currentSettings.secondaryMobile,
      contactEmail: contactEmail !== undefined ? contactEmail : currentSettings.contactEmail,
      alternateEmail: alternateEmail !== undefined ? alternateEmail : currentSettings.alternateEmail,
      whatsAppNumber: whatsAppNumber !== undefined ? whatsAppNumber : currentSettings.whatsAppNumber,
      officeAddress: officeAddress !== undefined ? officeAddress : currentSettings.officeAddress,
      facebookUrl: facebookUrl !== undefined ? facebookUrl : currentSettings.facebookUrl,
      instagramUrl: instagramUrl !== undefined ? instagramUrl : currentSettings.instagramUrl,
      linkedinUrl: linkedinUrl !== undefined ? linkedinUrl : currentSettings.linkedinUrl,
      twitterUrl: twitterUrl !== undefined ? twitterUrl : currentSettings.twitterUrl,
      youtubeUrl: youtubeUrl !== undefined ? youtubeUrl : currentSettings.youtubeUrl,
      footerDesc: footerDesc !== undefined ? footerDesc : currentSettings.footerDesc,
      copyrightText: copyrightText !== undefined ? copyrightText : currentSettings.copyrightText,
      metaTitle: metaTitle !== undefined ? metaTitle : currentSettings.metaTitle,
      metaDescription: metaDescription !== undefined ? metaDescription : currentSettings.metaDescription,
      metaKeywords: metaKeywords !== undefined ? metaKeywords : currentSettings.metaKeywords
    };

    db.settings = updatedSettings;
    saveDatabase();

    res.json({ message: 'Settings updated successfully', data: updatedSettings });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating settings', error: error.message });
  }
};
