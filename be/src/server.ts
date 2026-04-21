import { createServer } from 'http';
import app from './app';
import dotenv from 'dotenv';
import prisma from './config/prisma';
import { initSocket } from './config/socket';

dotenv.config();

const PORT = process.env.PORT || 5000;
const httpServer = createServer(app);

// Initialize Socket.io
initSocket(httpServer);

const start = async () => {
  try {
    // Attempt to connect to DB
    await prisma.$connect();
    console.log('✔ Connected to Database via Prisma');

    httpServer.listen(PORT, () => {
      console.log(`🚀 Server is listening on port ${PORT}...`);
      console.log(`📖 API Documentation: http://localhost:${PORT}/api-docs`);
      console.log(`⚡ Socket.io is ready`);
    });
  } catch (error) {
    console.error('✘ Failed to start server:', error);
    process.exit(1);
  }
};

start();
