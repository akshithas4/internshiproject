import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useCart } from './CartContext';
import { productsData } from './Navbar';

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
  
  const category = location.pathname.split('/')[1];
  const categoryKey = category.replace('-', '');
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
    alert('Added to cart!');
  };

  const handleCheckDelivery = () => {
    if (zipcode.trim()) {
      setDeliveryChecked(true);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
      <button 
        onClick={() => navigate('/' + category)}
        style={{
          padding: '8px 16px',
          marginBottom: '20px',
          backgroundColor: '#f0f0f0',
          border: '1px solid #ddd',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        ← Back to {categoryData.title}
      </button>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '300px', display: 'flex', gap: '15px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {productImages.map((img, index) => (
              <img 
                key={index}
                src={img} 
                alt={product.name}
                onClick={() => setSelectedImageIndex(index)}
                style={{
                  width: '80px',
                  height: '80px',
                  objectFit: 'contain',
                  borderRadius: '4px',
                  border: selectedImageIndex === index ? '2px solid #333' : '1px solid #e0e0e0',
                  cursor: 'pointer'
                }}
              />
            ))}
          </div>
          <img 
            src={productImages[selectedImageIndex]} 
            alt={product.name}
            style={{
              width: '100%',
              maxWidth: '500px',
              height: 'auto',
              objectFit: 'contain',
              borderRadius: '8px',
              border: '1px solid #e0e0e0'
            }}
          />
        </div>

        <div style={{ flex: '1', minWidth: '300px' }}>
          <h1 style={{ fontSize: '32px', marginBottom: '10px', color: '#333' }}>
            {product.name}
          </h1>
          
          <div style={{ fontSize: '24px', fontWeight: '400', color: '#333', marginBottom: '10px' }}>
            Rs. {product.options[selectedOptionIndex].price}.00
          </div>
          
          <div style={{ height: '1px', backgroundColor: '#ddd', marginBottom: '20px' }}></div>

          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Size</div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {product.options.map((option, index) => (
                <div 
                  key={index}
                  onClick={() => setSelectedOptionIndex(index)}
                  style={{
                    padding: '10px 15px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    backgroundColor: 'white',
                    textAlign: 'center',
                    minWidth: '100px'
                  }}
                >
                  {option.grams}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Quantity</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button 
                onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid #ddd',
                  backgroundColor: 'white',
                  cursor: 'pointer',
                  fontSize: '18px',
                  borderRadius: '4px'
                }}
              >
                -
              </button>
              <span style={{ fontSize: '18px', fontWeight: '600', minWidth: '40px', textAlign: 'center' }}>
                {quantity}
              </span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid #ddd',
                  backgroundColor: 'white',
                  cursor: 'pointer',
                  fontSize: '18px',
                  borderRadius: '4px'
                }}
              >
                +
              </button>
            </div>
          </div>

          <button 
            onClick={handleAddToCart}
            style={{
              width: '100%',
              padding: '15px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              textTransform: 'uppercase',
              marginBottom: '20px'
            }}
          >
            Add to Cart
          </button>

          <div style={{
            padding: '15px',
            backgroundColor: '#f8f9fa',
            border: '1px solid #e0e0e0',
            borderRadius: '6px',
            marginBottom: '20px'
          }}>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px' }}>
              Check Delivery
            </div>
            <div style={{ fontSize: '12px', marginBottom: '10px' }}>
              Enter your zipcode
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input 
                type="text" 
                placeholder="Enter zipcode"
                value={zipcode}
                onChange={(e) => setZipcode(e.target.value)}
                style={{
                  flex: 1,
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              />
              <button 
                onClick={handleCheckDelivery}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Check
              </button>
            </div>
            {deliveryChecked && (
              <div style={{ marginTop: '10px', fontSize: '12px', color: '#28a745' }}>
                ✓ Delivery available to {zipcode}
              </div>
            )}
          </div>

          <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '20px' }}>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#666', marginBottom: '15px' }}>
              The secret to the perfect {product.name} isn't in the complexity of the recipe, but in the skill it takes our chefs to churn out this exotic delicacy from the most basic of kitchen ingredients. Made with the finest quality of milk khoya/khova, our {product.name} makes the perfect gift for that special someone whose presence both sweetens and enriches your life!
            </p>
            
            <div style={{ fontSize: '14px', marginBottom: '8px' }}>
              <strong>Ingredients:</strong> Milk, Sugar, Ghee.
            </div>
            
            <div style={{ fontSize: '14px', marginBottom: '8px' }}>
              <strong>Shelf Life:</strong> 5 Days
            </div>
            
            <div style={{ fontSize: '14px', marginBottom: '8px' }}>
              <strong>Pieces (1 Kg):</strong> 26 Approx.
            </div>
            
            <div style={{ fontSize: '14px', marginBottom: '8px' }}>
              <strong>USA/Canada Shipping:</strong> Yes
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;