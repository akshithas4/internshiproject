import React, { useState } from 'react';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice } = useCart();
  const navigate = useNavigate();
  const [zipcode, setZipcode] = useState('');
  const [deliveryChecked, setDeliveryChecked] = useState(false);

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

  if (cartItems.length === 0) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <h1 style={{ fontSize: '32px', textAlign: 'center', marginBottom: '30px' }}>Shopping Cart</h1>
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <p>Your cart is currently empty.</p>
          <button 
            style={{ 
              padding: '12px 24px', 
              backgroundColor: '#007bff', 
              color: 'white', 
              border: 'none', 
              borderRadius: '6px',
              cursor: 'pointer'
            }}
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ fontSize: '32px', textAlign: 'center', marginBottom: '30px' }}>Shopping Cart</h1>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
        <thead>
          <tr>
            <th style={{ 
              backgroundColor: '#f8f9fa', 
              padding: '15px', 
              textAlign: 'left', 
              fontWeight: '600',
              borderBottom: '2px solid #dee2e6'
            }}>
              Product
            </th>
            <th style={{ 
              backgroundColor: '#f8f9fa', 
              padding: '15px', 
              textAlign: 'right', 
              fontWeight: '600',
              borderBottom: '2px solid #dee2e6'
            }}>
              Price
            </th>
            <th style={{ 
              backgroundColor: '#f8f9fa', 
              padding: '15px', 
              textAlign: 'right', 
              fontWeight: '600',
              borderBottom: '2px solid #dee2e6'
            }}>
              Quantity
            </th>
            <th style={{ 
              backgroundColor: '#f8f9fa', 
              padding: '15px', 
              textAlign: 'right', 
              fontWeight: '600',
              borderBottom: '2px solid #dee2e6'
            }}>
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item, index) => (
            <tr key={item.id + '-' + item.grams + '-' + index}>
              <td style={{ padding: '20px 15px', borderBottom: '1px solid #f0f0f0' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    style={{ 
                      width: '80px', 
                      height: '80px', 
                      objectFit: 'cover', 
                      borderRadius: '6px',
                      marginRight: '15px'
                    }} 
                  />
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '5px' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: '14px', color: '#666' }}>
                      Size: {item.grams}
                    </div>
                  </div>
                </div>
              </td>
              <td style={{ padding: '20px 15px', borderBottom: '1px solid #f0f0f0', textAlign: 'right' }}>
                <div style={{ fontSize: '16px', fontWeight: '600' }}>{item.price}</div>
              </td>
              <td style={{ padding: '20px 15px', borderBottom: '1px solid #f0f0f0', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <button 
                    style={{ 
                      width: '30px', 
                      height: '30px', 
                      border: '1px solid #ddd', 
                      backgroundColor: 'white',
                      cursor: 'pointer',
                      borderRadius: '4px'
                    }}
                    onClick={() => updateQuantity(item.id, item.grams, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span style={{ fontSize: '16px', fontWeight: '600', padding: '5px 10px' }}>
                    {item.quantity}
                  </span>
                  <button 
                    style={{ 
                      width: '30px', 
                      height: '30px', 
                      border: '1px solid #ddd', 
                      backgroundColor: 'white',
                      cursor: 'pointer',
                      borderRadius: '4px'
                    }}
                    onClick={() => updateQuantity(item.id, item.grams, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button 
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#dc3545', 
                    cursor: 'pointer',
                    fontSize: '12px',
                    textDecoration: 'underline',
                    marginTop: '8px'
                  }}
                  onClick={() => removeFromCart(item.id, item.grams)}
                >
                  Remove
                </button>
              </td>
              <td style={{ padding: '20px 15px', borderBottom: '1px solid #f0f0f0', textAlign: 'right' }}>
                <div style={{ fontSize: '16px', fontWeight: '600' }}>
                  ₹{item.totalPrice.toLocaleString()}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '30px' }}>
        <div style={{ width: '350px' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            paddingTop: '15px',
            borderTop: '2px solid #333',
            fontSize: '18px',
            fontWeight: '700',
            marginBottom: '20px'
          }}>
            <span>Subtotal:</span>
            <span>Rs. {getTotalPrice().toLocaleString()}.00</span>
          </div>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            marginBottom: '12px',
            fontSize: '15px',
            color: '#666'
          }}>
            <span>Total Cart Weight:</span>
            <span>{getTotalWeight()} grams</span>
          </div>
          
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '15px' }}>
            Tax included and shipping calculated at checkout
          </div>
          
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '20px' }}>
            By proceeding, I accept the privacy policy and T&C.
          </div>
          
          <button 
            style={{ 
              width: '100%',
              padding: '12px',
              backgroundColor: 'transparent',
              color: '#666',
              border: '2px solid #ddd',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              marginBottom: '15px'
            }}
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
          
          <button style={{ 
            width: '100%',
            padding: '15px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            textTransform: 'uppercase'
          }}>
            Check Delivery
          </button>
          
          <div style={{ 
            marginTop: '25px',
            padding: '15px',
            backgroundColor: '#f8f9fa',
            border: '1px solid #e0e0e0',
            borderRadius: '6px'
          }}>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px' }}>
              Enter your zipcode
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input 
                type="text" 
                placeholder="Enter zipcode"
                value={zipcode}
                onChange={(e) => setZipcode(e.target.value)}
                style={{ 
                  width: '120px',
                  padding: '8px 12px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px',
                  marginRight: '10px'
                }}
              />
              <button 
                style={{ 
                  padding: '8px 16px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
                onClick={handleCheckDelivery}
              >
                Check
              </button>
            </div>
            {deliveryChecked && (
              <div style={{ marginTop: '8px', fontSize: '12px', color: '#28a745' }}>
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