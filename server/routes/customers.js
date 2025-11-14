import express from 'express';
import { getCustomerInfo } from '../database.js';

const router = express.Router();

// Get customer information
router.get('/:userId', (req, res) => {
  try {
    const customerInfo = getCustomerInfo(parseInt(req.params.userId));
    
    if (!customerInfo) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    
    res.json(customerInfo);
  } catch (error) {
    console.error('Error fetching customer info:', error);
    res.status(500).json({ error: 'Failed to fetch customer info' });
  }
});

export default router;


