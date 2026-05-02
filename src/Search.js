import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { productsData } from './Navbar';
import './Search.css';

function Search() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [selectedOptionIndex, setSelectedOptionIndex] = useState({});
  const [showDropdowns, setShowDropdowns] = useState({});
  const [showCartRibbon, setShowCartRibbon] = useState(false);
  const [cartItem, setCartItem] = useState(null);

  const performSearch = () => {
    if (searchQuery.length >= 3) {
      const results = [];
      const addedIds = new Set();
      const query = searchQuery.toLowerCase();
      
      Object.keys(productsData).forEach(categoryKey => {
        const category = productsData[categoryKey];
        
        category.items.forEach(item => {
          if (item.name.toLowerCase().startsWith(query) && !addedIds.has(item.id)) {
            results.push({
              ...item,
              category: categoryKey,
              categoryPath: categoryKey === 'dailyEssentials' ? 'daily-essentials' : categoryKey
            });
            addedIds.add(item.id);
          }
        });
      });
      
      setSearchResults(results);
      
      const initialQuantities = {};
      const initialIndexes = {};
      results.forEach(item => {
        initialQuantities[item.id] = 1;
        initialIndexes[item.id] = 1;
      });
      setQuantities(initialQuantities);
      setSelectedOptionIndex(initialIndexes);
    } else {
      setSearchResults([]);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    if (value.length >= 3) {
      const results = [];
      const addedIds = new Set();
      const query = value.toLowerCase();
      
      Object.keys(productsData).forEach(categoryKey => {
        const category = productsData[categoryKey];
        
        category.items.forEach(item => {
          if (item.name.toLowerCase().startsWith(query) && !addedIds.has(item.id)) {
            results.push({
              ...item,
              category: categoryKey,
              categoryPath: categoryKey === 'dailyEssentials' ? 'daily-essentials' : categoryKey
            });
            addedIds.add(item.id);
          }
        });
      });
      
      setSearchResults(results);
      
      const initialQuantities = {};
      const initialIndexes = {};
      results.forEach(item => {
        initialQuantities[item.id] = 1;
        initialIndexes[item.id] = 1;
      });
      setQuantities(initialQuantities);
      setSelectedOptionIndex(initialIndexes);
    } else {
      setSearchResults([]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      performSearch();
    }
  };

  const increaseQuantity = (itemId) => {
    setQuantities(prev => ({ ...prev, [itemId]: prev[itemId] + 1 }));
  };

  const decreaseQuantity = (itemId) => {
    setQuantities(prev => ({ ...prev, [itemId]: prev[itemId] > 1 ? prev[itemId] - 1 : 1 }));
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
    setShowCartRibbon(true);
  };

  const handleViewCart = () => {
    navigate('/cart');
    setShowCartRibbon(false);
  };

  const handleKeepShopping = () => {
    setShowCartRibbon(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleDropdown = (itemId) => {
    setShowDropdowns(prev => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const selectOption = (itemId, index) => {
    setSelectedOptionIndex(prev => ({ ...prev, [itemId]: index }));
    setShowDropdowns(prev => ({ ...prev, [itemId]: false }));
  };

  return (
    <div>
      {showCartRibbon && cartItem && (
        <div className="search-cart-ribbon">
          <div className="search-cart-ribbon-title">Just added</div>
          
          <div className="search-cart-ribbon-content">
            <div className="search-cart-ribbon-left">
              <div className="search-cart-ribbon-item-row">
                <img src={cartItem.image} alt={cartItem.name} className="search-cart-ribbon-image" />
                
                <div className="search-cart-ribbon-details">
                  <div className="search-cart-ribbon-detail-col">
                    <div className="search-cart-ribbon-detail-label">Item</div>
                    <div className="search-cart-ribbon-detail-value">{cartItem.name}</div>
                    <div className="search-cart-ribbon-detail-small">Size {cartItem.grams}</div>
                  </div>
                  
                  <div className="search-cart-ribbon-detail-col">
                    <div className="search-cart-ribbon-detail-label">Item price</div>
                    <div className="search-cart-ribbon-detail-small">{cartItem.price}</div>
                  </div>
                  
                  <div className="search-cart-ribbon-detail-col">
                    <div className="search-cart-ribbon-detail-label">Qty</div>
                    <div className="search-cart-ribbon-detail-small">{cartItem.quantity}</div>
                  </div>
                  
                  <div className="search-cart-ribbon-detail-col">
                    <div className="search-cart-ribbon-detail-label">Total price</div>
                    <div className="search-cart-ribbon-detail-small">Rs. {cartItem.totalPrice}.00</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="search-cart-ribbon-right">
              <div className="search-cart-ribbon-subtotal">
                <div className="search-cart-ribbon-subtotal-title">Subtotal</div>
                <div className="search-cart-ribbon-subtotal-price">
                  <span>Rs. {cartItem.totalPrice}.00</span>
                </div>
                <div className="search-cart-ribbon-shipping">
                  <span>Excl. shipping</span>
                </div>
              </div>
              
              <div className="search-cart-ribbon-buttons">
                <button className="search-cart-ribbon-keep-btn" onClick={handleKeepShopping}>
                  Keep Shopping
                </button>
                
                <button className="search-cart-ribbon-cart-btn" onClick={handleViewCart}>
                  Cart
                </button>
              </div>
            </div>
          </div>
          
          <button className="search-cart-ribbon-close" onClick={() => setShowCartRibbon(false)}>
            ×
          </button>
        </div>
      )}

    <div className="search-page">
      <div className="search-container">
        <h1 className="search-title">Search Products</h1>
        
        <div className="search-input-wrapper">
          <div className="search-input-container">
            <input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className="search-input"
            />
            <button className="search-icon-btn" onClick={performSearch}>
              <i className="bi bi-search"></i>
            </button>
          </div>
          <button className="search-close-btn" onClick={() => navigate('/')}>
            ×
          </button>
        </div>

        {searchQuery.length >= 3 && searchResults.length === 0 && (
          <div className="search-not-found">Product not found</div>
        )}

        {searchResults.length > 0 && (
          <div className="search-results-grid">
            {searchResults.map(item => (
              <div key={item.id} className="search-product-card">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  onClick={() => navigate(`/${item.categoryPath}/${item.id}`)}
                  className="search-product-image"
                />
                <div className="search-product-name">{item.name}</div>
                
                <div className="search-product-price-container">
                  <span className="search-product-price-from">from</span>
                  <span className="search-product-price">
                    ₹{item.options[selectedOptionIndex[item.id] || 0].price}
                  </span>
                </div>
                
                <div className="search-product-controls">
                  <div className="search-dropdown-container">
                    <div className="search-dropdown-selected" onClick={() => toggleDropdown(item.id)}>
                      <span>{item.options[selectedOptionIndex[item.id] || 0].grams}</span>
                      <span className="search-dropdown-arrow">▼</span>
                    </div>
                    
                    {showDropdowns[item.id] && (
                      <div className="search-dropdown-menu">
                        {item.options.map((option, index) => (
                          <div 
                            key={index}
                            className="search-dropdown-item"
                            onClick={() => selectOption(item.id, index)}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
                          >
                            <span>{option.grams}</span>
                            <span>₹{option.price}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="search-quantity-row">
                    <div className="search-quantity-controls">
                      <button className="search-quantity-btn" onClick={() => decreaseQuantity(item.id)}>-</button>
                      <span className="search-quantity-value">{quantities[item.id]}</span>
                      <button className="search-quantity-btn" onClick={() => increaseQuantity(item.id)}>+</button>
                    </div>
                    
                    <button className="search-add-to-cart-btn" onClick={() => handleAddToCart(item)}>
                      ADD TO CART
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </div>
  );
}

export default Search;