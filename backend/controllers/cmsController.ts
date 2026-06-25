import { Request, Response } from 'express';
import { getDb, saveDatabase } from '../config/database';

export const getCmsData = async (req: Request, res: Response): Promise<void> => {
  try {
    const db = getDb();
    res.json(db.cms);
  } catch (error: any) {
    res.status(500).json({ message: 'Error retrieving CMS data', error: error.message });
  }
};

export const updateHomeCms = async (req: Request, res: Response): Promise<void> => {
  try {
    const { heroTitle, heroSubtitle, heroCtaText, section1Title, section1Desc } = req.body;
    const db = getDb();

    db.cms.home = {
      heroTitle: heroTitle || db.cms.home.heroTitle,
      heroSubtitle: heroSubtitle || db.cms.home.heroSubtitle,
      heroCtaText: heroCtaText || db.cms.home.heroCtaText,
      section1Title: section1Title || db.cms.home.section1Title,
      section1Desc: section1Desc || db.cms.home.section1Desc
    };

    saveDatabase();
    res.json({ message: 'Home CMS updated successfully', data: db.cms.home });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating Home CMS', error: error.message });
  }
};

export const updateAboutCms = async (req: Request, res: Response): Promise<void> => {
  try {
    const { companyDescription, mission, vision, values } = req.body;
    const db = getDb();

    db.cms.about = {
      companyDescription: companyDescription || db.cms.about.companyDescription,
      mission: mission || db.cms.about.mission,
      vision: vision || db.cms.about.vision,
      values: Array.isArray(values) ? values : db.cms.about.values
    };

    saveDatabase();
    res.json({ message: 'About CMS updated successfully', data: db.cms.about });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating About CMS', error: error.message });
  }
};

export const updateContactCms = async (req: Request, res: Response): Promise<void> => {
  try {
    const { phone, email, address, socialLinks } = req.body;
    const db = getDb();

    db.cms.contact = {
      phone: phone || db.cms.contact.phone,
      email: email || db.cms.contact.email,
      address: address || db.cms.contact.address,
      socialLinks: socialLinks ? {
        linkedin: socialLinks.linkedin || db.cms.contact.socialLinks.linkedin,
        twitter: socialLinks.twitter || db.cms.contact.socialLinks.twitter,
        facebook: socialLinks.facebook || db.cms.contact.socialLinks.facebook
      } : db.cms.contact.socialLinks
    };

    saveDatabase();
    res.json({ message: 'Contact CMS updated successfully', data: db.cms.contact });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating Contact CMS', error: error.message });
  }
};
