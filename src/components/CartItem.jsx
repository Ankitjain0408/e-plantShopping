import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeItem, updateQuantity } from '../redux/CartSlice';

const CartItem = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + item.totalPrice, 0);
  };

  const handleRemoveItem = (itemId) => {
    dispatch(removeItem(itemId));
  };

  const handleIncreaseQuantity = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    if (item) {
      dispatch(updateQuantity({ itemId, quantity: item.quantity + 1 }));
    }
  };

  const handleDecreaseQuantity = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    if (item && item.quantity > 1) {
      dispatch(updateQuantity({ itemId, quantity: item.quantity - 1 }));
    }
  };

  const handleCheckout = () => {
    alert('Checkout functionality is coming soon!');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-container">
          <h1 className="cart-title">🛒 Shopping Cart</h1>
          <div className="empty-cart">
            <div className="empty-cart-icon">📦</div>
            <h2 className="empty-cart-message">Your cart is empty!</h2>
            <p style={{ color: '#999', marginBottom: '30px' }}>
              Start shopping to add items to your cart.
            </p>
            <button 
              className="continue-shopping-btn"
              onClick={() => navigate('/products')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1 className="cart-title">🛒 Shopping Cart</h1>

        <div className="cart-items-list">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
              />

              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-price">
                  Unit Price: <strong>${item.price.toFixed(2)}</strong>
                </p>

                <div className="quantity-control">
                  <span>Quantity:</span>
                  <button
                    className="quantity-btn"
                    onClick={() => handleDecreaseQuantity(item.id)}
                  >
                    −
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => handleIncreaseQuantity(item.id)}
                  >
                    +
                  </button>
                </div>

                <p className="cart-item-total">
                  Total: ${item.totalPrice.toFixed(2)}
                </p>
              </div>

              <button
                className="delete-btn"
                onClick={() => handleRemoveItem(item.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-row">
            <span className="summary-label">Total Items:</span>
            <span className="summary-value">{totalQuantity}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label" style={{ fontSize: '1.2rem' }}>
              Total Amount:
            </span>
            <span className="total-amount">${calculateTotalAmount().toFixed(2)}</span>
          </div>
        </div>

        <div className="cart-actions">
          <button 
            className="checkout-btn"
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>
          <button 
            className="continue-shopping-btn"
            onClick={() => navigate('/products')}
          >
            Continue Shopping
          </button>
        </div>

        <div className="checkout-message">
          ⏰ <strong>Note:</strong> Checkout functionality is coming soon! 
          Please continue shopping or return later.
        </div>
      </div>
    </div>
  );
};

export default CartItem;
