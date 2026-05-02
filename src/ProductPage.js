import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from './CartContext';
import { productsData } from './Navbar';
import Footer from './Footer';
import './ProductPage.css';
import './CartRibbon.css';

function ProductPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();
  
  const getCategoryKey = (pathname) => {
    const path = pathname.replace('/', '');
    if (path === 'daily-essentials') {
      return 'dailyEssentials';
    }
    return path.replace('-', '');
  };
  
  const categoryKey = getCategoryKey(location.pathname);
  const categoryData = productsData[categoryKey];
  
  const [quantities, setQuantities] = useState({});
  const [showCartRibbon, setShowCartRibbon] = useState(false);
  const [cartItem, setCartItem] = useState(null);
  const [showDropdowns, setShowDropdowns] = useState({});
  const [selectedOptionIndex, setSelectedOptionIndex] = useState({});
  const [sortBy, setSortBy] = useState('featured');
  const [sortedItems, setSortedItems] = useState([]);
  
  useEffect(() => {
    if (categoryData && categoryData.items) {
      const initialQuantities = {};
      const initialIndexes = {};
      categoryData.items.forEach(item => {
        initialQuantities[item.id] = 1;
        initialIndexes[item.id] = 1;
      });
      setQuantities(initialQuantities);
      setSelectedOptionIndex(initialIndexes);
      setSortedItems(categoryData.items);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryKey]);

  useEffect(() => {
    if (categoryData && categoryData.items) {
      let sorted = [...categoryData.items];
      if (sortBy === 'priceLowToHigh') {
        sorted.sort((a, b) => a.options[0].price - b.options[0].price);
      } else if (sortBy === 'priceHighToLow') {
        sorted.sort((a, b) => b.options[0].price - a.options[0].price);
      }
      setSortedItems(sorted);
    }
  }, [sortBy, categoryData]);
  
  if (!categoryData) {
    return <div>Category not found</div>;
  }

  if (Object.keys(quantities).length === 0 || Object.keys(selectedOptionIndex).length === 0) {
    return <div>Loading...</div>;
  }

  const increaseQuantity = (itemId) => {
    const newQuantities = { ...quantities };
    newQuantities[itemId] = newQuantities[itemId] + 1;
    setQuantities(newQuantities);
  };

  const decreaseQuantity = (itemId) => {
    const newQuantities = { ...quantities };
    if (newQuantities[itemId] > 1) {
      newQuantities[itemId] = newQuantities[itemId] - 1;
    }
    setQuantities(newQuantities);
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

  const toggleDropdown = (itemId) => {
    const newDropdowns = { ...showDropdowns };
    newDropdowns[itemId] = !newDropdowns[itemId];
    setShowDropdowns(newDropdowns);
  };

  const selectOption = (itemId, index) => {
    const newIndex = { ...selectedOptionIndex };
    newIndex[itemId] = index;
    setSelectedOptionIndex(newIndex);
    
    const newDropdowns = { ...showDropdowns };
    newDropdowns[itemId] = false;
    setShowDropdowns(newDropdowns);
  };

  const handleViewCart = () => {
    navigate('/cart');
    setShowCartRibbon(false);
  };

  const handleKeepShopping = () => {
    setShowCartRibbon(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {showCartRibbon && cartItem && (
        <div className="product-cart-ribbon">
          <div className="product-cart-ribbon-title">Just added</div>
          
          <div className="product-cart-ribbon-content">
            <div className="product-cart-ribbon-left">
              <div className="product-cart-ribbon-item-row">
                <img src={cartItem.image} alt={cartItem.name} className="product-cart-ribbon-image" />
                
                <div className="product-cart-ribbon-details">
                  <div className="product-cart-ribbon-detail-col">
                    <div className="product-cart-ribbon-detail-label">Item</div>
                    <div className="product-cart-ribbon-detail-value">{cartItem.name}</div>
                    <div className="product-cart-ribbon-detail-small">Size {cartItem.grams}</div>
                  </div>
                  
                  <div className="product-cart-ribbon-detail-col">
                    <div className="product-cart-ribbon-detail-label">Item price</div>
                    <div className="product-cart-ribbon-detail-small">{cartItem.price}</div>
                  </div>
                  
                  <div className="product-cart-ribbon-detail-col">
                    <div className="product-cart-ribbon-detail-label">Qty</div>
                    <div className="product-cart-ribbon-detail-small">{cartItem.quantity}</div>
                  </div>
                  
                  <div className="product-cart-ribbon-detail-col">
                    <div className="product-cart-ribbon-detail-label">Total price</div>
                    <div className="product-cart-ribbon-detail-small">Rs. {cartItem.totalPrice}.00</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="product-cart-ribbon-right">
              <div className="product-cart-ribbon-subtotal">
                <div className="product-cart-ribbon-subtotal-title">Subtotal</div>
                <div className="product-cart-ribbon-subtotal-price">
                  <span>Rs. {cartItem.totalPrice}.00</span>
                </div>
                <div className="product-cart-ribbon-shipping">
                  <span>Excl. shipping</span>
                </div>
              </div>
              
              <div className="product-cart-ribbon-buttons">
                <button className="product-cart-ribbon-keep-btn" onClick={handleKeepShopping}>
                  Keep Shopping
                </button>
                
                <button className="product-cart-ribbon-cart-btn" onClick={handleViewCart}>
                  Cart
                </button>
              </div>
            </div>
          </div>
          
          <button className="product-cart-ribbon-close" onClick={() => setShowCartRibbon(false)}>
            ×
          </button>
        </div>
      )}
      
      <div className="product-page">
        <h1 className="product-page-title">{categoryData.title}</h1>
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600' }}>Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px',
                cursor: 'pointer',
                backgroundColor: 'white'
              }}
            >
              <option value="featured">Featured</option>
              <option value="priceLowToHigh">Price: Low to High</option>
              <option value="priceHighToLow">Price: High to Low</option>
            </select>
          </div>
        </div>
        
        <div className="product-grid">
          {sortedItems.map(item => (
            <div key={item.id} className="product-card">
              <img 
                src={item.image} 
                alt={item.name} 
                onClick={() => navigate(`/${location.pathname.replace('/', '')}/${item.id}`)}
                className="product-card-image"
              />
              <div className="product-card-name">{item.name}</div>
              
              <div className="product-card-price-container">
                <span className="product-card-price-from">from</span>
                <span className="product-card-price">
                  ₹{item.options[selectedOptionIndex[item.id] || 0].price}
                </span>
              </div>
              
              <div className="product-card-controls">
                <div className="product-dropdown-container">
                  <div className="product-dropdown-selected" onClick={() => toggleDropdown(item.id)}>
                    <span>{item.options[selectedOptionIndex[item.id] || 0].grams}</span>
                    <span className="product-dropdown-arrow">▼</span>
                  </div>
                  
                  {showDropdowns[item.id] && (
                    <div className="product-dropdown-menu">
                      {item.options.map((option, index) => (
                        <div 
                          key={index}
                          className="product-dropdown-item"
                          onClick={() => selectOption(item.id, index)}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#f8f9fa';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = 'white';
                          }}
                        >
                          <span>{option.grams}</span>
                          <span>₹{option.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="product-quantity-row">
                  <div className="product-quantity-controls">
                    <button className="product-quantity-btn" onClick={() => decreaseQuantity(item.id)}>-</button>
                    <span className="product-quantity-value">{quantities[item.id]}</span>
                    <button className="product-quantity-btn" onClick={() => increaseQuantity(item.id)}>+</button>
                  </div>
                  
                  <button className="product-add-to-cart-btn" onClick={() => handleAddToCart(item)}>
                    ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ProductPage;