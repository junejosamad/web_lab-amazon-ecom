import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/orders/my', config);
        setOrders(data);
      } catch (err) {
        setError('Error fetching orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  return (
    <div className="orders-container">
      <h1 className="page-title">Your Orders</h1>
      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : orders.length === 0 ? (
        <p>You have no orders.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <span className="order-label">ORDER PLACED</span>
                  <span className="order-value">{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div>
                  <span className="order-label">TOTAL</span>
                  <span className="order-value">${order.total.toFixed(2)}</span>
                </div>
                <div>
                  <span className="order-label">ORDER #</span>
                  <span className="order-value">{order._id}</span>
                </div>
              </div>
              <div className="order-body">
                <h3 className={`status-badge status-${order.status}`}>{order.status.toUpperCase()}</h3>
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <img src={item.product?.imageUrl || 'https://via.placeholder.com/150'} alt={item.product?.name} />
                    <div className="order-item-info">
                      <p>{item.product?.name || 'Product Removed'}</p>
                      <p>Qty: {item.quantity}</p>
                      <p>${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
