import express from 'express';
import Order from '../model/Order.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const sessionId = req.cookies.sessionId; // ✅ backend reads cookie here
  const { userInfo, items, total, createdAt } = req.body;

  // Validation
  if (
    !sessionId ||
    !userInfo?.name ||
    !userInfo?.phone ||
    !userInfo?.address ||
    !Array.isArray(items) || items.length === 0 ||
    !total
  ) {
    console.log('❌ Missing required fields', { sessionId, userInfo, items, total });
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const newOrder = new Order({
      sessionId,
      userInfo,
      items,
      total,
      createdAt,
    });

    await newOrder.save();
    res.status(201).json({ message: 'Order stored successfully' });
  } catch (error) {
    console.error('❌ Failed to store order:', error);
    res.status(500).json({ message: 'Server error', error });
  }
});


router.get('/', async (req, res) => {
  const sessionId = req.cookies.sessionId;

  if (!sessionId) {
    return res.status(400).json({ message: 'Missing sessionId cookie' });
  }

  try {
    const orders = await Order.find({ sessionId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});


export default router;
