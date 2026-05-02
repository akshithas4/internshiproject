import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { productsData } from './Navbar';
import './NewArrivals.css';

function NewArrivals() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [showRibbon, setShowRibbon] = useState(false);
  const trackRef = useRef(null);
  const [quantities, setQuantities] = useState({});
  const [showDropdowns, setShowDropdowns] = useState({});
  const [selectedOptionIndex, setSelectedOptionIndex] = useState({});
  const [cartItem, setCartItem] = useState(null);

  // Combine items from sweets and namkeen for new arrivals
  const newArrivals = [
    ...productsData.sweets.items,
    ...productsData.namkeen.items
  ];

  React.useEffect(() => {
    const initialQuantities = {};
    const initialIndexes = {};
    newArrivals.forEach(item => {
      initialQuantities[item.id] = 1;
      initialIndexes[item.id] = 0;
    });
    setQuantities(initialQuantities);
    setSelectedOptionIndex(initialIndexes);
  }, []);

  const increaseQuantity = (itemId) => {
    setQuantities({ ...quantities, [itemId]: quantities[itemId] + 1 });
  };

  const decreaseQuantity = (itemId) => {
    if (quantities[itemId] > 1) {
      setQuantities({ ...quantities, [itemId]: quantities[itemId] - 1 });
    }
  };

  const toggleDropdown = (itemId) => {
    setShowDropdowns({ ...showDropdowns, [itemId]: !showDropdowns[itemId] });
  };

  const selectOption = (itemId, index) => {
    setSelectedOptionIndex({ ...selectedOptionIndex, [itemId]: index });
    setShowDropdowns({ ...showDropdowns, [itemId]: false });
  };

  const handleAddToCart = (item) => {
    const selectedOption = item.options[selectedOptionIndex[item.id]];
    const itemWithQuantity = {
      ...item,
      grams: selectedOption.grams,
      price: '₹' + selectedOption.price,
      quantity: quantities[item.id],
      totalPrice: selectedOption.price * quantities[item.id]
    };
    addToCart(itemWithQuantity);
    setCartItem(itemWithQuantity);
    setShowRibbon(true);
  };

  const scrollLeft = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  const handleViewCart = () => {
    navigate('/cart');
    setShowRibbon(false);
  };

  const handleKeepShopping = () => {
    setShowRibbon(false);
  };

  if (Object.keys(quantities).length === 0) {
    return null;
  }

  return (
    <div className="new-arrivals-section">
      {showRibbon && cartItem && (
        <div className="newarrivals-cart-ribbon">
          <div className="newarrivals-cart-ribbon-title">Just added</div>
          
          <div className="newarrivals-cart-ribbon-content">
            <div className="newarrivals-cart-ribbon-left">
              <div className="newarrivals-cart-ribbon-item-row">
                <img src={cartItem.image} alt={cartItem.name} className="newarrivals-cart-ribbon-image" />
                
                <div className="newarrivals-cart-ribbon-details">
                  <div className="newarrivals-cart-ribbon-detail-col">
                    <div className="newarrivals-cart-ribbon-detail-label">Item</div>
                    <div className="newarrivals-cart-ribbon-detail-value">{cartItem.name}</div>
                    <div className="newarrivals-cart-ribbon-detail-small">Size {cartItem.grams}</div>
                  </div>
                  
                  <div className="newarrivals-cart-ribbon-detail-col">
                    <div className="newarrivals-cart-ribbon-detail-label">Item price</div>
                    <div className="newarrivals-cart-ribbon-detail-small">{cartItem.price}</div>
                  </div>
                  
                  <div className="newarrivals-cart-ribbon-detail-col">
                    <div className="newarrivals-cart-ribbon-detail-label">Qty</div>
                    <div className="newarrivals-cart-ribbon-detail-small">{cartItem.quantity}</div>
                  </div>
                  
                  <div className="newarrivals-cart-ribbon-detail-col">
                    <div className="newarrivals-cart-ribbon-detail-label">Total price</div>
                    <div className="newarrivals-cart-ribbon-detail-small">Rs. {cartItem.totalPrice}.00</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="newarrivals-cart-ribbon-right">
              <div className="newarrivals-cart-ribbon-subtotal">
                <div className="newarrivals-cart-ribbon-subtotal-title">Subtotal</div>
                <div className="newarrivals-cart-ribbon-subtotal-price">
                  <span>Rs. {cartItem.totalPrice}.00</span>
                </div>
                <div className="newarrivals-cart-ribbon-shipping">
                  <span>Excl. shipping</span>
                </div>
              </div>
              
              <div className="newarrivals-cart-ribbon-buttons">
                <button className="newarrivals-cart-ribbon-keep-btn" onClick={handleKeepShopping}>
                  Keep Shopping
                </button>
                
                <button className="newarrivals-cart-ribbon-cart-btn" onClick={handleViewCart}>
                  Cart
                </button>
              </div>
            </div>
          </div>
          
          <button className="newarrivals-cart-ribbon-close" onClick={() => setShowRibbon(false)}>
            ×
          </button>
        </div>
      )}

      <div className="new-arrivals-header">
        <button className="new-arrivals-arrow-btn left" onClick={scrollLeft}>
          <i className="bi bi-chevron-left"></i>
        </button>
        <div>
          <p className="new-arrivals-subtitle">Fresh & Delicious</p>
          <h2 className="new-arrivals-title">NEW ARRIVALS</h2>
          <span 
            onClick={() => navigate('/all-products')} 
            style={{
              fontSize: '14px',
              color: '#333',
              cursor: 'pointer',
              textDecoration: 'underline',
              display: 'block',
              marginTop: '10px'
            }}
          >
            View All
          </span>
        </div>
        <button className="new-arrivals-arrow-btn right" onClick={scrollRight}>
          <i className="bi bi-chevron-right"></i>
        </button>
      </div>

      <div className="new-arrivals-carousel">
        <div className="new-arrivals-track" ref={trackRef}>
          {newArrivals.map((item) => (
            <div key={item.id} className="new-arrival-card">
              <img 
                src={item.image} 
                alt={item.name}
                className="new-arrival-image"
                onClick={() => {
                  // Determine category based on item id
                  const category = item.id.startsWith('sweet') ? 'sweets' : 'namkeen';
                  navigate(`/${category}/${item.id}`);
                }}
              />
              <div className="new-arrival-name">{item.name}</div>
              
              <div className="new-arrival-price-container">
                <span className="new-arrival-price-from">from</span>
                <span className="new-arrival-price">
                  ₹{item.options[selectedOptionIndex[item.id]].price}
                </span>
              </div>
              
              <div className="new-arrival-controls">
                <div className="new-arrival-dropdown-container">
                  <div className="new-arrival-dropdown-selected" onClick={() => toggleDropdown(item.id)}>
                    <span>{item.options[selectedOptionIndex[item.id]].grams}</span>
                    <span className="new-arrival-dropdown-arrow">▼</span>
                  </div>
                  
                  {showDropdowns[item.id] && (
                    <div className="new-arrival-dropdown-menu">
                      {item.options.map((option, index) => (
                        <div 
                          key={index}
                          className="new-arrival-dropdown-item"
                          onClick={() => selectOption(item.id, index)}
                        >
                          <span>{option.grams}</span>
                          <span>₹{option.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="new-arrival-quantity-row">
                  <div className="new-arrival-quantity-controls">
                    <button className="new-arrival-quantity-btn" onClick={() => decreaseQuantity(item.id)}>-</button>
                    <span className="new-arrival-quantity-value">{quantities[item.id]}</span>
                    <button className="new-arrival-quantity-btn" onClick={() => increaseQuantity(item.id)}>+</button>
                  </div>
                  
                  <button className="new-arrival-add-btn" onClick={() => handleAddToCart(item)}>
                    ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NewArrivals;
