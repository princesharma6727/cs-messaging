import express from 'express';
import {
  getAllMessages,
  getMessageById,
  updateMessageStatus,
  addResponse,
  createMessage
} from '../database.js';

const router = express.Router();

// Get all messages
router.get('/', (req, res) => {
  try {
    const messages = getAllMessages();
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Get single message
router.get('/:id', (req, res) => {
  try {
    const message = getMessageById(req.params.id);
    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }
    res.json(message);
  } catch (error) {
    console.error('Error fetching message:', error);
    res.status(500).json({ error: 'Failed to fetch message' });
  }
});

// Update message status
router.patch('/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const message = updateMessageStatus(req.params.id, status);
    
    // Emit update via socket
    const io = req.app.get('io');
    io.emit('messageUpdated', message);
    
    res.json(message);
  } catch (error) {
    console.error('Error updating message status:', error);
    res.status(500).json({ error: 'Failed to update message status' });
  }
});

// Add response to message
router.post('/:id/respond', (req, res) => {
  try {
    const { response, agent_name } = req.body;
    const message = addResponse(req.params.id, response, agent_name);
    
    // Emit update via socket
    const io = req.app.get('io');
    io.emit('messageUpdated', message);
    
    res.json(message);
  } catch (error) {
    console.error('Error adding response:', error);
    res.status(500).json({ error: 'Failed to add response' });
  }
});

// Create new message (for customer portal / API)
router.post('/new', (req, res) => {
  try {
    const { user_id, message_body } = req.body;
    
    if (!user_id || !message_body) {
      return res.status(400).json({ error: 'user_id and message_body are required' });
    }
    
    const message = createMessage(parseInt(user_id), message_body);
    
    // Emit new message via socket
    const io = req.app.get('io');
    io.emit('newMessage', message);
    
    res.status(201).json(message);
  } catch (error) {
    console.error('Error creating message:', error);
    res.status(500).json({ error: 'Failed to create message' });
  }
});

export default router;


