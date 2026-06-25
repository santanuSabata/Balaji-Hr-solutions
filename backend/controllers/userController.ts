import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { getDb, saveDatabase } from '../config/database';

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const db = getDb();
    const cleanUsers = db.users.map(u => ({
      id: u.id,
      username: u.username,
      email: u.email,
      role: u.role,
      name: u.name,
      status: u.status,
      createdAt: u.createdAt
    }));
    res.json(cleanUsers);
  } catch (error: any) {
    res.status(500).json({ message: 'Error retrieving admin users', error: error.message });
  }
};

export const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, email, password, role, name } = req.body;

    if (!username || !email || !password || !role || !name) {
      res.status(400).json({ message: 'Username, email, password, role, and name are required' });
      return;
    }

    const db = getDb();
    const exists = db.users.some(u => u.email.toLowerCase() === email.toLowerCase() || u.username.toLowerCase() === username.toLowerCase());

    if (exists) {
      res.status(400).json({ message: 'A user with this email or username already exists' });
      return;
    }

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const newUser = {
      id: 'u' + Date.now(),
      username,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
      name,
      status: 'active',
      createdAt: new Date().toISOString()
    };

    db.users.push(newUser);
    saveDatabase();

    res.status(201).json({
      message: 'Admin user created successfully',
      data: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        name: newUser.name,
        status: newUser.status,
        createdAt: newUser.createdAt
      }
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating admin user', error: error.message });
  }
};

export const updateUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { username, email, role, name, status, password } = req.body;

    const db = getDb();
    const index = db.users.findIndex(u => u.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Admin user not found' });
      return;
    }

    // Do not allow changing the primary Super Admin id "u1" role to anything other than super_admin
    if (id === 'u1' && role && role !== 'super_admin') {
      res.status(400).json({ message: 'Cannot demote the primary Super Admin' });
      return;
    }
    if (id === 'u1' && status && status !== 'active') {
      res.status(400).json({ message: 'Cannot deactivate the primary Super Admin' });
      return;
    }

    const user = db.users[index];

    if (password) {
      const salt = bcrypt.genSaltSync(10);
      user.password = bcrypt.hashSync(password, salt);
    }

    user.username = username || user.username;
    user.email = email ? email.toLowerCase() : user.email;
    user.role = role || user.role;
    user.name = name || user.name;
    user.status = status || user.status;

    saveDatabase();

    res.json({
      message: 'Admin user updated successfully',
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        name: user.name,
        status: user.status
      }
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating admin user', error: error.message });
  }
};

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (id === 'u1') {
      res.status(400).json({ message: 'Cannot delete the primary Super Admin' });
      return;
    }

    const db = getDb();
    const index = db.users.findIndex(u => u.id === id);

    if (index === -1) {
      res.status(404).json({ message: 'Admin user not found' });
      return;
    }

    db.users.splice(index, 1);
    saveDatabase();

    res.json({ message: 'Admin user deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting admin user', error: error.message });
  }
};
