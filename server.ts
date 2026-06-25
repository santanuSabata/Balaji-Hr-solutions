import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { loadDatabase } from './backend/config/database';

// Import Routes
import authRoutes from './backend/routes/authRoutes';
import cmsRoutes from './backend/routes/cmsRoutes';
import galleryRoutes from './backend/routes/galleryRoutes';
import serviceRoutes from './backend/routes/serviceRoutes';
import teamRoutes from './backend/routes/teamRoutes';
import testimonialRoutes from './backend/routes/testimonialRoutes';
import userRoutes from './backend/routes/userRoutes';
import enquiryRoutes from './backend/routes/enquiryRoutes';
import settingsRoutes from './backend/routes/settingsRoutes';

// Import Middleware
import { errorHandler } from './backend/middleware/errorHandler';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize and Seed Local Database
  loadDatabase();

  // Middleware
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Register REST API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/cms', cmsRoutes);
  app.use('/api/gallery', galleryRoutes);
  app.use('/api/services', serviceRoutes);
  app.use('/api/team', teamRoutes);
  app.use('/api/testimonials', testimonialRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/enquiries', enquiryRoutes);
  app.use('/api/settings', settingsRoutes);

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Global Error Handler
  app.use(errorHandler);

  // Serve Frontend with Vite middleware (Dev) or Static files (Prod)
  if (process.env.NODE_ENV !== 'production') {
    console.log("Starting in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting in PRODUCTION mode. Serving static assets...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Listen on Port 3000 (Required container ingress port)
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`===================================================`);
    console.log(` Balaji HR Solutions Backend Server running`);
    console.log(` Local URL: http://localhost:${PORT}`);
    console.log(` Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`===================================================`);
  });
}

startServer().catch(err => {
  console.error("Critical error starting Express + Vite server:", err);
});
