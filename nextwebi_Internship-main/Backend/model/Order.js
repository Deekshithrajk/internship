import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  sessionId: { type: String, required: true }, // ✅ required
  userInfo: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true }
  },
  items: [
    {
      name: String,
      quantity: Number,
      price: Number,
      image: String,
    }
  ],
  total: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Order', orderSchema);
