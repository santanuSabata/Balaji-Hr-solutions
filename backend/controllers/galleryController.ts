import { Request, Response } from 'express';
import { getDb, saveDatabase } from '../config/database';

export const getGallery = async (req: Request, res: Response): Promise<void> => {
  try {
    const db = getDb();
    // Non-admin can only see 'active' status gallery items, admin gets all.
    // However, since we might want a 'status' check, let's filter if public, or return all if auth header is present
    const isPublic = !req.headers.authorization;
    const items = isPublic 
      ? db.gallery.filter(item => item.status === 'active' || item.status === undefined)
      : db.gallery;
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ message: 'Error retrieving gallery items', error: error.message });
  }
};

export const createGalleryItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, category, imageUrl, description, status } = req.body;

    if (!title || !category || !imageUrl) {
      res.status(400).json({ message: 'Title, category, and imageUrl are required' });
      return;
    }

    const db = getDb();
    const newItem = {
      id: 'g' + (Date.now()),
      title,
      category,
      imageUrl,
      description: description || '',
      status: status || 'active'
    };

    db.gallery.unshift(newItem); // Add to beginning of array
    saveDatabase();

    res.status(201).json({ message: 'Gallery item created successfully', data: newItem });
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating gallery item', error: error.message });
  }
};

export const updateGalleryItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, category, imageUrl, description, status } = req.body;

    const db = getDb();
    const index = db.gallery.findIndex(item => item.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Gallery item not found' });
      return;
    }

    db.gallery[index] = {
      ...db.gallery[index],
      title: title || db.gallery[index].title,
      category: category || db.gallery[index].category,
      imageUrl: imageUrl || db.gallery[index].imageUrl,
      description: description !== undefined ? description : db.gallery[index].description,
      status: status || db.gallery[index].status || 'active'
    };

    saveDatabase();
    res.json({ message: 'Gallery item updated successfully', data: db.gallery[index] });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating gallery item', error: error.message });
  }
};

export const deleteGalleryItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const db = getDb();
    const index = db.gallery.findIndex(item => item.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Gallery item not found' });
      return;
    }

    db.gallery.splice(index, 1);
    saveDatabase();

    res.json({ message: 'Gallery item deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting gallery item', error: error.message });
  }
};
