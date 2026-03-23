import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import sweet1 from '../sweet1.webp';
import sweet2 from '../sweet2.webp';
import sweet3 from '../sweet3.webp';
import sweet4 from '../sweet4.webp';

function Sweets() {
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState({
    sweet1: 1,
    sweet2: 1,
    sweet3: 1,
    sweet4: 1
  });

  const [showCartRibbon, setShowCartRibbon] = useState(false);
  const [cartItem, setCartItem] = useState(null);

  const sweets = [
    { id: 'sweet1', name: 'Kaju Katli', image: sweet1, price: '₹450', grams: '500g' },
    { id: 'sweet2', name: 'Gulab Jamun', image: sweet2, price: '₹350', grams: '500g' },
    { id: 'sweet3', name: 'Rasgulla', image: sweet3, price: '₹300', grams: '500g' },
    { id: 'sweet4', name: 'Motichoor Laddu', image: sweet4, price: '₹400', grams: '500g' }
  ];

  const increaseQuantity = (sweetId) => {
    setQuantities(prev => ({
      ...prev,
      [sweetId]: prev[sweetId] + 1
    }));
  };

  const decreaseQuantity = (sweetId) => {
    setQuantities(prev => ({
      ...prev,
      [sweetId]: Math.max(1, prev[sweetId] - 1)
    }));
  };

  const handleAddToCart = (sweet) => {
    const itemWithQuantity = {
      ...sweet,
      quantity: quantities[sweet.id],
      totalPrice: parseInt(sweet.price.replace('₹', '')) * quantities[sweet.id]
    };
    setCartItem(itemWithQuantity);
    setShowCartRibbon(true);
  };

  const handleViewCart = () => {
    navigate('/cart', { state: { cartItem } });
    setShowCartRibbon(false);
  };

  const handleKeepShopping = () => {
    setShowCartRibbon(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerStyle = {
    padding: '50px',
    textAlign: 'center'
  };

  const headingStyle = {
    fontSize: '36px',
    marginBottom: '40px',
    color: '#333'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const cardStyle = {
    background: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    padding: '15px',
    textAlign: 'center',
    border: '1px solid #f0f0f0'
  };

  const imageStyle = {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    borderRadius: '6px',
    marginBottom: '12px'
  };

  const nameStyle = {
    fontSize: '16px',
    fontWeight: '500',
    marginBottom: '8px',
    color: '#333',
    lineHeight: '1.3'
  };

  const priceStyle = {
    fontSize: '14px',
    color: '#666',
    marginBottom: '12px'
  };

  const fromTextStyle = {
    fontSize: '12px',
    color: '#999',
    marginRight: '4px'
  };

  const priceValueStyle = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333'
  };

  const optionsStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '12px'
  };

  const gramsBoxStyle = {
    border: '1px solid #ddd',
    borderRadius: '4px',
    padding: '6px 12px',
    fontSize: '14px',
    color: '#333',
    backgroundColor: '#f9f9f9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    cursor: 'pointer',
    position: 'relative'
  };

  const arrowStyle = {
    fontSize: '12px',
    color: '#666',
    marginLeft: '8px'
  };

  const quantitySectionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const quantityContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid #ddd',
    borderRadius: '4px',
    overflow: 'hidden'
  };

  const buttonStyle = {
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
  };

  const quantityStyle = {
    fontSize: '14px',
    fontWeight: 'normal',
    minWidth: '30px',
    textAlign: 'center',
    color: '#333',
    padding: '0 8px'
  };

  const addToCartStyle = {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '8px 16px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    textTransform: 'uppercase'
  };

  const cartRibbonStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '25vh',
    backgroundColor: 'white',
    border: '1px solid #dee2e6',
    borderTop: 'none',
    padding: '20px',
    zIndex: 1000,
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    display: 'flex',
    flexDirection: 'column'
  };

  const cartHeaderStyle = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#28a745',
    marginBottom: '15px',
    textAlign: 'center'
  };

  const cartContentStyle = {
    display: 'flex',
    gap: '20px',
    flex: 1
  };

  const cartLeftStyle = {
    flex: 1
  };

  const cartRightStyle = {
    width: '250px',
    borderLeft: '1px solid #eee',
    paddingLeft: '20px'
  };

  const cartItemStyle = {
    display: 'flex',
    gap: '15px',
    alignItems: 'flex-start'
  };

  const cartImageStyle = {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '6px',
    border: '1px solid #ddd'
  };

  const cartItemDetailsStyle = {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
    flex: 1
  };

  const cartInfoColumnStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '4px'
  };

  const cartItemNameStyle = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '8px'
  };

  const cartInfoRowStyle = {
    fontSize: '12px',
    color: '#666'
  };

  const cartSummaryStyle = {
    backgroundColor: '#f8f9fa',
    padding: '15px',
    borderRadius: '6px',
    marginBottom: '15px'
  };

  const cartSummaryTitleStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '10px'
  };

  const cartSummaryRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '6px',
    fontSize: '13px'
  };

  const cartTotalRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    paddingTop: '8px',
    borderTop: '1px solid #ddd',
    fontSize: '14px',
    fontWeight: '600',
    color: '#333'
  };

  const cartActionsStyle = {
    display: 'flex',
    flexDirection: 'row',
    gap: '12px',
    justifyContent: 'center'
  };

  const keepShoppingButtonStyle = {
    flex: 1,
    padding: '8px 16px',
    backgroundColor: 'transparent',
    color: '#666',
    border: '2px solid #ddd',
    borderRadius: '4px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    textTransform: 'uppercase'
  };

  const viewCartButtonStyle = {
    flex: 1,
    padding: '8px 16px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    textTransform: 'uppercase'
  };

  const cartCloseStyle = {
    position: 'absolute',
    top: '15px',
    right: '15px',
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    color: '#666',
    padding: '5px'
  };

  return (
    <div>
      {showCartRibbon && cartItem && (
        <div style={cartRibbonStyle}>
          <div style={cartHeaderStyle}>Just added</div>
          
          <div style={cartContentStyle}>
            <div style={cartLeftStyle}>
              <div style={cartItemStyle}>
                <img src={cartItem.image} alt={cartItem.name} style={cartImageStyle} />
                
                <div style={cartItemDetailsStyle}>
                  <div style={cartInfoColumnStyle}>
                    <div style={cartItemNameStyle}>Item</div>
                    <div style={cartItemNameStyle}>{cartItem.name}</div>
                    <div style={cartInfoRowStyle}>Size {cartItem.grams}</div>
                  </div>
                  
                  <div style={cartInfoColumnStyle}>
                    <div style={cartItemNameStyle}>Item price</div>
                    <div style={cartInfoRowStyle}>{cartItem.price}</div>
                  </div>
                  
                  <div style={cartInfoColumnStyle}>
                    <div style={cartItemNameStyle}>Qty</div>
                    <div style={cartInfoRowStyle}>{cartItem.quantity}</div>
                  </div>
                  
                  <div style={cartInfoColumnStyle}>
                    <div style={cartItemNameStyle}>Total price</div>
                    <div style={cartInfoRowStyle}>Rs. {cartItem.totalPrice}.00</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={cartRightStyle}>
              <div style={cartSummaryStyle}>
                <div style={cartSummaryTitleStyle}>Subtotal</div>
                <div style={cartTotalRowStyle}>
                  <span>Rs. {cartItem.totalPrice}.00</span>
                </div>
                <div style={cartSummaryRowStyle}>
                  <span>Excl. shipping</span>
                </div>
              </div>
              
              <div style={cartActionsStyle}>
                <button 
                  style={keepShoppingButtonStyle}
                  onClick={handleKeepShopping}
                >
                  Keep Shopping
                </button>
                
                <button 
                  style={viewCartButtonStyle}
                  onClick={handleViewCart}
                >
                  Cart
                </button>
              </div>
            </div>
          </div>
          
          <button 
            style={cartCloseStyle}
            onClick={() => setShowCartRibbon(false)}
          >
            ×
          </button>
        </div>
      )}
      
      <div style={containerStyle}>
      <h1 style={headingStyle}>Sweets</h1>
      
      <div style={gridStyle}>
        {sweets.map(sweet => (
          <div key={sweet.id} style={cardStyle}>
            <img src={sweet.image} alt={sweet.name} style={imageStyle} />
            <div style={nameStyle}>{sweet.name}</div>
            
            <div style={priceStyle}>
              <span style={fromTextStyle}>from</span>
              <span style={priceValueStyle}>{sweet.price}</span>
            </div>
            
            <div style={optionsStyle}>
              <div style={gramsBoxStyle}>
                <span>{sweet.grams}</span>
                <span style={arrowStyle}>▼</span>
              </div>
              
              <div style={quantitySectionStyle}>
                <div style={quantityContainerStyle}>
                  <button 
                    onClick={() => decreaseQuantity(sweet.id)} 
                    style={buttonStyle}
                  >
                    -
                  </button>
                  
                  <span style={quantityStyle}>
                    {quantities[sweet.id]}
                  </span>
                  
                  <button 
                    onClick={() => increaseQuantity(sweet.id)} 
                    style={buttonStyle}
                  >
                    +
                  </button>
                </div>
                
                <button 
                  style={addToCartStyle}
                  onClick={() => handleAddToCart(sweet)}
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

export default Sweets;