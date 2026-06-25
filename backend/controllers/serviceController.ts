import { Request, Response } from 'express';
import { getDb, saveDatabase } from '../config/database';

export const getServices = async (req: Request, res: Response): Promise<void> => {
  try {
    const db = getDb();
    const isPublic = !req.headers.authorization;
    const items = isPublic 
      ? db.services.filter(item => item.status === 'active' || item.status === undefined)
      : db.services;
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ message: 'Error retrieving services', error: error.message });
  }
};

export const createService = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, shortDescription, longDescription, iconName, category, features, status } = req.body;

    if (!title || !shortDescription || !category) {
      res.status(400).json({ message: 'Title, shortDescription, and category are required' });
      return;
    }

    const db = getDb();
    const newService = {
      id: 'srv' + (Date.now()),
      title,
      shortDescription,
      longDescription: longDescription || '',
      iconName: iconName || 'Award',
      category,
      features: Array.isArray(features) ? features : [],
      status: status || 'active'
    };

    db.services.push(newService);
    saveDatabase();

    res.status(201).json({ message: 'Service created successfully', data: newService });
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating service', error: error.message });
  }
};

export const updateService = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, shortDescription, longDescription, iconName, category, features, status } = req.body;

    const db = getDb();
    const index = db.services.findIndex(item => item.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Service not found' });
      return;
    }

    db.services[index] = {
      ...db.services[index],
      title: title || db.services[index].title,
      shortDescription: shortDescription || db.services[index].shortDescription,
      longDescription: longDescription !== undefined ? longDescription : db.services[index].longDescription,
      iconName: iconName || db.services[index].iconName,
      category: category || db.services[index].category,
      features: Array.isArray(features) ? features : db.services[index].features,
      status: status || db.services[index].status || 'active'
    };

    saveDatabase();
    res.json({ message: 'Service updated successfully', data: db.services[index] });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating service', error: error.message });
  }
};

export const deleteService = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const db = getDb();
    const index = db.services.findIndex(item => item.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Service not found' });
      return;
    }

    db.services.splice(index, 1);
    saveDatabase();

    res.json({ message: 'Service deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting service', error: error.message });
  }
};
