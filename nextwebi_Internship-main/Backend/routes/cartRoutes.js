import express from 'express';
const router = express.Router();

// Temporary in-memory cart storage
const sessionCarts = new Map();

router.post('/save', (req, res) => {
  const { items } = req.body;
  const sessionId = req.cookies.sessionId;

  if (!sessionId || !Array.isArray(items)) {
    return res.status(400).json({ error: 'Missing sessionId or invalid items array' });
  }

  sessionCarts.set(sessionId, items);
  res.cookie('sessionId', sessionId, {
    httpOnly: true,
    sameSite: 'Lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
  res.json({ message: 'Cart saved successfully' });
});

router.get('/load', (req, res) => {
  const sessionId = req.cookies.sessionId;
  if (!sessionId) {
    return res.status(400).json({ error: 'No session ID' });
  }

  const items = sessionCarts.get(sessionId) || [];
  console.log(`Cart loaded for session: ${sessionId} Items:`, items);
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json(items);
});


export default router;
