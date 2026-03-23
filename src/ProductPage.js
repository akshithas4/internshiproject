import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from './CartContext';
import { productsData } from './Navbar';

function ProductPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();
  
  const categoryKey = location.pathname.replace('/', '').replace('-', '');
  const categoryData = productsData[categoryKey];
  
  const [quantities, setQuantities] = useState({});
  const [showCartRibbon, setShowCartRibbon] = useState(false);
  const [cartItem, setCartItem] = useState(null);
  const [showDropdowns, setShowDropdowns] = useState({});
  const [selectedOptionIndex, setSelectedOptionIndex] = useState({});
  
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
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryKey]);
  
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
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          height: 'auto',
          minHeight: '200px',
          maxHeight: '40vh',
          backgroundColor: 'white', 
          border: '1px solid #dee2e6',
          borderTop: 'none',
          padding: '15px', 
          zIndex: 1000,
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'auto'
        }}>
          <div style={{ 
            fontSize: '16px', 
            fontWeight: '600', 
            color: '#28a745', 
            marginBottom: '10px',
            textAlign: 'center'
          }}>
            Just added
          </div>
          
          <div style={{ display: 'flex', gap: '15px', flex: 1 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <img 
                  src={cartItem.image} 
                  alt={cartItem.name} 
                  style={{ 
                    width: '60px', 
                    height: '60px', 
                    objectFit: 'cover', 
                    borderRadius: '6px',
                    border: '1px solid #ddd'
                  }} 
                />
                
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flex: 1 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '2px', minWidth: '60px' }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '4px' }}>Item</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#333' }}>{cartItem.name}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>Size {cartItem.grams}</div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '2px', minWidth: '60px' }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '4px' }}>Item price</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>{cartItem.price}</div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '2px', minWidth: '60px' }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '4px' }}>Qty</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>{cartItem.quantity}</div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '2px', minWidth: '60px' }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '4px' }}>Total price</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>Rs. {cartItem.totalPrice}.00</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ width: '200px', borderLeft: '1px solid #eee', paddingLeft: '15px' }}>
              <div style={{ 
                backgroundColor: '#f8f9fa', 
                padding: '10px', 
                borderRadius: '6px', 
                marginBottom: '10px'
              }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>Subtotal</div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  paddingTop: '6px',
                  borderTop: '1px solid #ddd',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#333'
                }}>
                  <span>Rs. {cartItem.totalPrice}.00</span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginBottom: '4px',
                  fontSize: '12px'
                }}>
                  <span>Excl. shipping</span>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                <button 
                  style={{ 
                    flex: 1,
                    padding: '6px 12px',
                    backgroundColor: 'transparent',
                    color: '#666',
                    border: '2px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    textTransform: 'uppercase'
                  }}
                  onClick={handleKeepShopping}
                >
                  Keep Shopping
                </button>
                
                <button 
                  style={{ 
                    flex: 1,
                    padding: '6px 12px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    textTransform: 'uppercase'
                  }}
                  onClick={handleViewCart}
                >
                  Cart
                </button>
              </div>
            </div>
          </div>
          
          <button 
            style={{ 
              position: 'absolute',
              top: '15px',
              right: '15px',
              background: 'none',
              border: 'none',
              fontSize: '20px',
              cursor: 'pointer',
              color: '#666',
              padding: '5px'
            }}
            onClick={() => setShowCartRibbon(false)}
          >
            ×
          </button>
        </div>
      )}
      
      <div style={{ 
        padding: '20px', 
        textAlign: 'center', 
        minHeight: '100vh', 
        paddingTop: '120px'
      }}>
        <h1 style={{ fontSize: '36px', marginBottom: '30px', color: '#333' }}>{categoryData.title}</h1>
        
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          maxWidth: '1200px',
          margin: '0 auto',
          justifyItems: 'center',
          padding: '0 10px'
        }}>
          {categoryData.items.map(item => (
            <div key={item.id} style={{ 
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              padding: '15px',
              textAlign: 'center',
              border: '1px solid #f0f0f0',
              width: '100%',
              maxWidth: '280px',
              minWidth: '250px'
            }}>
              <img 
                src={item.image} 
                alt={item.name} 
                onClick={() => navigate(`/${location.pathname.replace('/', '')}/${item.id}`)}
                style={{ 
                  width: '100%',
                  height: 'auto',
                  maxHeight: '200px',
                  minHeight: '150px',
                  objectFit: 'contain',
                  borderRadius: '6px',
                  marginBottom: '12px',
                  backgroundColor: '#f9f9f9',
                  cursor: 'pointer'
                }} 
              />
              <div style={{ 
                fontSize: '16px', 
                fontWeight: '500', 
                marginBottom: '8px', 
                color: '#333'
              }}>
                {item.name}
              </div>
              
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', color: '#999', marginRight: '4px' }}>from</span>
                <span style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>
                  ₹{item.options[selectedOptionIndex[item.id] || 0].price}
                </span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
                <div style={{ position: 'relative' }}>
                  <div 
                    style={{ 
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      padding: '6px 12px',
                      fontSize: '14px',
                      color: '#333',
                      backgroundColor: '#f9f9f9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer'
                    }}
                    onClick={() => toggleDropdown(item.id)}
                  >
                    <span>{item.options[selectedOptionIndex[item.id] || 0].grams}</span>
                    <span style={{ fontSize: '12px', color: '#666', marginLeft: '8px' }}>▼</span>
                  </div>
                  
                  {showDropdowns[item.id] && (
                    <div style={{ 
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      right: 0,
                      backgroundColor: 'white',
                      border: '1px solid #ddd',
                      borderTop: 'none',
                      borderRadius: '0 0 4px 4px',
                      zIndex: 10,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}>
                      {item.options.map((option, index) => (
                        <div 
                          key={index}
                          style={{ 
                            padding: '8px 12px',
                            cursor: 'pointer',
                            borderBottom: '1px solid #f0f0f0',
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '14px'
                          }}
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
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <button 
                      onClick={() => decreaseQuantity(item.id)} 
                      style={{ 
                        width: '30px',
                        height: '30px',
                        border: 'none',
                        background: 'transparent',
                        fontSize: '16px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#666'
                      }}
                    >
                      -
                    </button>
                    
                    <span style={{ 
                      fontSize: '14px',
                      fontWeight: 'normal',
                      minWidth: '30px',
                      textAlign: 'center',
                      color: '#333',
                      padding: '0 8px'
                    }}>
                      {quantities[item.id]}
                    </span>
                    
                    <button 
                      onClick={() => increaseQuantity(item.id)} 
                      style={{ 
                        width: '30px',
                        height: '30px',
                        border: 'none',
                        background: 'transparent',
                        fontSize: '16px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#666'
                      }}
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    style={{ 
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      padding: '8px 16px',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      textTransform: 'uppercase'
                    }}
                    onClick={() => handleAddToCart(item)}
                  >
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

export default ProductPage;