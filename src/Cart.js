import React, { useState } from 'react';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import './Cart.css';

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice } = useCart();
  const navigate = useNavigate();
  const [zipcode, setZipcode] = useState('');
  const [deliveryChecked, setDeliveryChecked] = useState(false);

  const getCategoryFromId = (itemId) => {
    if (itemId.startsWith('sweet')) return 'sweets';
    if (itemId.startsWith('namkeen')) return 'namkeen';
    if (itemId.startsWith('millet')) return 'millets';
    if (itemId.startsWith('pickle')) return 'pickles';
    if (itemId.startsWith('daily')) return 'daily-essentials';
    if (itemId.startsWith('newarrival')) return 'new-arrivals';
    return 'sweets';
  };

  const handleImageClick = (item) => {
    const category = getCategoryFromId(item.id);
    navigate(`/${category}/${item.id}`);
  };

  const getTotalWeight = () => {
    let total = 0;
    for (let i = 0; i < cartItems.length; i++) {
      const weight = parseInt(cartItems[i].grams.replace(/[^0-9]/g, ''));
      total = total + (weight * cartItems[i].quantity);
    }
    return total;
  };

  const handleCheckDelivery = () => {
    if (zipcode.trim()) {
      setDeliveryChecked(true);
    }
  };

  const handleCheckout = () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      navigate('/checkout');
    } else {
      navigate('/login');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h1 className="cart-title">Shopping Cart</h1>
        <div className="cart-empty">
          <p>Your cart is currently empty.</p>
          <button className="cart-continue-btn" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Shopping Cart</h1>
      
      <table className="cart-table">
        <thead>
          <tr>
            <th className="cart-table-header">Product</th>
            <th className="cart-table-header-right">Price</th>
            <th className="cart-table-header-right">Quantity</th>
            <th className="cart-table-header-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item, index) => (
            <tr key={item.id + '-' + item.grams + '-' + index}>
              <td className="cart-table-cell">
                <div className="cart-product-info">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="cart-product-image" 
                    onClick={() => handleImageClick(item)}
                    style={{ cursor: 'pointer' }}
                  />
                  <div>
                    <div className="cart-product-name">{item.name}</div>
                    <div className="cart-product-size">Size: {item.grams}</div>
                  </div>
                </div>
              </td>
              <td className="cart-table-cell-right">
                <div className="cart-product-price">{item.price}</div>
              </td>
              <td className="cart-table-cell-right">
                <div className="cart-quantity-controls">
                  <button className="cart-quantity-btn" onClick={() => updateQuantity(item.id, item.grams, item.quantity - 1)}>−</button>
                  <span className="cart-quantity-value">{item.quantity}</span>
                  <button className="cart-quantity-btn" onClick={() => updateQuantity(item.id, item.grams, item.quantity + 1)}>+</button>
                </div>
                <button className="cart-remove-btn" onClick={() => removeFromCart(item.id, item.grams)}>Remove</button>
              </td>
              <td className="cart-table-cell-right">
                <div className="cart-product-price">
                  ₹{(parseInt(item.price.replace(/[^0-9]/g, '')) * item.quantity).toLocaleString()}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="cart-summary-container">
        <div className="cart-summary">
          <div className="cart-subtotal">
            <span>Subtotal:</span>
            <span>Rs. {getTotalPrice().toLocaleString()}.00</span>
          </div>
          
          <div className="cart-weight">
            <span>Total Cart Weight:</span>
            <span>{getTotalWeight()} grams</span>
          </div>
          
          <div className="cart-tax-info">
            Tax included and shipping calculated at checkout
          </div>
          
          <div className="cart-terms">
            By proceeding, I accept the privacy policy and T&C.
          </div>
          
          <button className="cart-continue-shopping-btn" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
          
          <button className="cart-checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
          
          <div className="cart-zipcode-container">
            <div className="cart-zipcode-title">Enter your zipcode</div>
            <div className="cart-zipcode-input-container">
              <input 
                type="text" 
                placeholder="Enter zipcode"
                value={zipcode}
                onChange={(e) => setZipcode(e.target.value)}
                className="cart-zipcode-input"
              />
              <button className="cart-zipcode-check-btn" onClick={handleCheckDelivery}>Check</button>
            </div>
            {deliveryChecked && (
              <div className="cart-delivery-message">
                ✓ Delivery available to {zipcode}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default Cart;