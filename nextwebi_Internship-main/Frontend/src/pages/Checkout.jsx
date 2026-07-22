import React, { useState } from 'react';
import { useCart } from '../components/Context/CartContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../global.css';
import Cookies from 'js-cookie';

const Checkout = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const orderPayload = {
      userInfo: {
        name,
        phone,
        address,
      },
      items: cartItems,
      total,
      createdAt: new Date(),
    };

  
    try {
      await axios.post('/api/orders', orderPayload, {
      withCredentials: true,
    });

      toast.success('Thank you! Order placed successfully');
      clearCart();
      setName('');
      setPhone('');
      setAddress('');

      setTimeout(() => {
        navigate('/orders'); 
      }, 2000);
    } catch (error) {
      console.error('Error placing order:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Something went wrong');
    }
};
  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      <form onSubmit={handleSubmit} className="checkout-form">
        <div className="form-group"><label>Name:</label><input value={name} onChange={e => setName(e.target.value)} required /></div>
        <div className="form-group"><label>Phone:</label><input value={phone} onChange={e => setPhone(e.target.value)} required /></div>
        <div className="form-group"><label>Address:</label><textarea value={address} onChange={e => setAddress(e.target.value)} required /></div>
        <h3>Order Summary</h3>
        <ul className="order-list">
          {cartItems.map((item, i) => <li key={i}>{item.name} × {item.quantity} — ₹{item.price * item.quantity}</li>)}
        </ul>
        <div className="checkout-total">Total: ₹{total.toFixed(2)}</div>
        <button type="submit" className="checkout-button">Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;
