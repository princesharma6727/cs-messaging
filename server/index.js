import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDatabase, importCSV } from './database.js';
import messagesRouter from './routes/messages.js';
import customersRouter from './routes/customers.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PATCH']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Make io available to routes
app.set('io', io);

// Routes
app.use('/api/messages', messagesRouter);
app.use('/api/customers', customersRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Socket.io connection
io.on('connection', (socket) => {
  console.log('Agent connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('Agent disconnected:', socket.id);
  });
});

// Initialize database and start server
const PORT = process.env.PORT || 5000;

initDatabase();

// Import CSV data on startup (only if database is empty)
setTimeout(() => {
  importCSV('./GeneralistRails_Project_MessageData.csv')
    .then(() => {
      console.log('CSV data imported successfully');
    })
    .catch(err => {
      console.error('Error importing CSV:', err);
    });
}, 1000);

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Frontend should connect to: http://localhost:${PORT}`);
});

export { io };


