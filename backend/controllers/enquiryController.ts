import { Request, Response } from 'express';
import { getDb, saveDatabase } from '../config/database';

export const getEnquiries = async (req: Request, res: Response): Promise<void> => {
  try {
    const db = getDb();
    res.json(db.enquiries);
  } catch (error: any) {
    res.status(500).json({ message: 'Error retrieving contact enquiries', error: error.message });
  }
};

export const createEnquiry = async (req: Request, res: Response): Promise<void> => {
  try {
    const { fullName, email, phoneNumber, companyName, requirementDetails } = req.body;

    if (!fullName || !email || !phoneNumber || !requirementDetails) {
      res.status(400).json({ message: 'Full name, email, phone number, and requirement details are required' });
      return;
    }

    const db = getDb();
    const newEnquiry = {
      id: 'eq' + Date.now(),
      fullName,
      email,
      phoneNumber,
      companyName: companyName || 'Individual',
      requirementDetails,
      createdAt: new Date().toISOString(),
      status: 'new'
    };

    db.enquiries.unshift(newEnquiry); // Put at top of list
    saveDatabase();

    res.status(201).json({ message: 'Enquiry submitted successfully', data: newEnquiry });
  } catch (error: any) {
    res.status(500).json({ message: 'Error submitting enquiry', error: error.message });
  }
};

export const updateEnquiryStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !['new', 'contacted', 'resolved'].includes(status)) {
      res.status(400).json({ message: 'Valid status is required (new, contacted, resolved)' });
      return;
    }

    const db = getDb();
    const index = db.enquiries.findIndex(eq => eq.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Enquiry not found' });
      return;
    }

    db.enquiries[index].status = status;
    saveDatabase();

    res.json({ message: 'Enquiry status updated successfully', data: db.enquiries[index] });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating enquiry status', error: error.message });
  }
};

export const deleteEnquiry = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const db = getDb();
    const index = db.enquiries.findIndex(eq => eq.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Enquiry not found' });
      return;
    }

    db.enquiries.splice(index, 1);
    saveDatabase();

    res.json({ message: 'Enquiry deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting enquiry', error: error.message });
  }
};
