import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + item.quantity * item.product.price, 0);

  const handlePlaceOrder = async () => {
    if (!user) {
      navigate('/login?redirect=/cart');
      return;
    }

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const orderItems = cart.map(item => ({
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price
      }));

      await axios.post('http://localhost:5000/api/orders', {
        items: orderItems,
        total: subtotal
      }, config);

      clearCart();
      navigate('/orders');
    } catch (error) {
      alert('Failed to place order. Please try again.');
    }
  };

  return (
    <div className="cart-container">
      <div className="cart-items-section">
        <h1 className="page-title">Shopping Cart</h1>
        {cart.length === 0 ? (
          <p className="empty-cart-message">
            Your cart is empty. <Link to="/">Go Shopping</Link>
          </p>
        ) : (
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.product._id} className="cart-item">
                <img src={item.product.imageUrl} alt={item.product.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <Link to={`/products/${item.product._id}`} className="cart-item-title">
                    {item.product.name}
                  </Link>
                  <div className="cart-item-price">${item.product.price.toFixed(2)}</div>
                </div>
                <div className="cart-item-actions">
                  <select 
                    value={item.quantity} 
                    onChange={(e) => updateQuantity(item.product._id, Number(e.target.value))}
                  >
                    {[...Array(item.product.stock).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>{x + 1}</option>
                    ))}
                  </select>
                  <button className="btn-remove" onClick={() => removeFromCart(item.product._id)}>
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="cart-summary-section">
        <div className="cart-summary-card">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Items ({cart.reduce((acc, item) => acc + item.quantity, 0)}):</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <hr />
          <div className="summary-total">
            <span>Total:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <button 
            className="btn-checkout" 
            disabled={cart.length === 0}
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
