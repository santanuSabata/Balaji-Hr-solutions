import { Request, Response } from 'express';
import { getDb, saveDatabase } from '../config/database';

export const getTeamMembers = async (req: Request, res: Response): Promise<void> => {
  try {
    const db = getDb();
    const isPublic = !req.headers.authorization;
    const items = isPublic 
      ? db.teamMembers.filter(item => item.status === 'active' || item.status === undefined)
      : db.teamMembers;
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ message: 'Error retrieving team members', error: error.message });
  }
};

export const createTeamMember = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, position, bio, imageUrl, linkedin, email, status } = req.body;

    if (!name || !position || !imageUrl) {
      res.status(400).json({ message: 'Name, position, and imageUrl are required' });
      return;
    }

    const db = getDb();
    const newMember = {
      id: 'm' + (Date.now()),
      name,
      position,
      bio: bio || '',
      imageUrl,
      linkedin: linkedin || '#',
      email: email || '',
      status: status || 'active'
    };

    db.teamMembers.push(newMember);
    saveDatabase();

    res.status(201).json({ message: 'Team member created successfully', data: newMember });
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating team member', error: error.message });
  }
};

export const updateTeamMember = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, position, bio, imageUrl, linkedin, email, status } = req.body;

    const db = getDb();
    const index = db.teamMembers.findIndex(item => item.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Team member not found' });
      return;
    }

    db.teamMembers[index] = {
      ...db.teamMembers[index],
      name: name || db.teamMembers[index].name,
      position: position || db.teamMembers[index].position,
      bio: bio !== undefined ? bio : db.teamMembers[index].bio,
      imageUrl: imageUrl || db.teamMembers[index].imageUrl,
      linkedin: linkedin !== undefined ? linkedin : db.teamMembers[index].linkedin,
      email: email !== undefined ? email : db.teamMembers[index].email,
      status: status || db.teamMembers[index].status || 'active'
    };

    saveDatabase();
    res.json({ message: 'Team member updated successfully', data: db.teamMembers[index] });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating team member', error: error.message });
  }
};

export const deleteTeamMember = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const db = getDb();
    const index = db.teamMembers.findIndex(item => item.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Team member not found' });
      return;
    }

    db.teamMembers.splice(index, 1);
    saveDatabase();

    res.json({ message: 'Team member deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting team member', error: error.message });
  }
};
