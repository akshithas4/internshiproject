import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useCart } from './CartContext';
import { productsData } from './Navbar';
import Footer from './Footer';
import './ProductDetail.css';
import './CartRibbon.css';

function ProductDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  const { productId } = useParams();
  const { addToCart } = useCart();
  
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [zipcode, setZipcode] = useState('');
  const [deliveryChecked, setDeliveryChecked] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showCartRibbon, setShowCartRibbon] = useState(false);
  const [cartItem, setCartItem] = useState(null);
  
  const category = location.pathname.split('/')[1];
  let categoryKey = category;
  if (category === 'daily-essentials') {
    categoryKey = 'dailyEssentials';
  } else {
    categoryKey = category.replace('-', '');
  }
  const categoryData = productsData[categoryKey];
  
  if (!categoryData) {
    return <div>Category not found</div>;
  }
  
  const product = categoryData.items.find(item => item.id === productId);
  
  const productImages = product.images || [product.image, product.image];

  const handleAddToCart = () => {
    const selectedOption = product.options[selectedOptionIndex];
    const itemWithQuantity = {
      ...product,
      grams: selectedOption.grams,
      price: '₹' + selectedOption.price,
      quantity: quantity,
      totalPrice: selectedOption.price * quantity
    };
    addToCart(itemWithQuantity);
    setCartItem(itemWithQuantity);
    setShowCartRibbon(true);
  };

  const handleCheckDelivery = () => {
    if (zipcode.trim()) {
      setDeliveryChecked(true);
    }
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
      
      <div className="product-detail-container">
      <button className="product-detail-back-btn" onClick={() => navigate('/' + category)}>
        ← Back to {categoryData.title}
      </button>

      <div className="product-detail-content">
        <div className="product-detail-images">
          <div className="product-detail-thumbnails">
            {productImages.map((img, index) => (
              <img 
                key={index}
                src={img} 
                alt={product.name}
                onClick={() => setSelectedImageIndex(index)}
                className={`product-detail-thumbnail ${selectedImageIndex === index ? 'product-detail-thumbnail-selected' : ''}`}
              />
            ))}
          </div>
          <img 
            src={productImages[selectedImageIndex]} 
            alt={product.name}
            onClick={() => {
              const selectedOption = product.options[selectedOptionIndex];
              const itemWithQuantity = {
                ...product,
                grams: selectedOption.grams,
                price: '₹' + selectedOption.price,
                quantity: quantity,
                totalPrice: selectedOption.price * quantity
              };
              addToCart(itemWithQuantity);
              navigate('/cart');
            }}
            className="product-detail-main-image"
          />
        </div>

        <div className="product-detail-info">
          <h1 className="product-detail-title">{product.name}</h1>
          
          <div className="product-detail-price">
            Rs. {product.options[selectedOptionIndex].price}.00
          </div>
          
          <div className="product-detail-divider"></div>

          <div className="product-detail-section">
            <div className="product-detail-label">Size</div>
            <div className="product-detail-size-options">
              {product.options.map((option, index) => (
                <div 
                  key={index}
                  onClick={() => setSelectedOptionIndex(index)}
                  className={`product-detail-size-box ${selectedOptionIndex === index ? 'product-detail-size-box-selected' : ''}`}
                >
                  {option.grams}
                </div>
              ))}
            </div>
          </div>

          <div className="product-detail-section">
            <div className="product-detail-label">Quantity</div>
            <div className="product-detail-quantity-controls">
              <button className="product-detail-quantity-btn" onClick={() => quantity > 1 && setQuantity(quantity - 1)}>
                -
              </button>
              <span className="product-detail-quantity-value">{quantity}</span>
              <button className="product-detail-quantity-btn" onClick={() => setQuantity(quantity + 1)}>
                +
              </button>
            </div>
          </div>

          <button className="product-detail-add-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>

          <div className="product-detail-delivery">
            <div className="product-detail-delivery-title">Check Delivery</div>
            <div className="product-detail-delivery-subtitle">Enter your zipcode</div>
            <div className="product-detail-delivery-input-row">
              <input 
                type="text" 
                placeholder="Enter zipcode"
                value={zipcode}
                onChange={(e) => setZipcode(e.target.value)}
                className="product-detail-delivery-input"
              />
              <button className="product-detail-delivery-btn" onClick={handleCheckDelivery}>
                Check
              </button>
            </div>
            {deliveryChecked && (
              <div className="product-detail-delivery-message">
                ✓ Delivery available to {zipcode}
              </div>
            )}
          </div>

          <div className="product-detail-description">
            <p className="product-detail-description-text">
              The secret to the perfect {product.name} isn't in the complexity of the recipe, but in the skill it takes our chefs to churn out this exotic delicacy from the most basic of kitchen ingredients. Made with the finest quality of milk khoya/khova, our {product.name} makes the perfect gift for that special someone whose presence both sweetens and enriches your life!
            </p>
            
            <div className="product-detail-info-item">
              <strong>Ingredients:</strong> Milk, Sugar, Ghee.
            </div>
            
            <div className="product-detail-info-item">
              <strong>Shelf Life:</strong> 5 Days
            </div>
            
            <div className="product-detail-info-item">
              <strong>Pieces (1 Kg):</strong> 26 Approx.
            </div>
            
            <div className="product-detail-info-item">
              <strong>USA/Canada Shipping:</strong> Yes
            </div>
          </div>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  );
}

export default ProductDetail;