import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String,
  type: String,         
  rating: Number,
  badge: String,        
  category: [String],  
});
export default mongoose.model('MenuItem', menuItemSchema);
