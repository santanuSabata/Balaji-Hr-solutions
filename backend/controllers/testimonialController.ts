import { Request, Response } from 'express';
import { getDb, saveDatabase } from '../config/database';

export const getTestimonials = async (req: Request, res: Response): Promise<void> => {
  try {
    const db = getDb();
    const isPublic = !req.headers.authorization;
    const items = isPublic 
      ? db.testimonials.filter(item => item.status === 'active' || item.status === undefined)
      : db.testimonials;
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ message: 'Error retrieving testimonials', error: error.message });
  }
};

export const createTestimonial = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, role, company, feedback, imageUrl, rating, status } = req.body;

    if (!name || !role || !company || !feedback) {
      res.status(400).json({ message: 'Name, role, company, and feedback are required' });
      return;
    }

    const db = getDb();
    const newTestimonial = {
      id: 't' + (Date.now()),
      name,
      role,
      company,
      feedback,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
      rating: typeof rating === 'number' ? rating : 5,
      status: status || 'active'
    };

    db.testimonials.push(newTestimonial);
    saveDatabase();

    res.status(201).json({ message: 'Testimonial created successfully', data: newTestimonial });
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating testimonial', error: error.message });
  }
};

export const updateTestimonial = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, role, company, feedback, imageUrl, rating, status } = req.body;

    const db = getDb();
    const index = db.testimonials.findIndex(item => item.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Testimonial not found' });
      return;
    }

    db.testimonials[index] = {
      ...db.testimonials[index],
      name: name || db.testimonials[index].name,
      role: role || db.testimonials[index].role,
      company: company || db.testimonials[index].company,
      feedback: feedback || db.testimonials[index].feedback,
      imageUrl: imageUrl || db.testimonials[index].imageUrl,
      rating: typeof rating === 'number' ? rating : db.testimonials[index].rating,
      status: status || db.testimonials[index].status || 'active'
    };

    saveDatabase();
    res.json({ message: 'Testimonial updated successfully', data: db.testimonials[index] });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating testimonial', error: error.message });
  }
};

export const deleteTestimonial = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const db = getDb();
    const index = db.testimonials.findIndex(item => item.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Testimonial not found' });
      return;
    }

    db.testimonials.splice(index, 1);
    saveDatabase();

    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting testimonial', error: error.message });
  }
};
