import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { getDb } from '../config/database';

const JWT_SECRET = process.env.JWT_SECRET || 'balajihr_secret_token_12345';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: 'super_admin' | 'admin' | 'editor';
    username: string;
  };
}

export const protect = (req: Request, res: Response, next: NextFunction): void => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, token missing' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    const db = getDb();
    const user = db.users.find(u => u.id === decoded.id);

    if (!user || user.status !== 'active') {
      res.status(401).json({ message: 'Not authorized, user not active or removed' });
      return;
    }

    (req as AuthenticatedRequest).user = {
      id: user.id,
      role: user.role,
      username: user.username
    };

    next();
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token invalid or expired' });
  }
};

export const restrictTo = (...roles: Array<'super_admin' | 'admin' | 'editor'>) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = (req as AuthenticatedRequest).user;
    
    if (!user || !roles.includes(user.role)) {
      res.status(403).json({ message: 'Forbidden: You do not have permissions to perform this action' });
      return;
    }
    
    next();
  };
};
