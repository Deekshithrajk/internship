// src/pages/Orders.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../layout/Layout';
import 'global.css'; // Optional for styling

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('/api/orders', { withCredentials: true })
      .then(res => setOrders(res.data))
      .catch(err => console.error('Failed to load orders:', err));
  }, []);

  return (
    <Layout>
      <div className="orders-container">
        <h1>Your Orders</h1>
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          orders.map((order, idx) => (
            <div key={idx} className="order-card">
              <h3>Order #{idx + 1}</h3>
              <p><strong>Name:</strong> {order.userInfo.name}</p>
              <p><strong>Phone:</strong> {order.userInfo.phone}</p>
              <p><strong>Address:</strong> {order.userInfo.address}</p>
              <p><strong>Total:</strong> ₹{order.total}</p>
              <ul>
                {order.items.map((item, i) => (
                  <li key={i}>{item.name} × {item.quantity} - ₹{item.price * item.quantity}</li>
                ))}
              </ul>
              <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
};

export default Orders;
