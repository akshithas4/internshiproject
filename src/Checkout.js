import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import './PaymentModal.css';

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, getTotalPrice } = useCart();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: 'Karnataka',
    pincode: '',
    phone: '',
    emailOffers: false,
    textOffers: false,
    saveInfo: false,
    sameAsBilling: false
  });

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
      setUser(currentUser);
      setFormData(prev => ({
        ...prev,
        email: currentUser.email,
        firstName: currentUser.firstName,
        lastName: currentUser.lastName,
        phone: currentUser.phone
      }));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const totalAmount = getTotalPrice();
    
    if (!totalAmount || totalAmount <= 0) {
      alert('Cart is empty');
      return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'payment-modal-overlay';
    
    modal.innerHTML = `
      <div class="payment-modal-container">
        <h2 class="payment-modal-title">Payment Gateway</h2>
        <div class="payment-modal-info">
          <div class="payment-modal-info-row">
            <span class="payment-modal-label">Merchant:</span>
            <span class="payment-modal-value">Vellanki Foods</span>
          </div>
          <div class="payment-modal-info-row">
            <span class="payment-modal-label">Amount:</span>
            <span class="payment-modal-amount">₹${totalAmount.toLocaleString()}</span>
          </div>
        </div>
        <div class="payment-modal-field">
          <label>Card Number</label>
          <input type="text" class="payment-modal-input" placeholder="4111 1111 1111 1111" maxlength="19" />
        </div>
        <div class="payment-modal-row">
          <div class="payment-modal-col">
            <label>Expiry</label>
            <input type="text" class="payment-modal-input" placeholder="MM/YY" maxlength="5" />
          </div>
          <div class="payment-modal-col">
            <label>CVV</label>
            <input type="text" class="payment-modal-input" placeholder="123" maxlength="3" />
          </div>
        </div>
        <div class="payment-modal-buttons">
          <button id="cancelBtn" class="payment-modal-cancel-btn">Cancel</button>
          <button id="payBtn" class="payment-modal-pay-btn">Pay ₹${totalAmount.toLocaleString()}</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    document.getElementById('cancelBtn').onclick = () => {
      document.body.removeChild(modal);
    };
    
    document.getElementById('payBtn').onclick = () => {
      const paymentId = 'pay_' + Math.random().toString(36).substr(2, 9).toUpperCase();
      document.body.removeChild(modal);
      alert(`Payment Successful!\n\nPayment ID: ${paymentId}\nAmount: ₹${totalAmount.toLocaleString()}\n\nThank you for your order!`);
      navigate('/');
    };
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Left Side - Form */}
      <div style={{ flex: '1', padding: '40px', maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          {/* Contact */}
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '18px', marginBottom: '15px', color: '#333' }}>Contact</h2>
            <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
              Sign in
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter an email"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                required
              />
            </div>
            <label style={{ display: 'flex', alignItems: 'center', fontSize: '14px', color: '#666' }}>
              <input
                type="checkbox"
                name="emailOffers"
                checked={formData.emailOffers}
                onChange={handleInputChange}
                style={{ marginRight: '8px' }}
              />
              Email me with news and offers
            </label>
          </div>

          {/* Delivery */}
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '18px', marginBottom: '15px', color: '#333' }}>
              Delivery (No Deliveries on Sundays and Public Holidays)
            </h2>
            
            <div style={{ marginBottom: '15px' }}>
              <select
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px',
                  backgroundColor: 'white'
                }}
              >
                <option>India</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
              <div style={{ flex: '1' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                  First name (optional)
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div style={{ flex: '1' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                  Last name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter a last name"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Enter address"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                required
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                Apartment, suite, etc. (optional)
              </label>
              <input
                type="text"
                name="apartment"
                value={formData.apartment}
                onChange={handleInputChange}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
              <div style={{ flex: '1' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Enter a city"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
              <div style={{ flex: '1' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                  State
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '14px',
                    backgroundColor: 'white'
                  }}
                >
                  <option value="Karnataka">Karnataka</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
              <div style={{ flex: '1' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                  PIN code
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  placeholder="Enter a ZIP / postal code"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
              <div style={{ flex: '1' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter a phone number"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'flex', alignItems: 'center', fontSize: '14px', color: '#666' }}>
                <input
                  type="checkbox"
                  name="saveInfo"
                  checked={formData.saveInfo}
                  onChange={handleInputChange}
                  style={{ marginRight: '8px' }}
                />
                Save this information for next time
              </label>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', fontSize: '14px', color: '#666' }}>
              <input
                type="checkbox"
                name="textOffers"
                checked={formData.textOffers}
                onChange={handleInputChange}
                style={{ marginRight: '8px' }}
              />
              Text me with news and offers
            </label>
          </div>

          {/* Shipping Method */}
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '18px', marginBottom: '15px', color: '#333' }}>Shipping method</h2>
            <div style={{ fontSize: '14px', color: '#666' }}>
              Enter your shipping address to view available shipping methods.
            </div>
          </div>

          {/* Payment */}
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '18px', marginBottom: '15px', color: '#333' }}>Payment</h2>
            <div style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>
              All transactions are secure and encrypted.
            </div>
            
            <div style={{
              border: '1px solid #ddd',
              borderRadius: '4px',
              padding: '15px',
              marginBottom: '15px',
              backgroundColor: 'white'
            }}>
              <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px' }}>
                Razorpay Secure (UPI, Cards, Int'l Cards, Wallets)
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>
                You'll be redirected to Razorpay Secure to complete your purchase.
              </div>
            </div>
          </div>

          {/* Billing Address */}
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '18px', marginBottom: '15px', color: '#333' }}>Billing address</h2>
            <label style={{ display: 'flex', alignItems: 'center', fontSize: '14px', color: '#666', marginBottom: '10px' }}>
              <input
                type="radio"
                name="billingAddress"
                checked={formData.sameAsBilling}
                onChange={() => setFormData(prev => ({ ...prev, sameAsBilling: true }))}
                style={{ marginRight: '8px' }}
              />
              Same as shipping address
            </label>
            <label style={{ display: 'flex', alignItems: 'center', fontSize: '14px', color: '#666', marginBottom: '15px' }}>
              <input
                type="radio"
                name="billingAddress"
                checked={!formData.sameAsBilling}
                onChange={() => setFormData(prev => ({ ...prev, sameAsBilling: false }))}
                style={{ marginRight: '8px' }}
              />
              Use a different billing address
            </label>

            {!formData.sameAsBilling && (
              <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '6px' }}>
                <div style={{ marginBottom: '15px' }}>
                  <select
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      fontSize: '14px',
                      backgroundColor: 'white'
                    }}
                  >
                    <option>India</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                  <div style={{ flex: '1' }}>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                      First name (optional)
                    </label>
                    <input
                      type="text"
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '14px',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                  <div style={{ flex: '1' }}>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                      Last name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter a last name"
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '14px',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                    Address
                  </label>
                  <input
                    type="text"
                    placeholder="Enter address"
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                    Apartment, suite, etc. (optional)
                  </label>
                  <input
                    type="text"
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                  <div style={{ flex: '1' }}>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                      City
                    </label>
                    <input
                      type="text"
                      placeholder="Enter a city"
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '14px',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                  <div style={{ flex: '1' }}>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                      State
                    </label>
                    <select
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '14px',
                        backgroundColor: 'white'
                      }}
                    >
                      <option value="Karnataka">Karnataka</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                  <div style={{ flex: '1' }}>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                      PIN code
                    </label>
                    <input
                      type="text"
                      placeholder="Enter a ZIP / postal code"
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '14px',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                  <div style={{ flex: '1' }}>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', color: '#333' }}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="Enter a phone number"
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '14px',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '15px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Pay Now
          </button>
        </form>
      </div>

      {/* Right Side - Order Summary */}
      <div style={{
        width: '400px',
        backgroundColor: 'white',
        padding: '40px',
        borderLeft: '1px solid #e0e0e0'
      }}>
        <h2 style={{ fontSize: '18px', marginBottom: '20px', color: '#333' }}>Order Summary</h2>
        
        {cartItems.map((item, index) => (
          <div key={index} style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '15px',
            paddingBottom: '15px',
            borderBottom: '1px solid #f0f0f0'
          }}>
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: '60px',
                height: '60px',
                objectFit: 'contain',
                borderRadius: '4px',
                marginRight: '15px'
              }}
            />
            <div style={{ flex: '1' }}>
              <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>
                {item.name}
              </div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                Size: {item.grams}
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>
                Qty: {item.quantity}
              </div>
            </div>
            <div style={{ fontSize: '14px', fontWeight: '600' }}>
              ₹{(parseInt(item.price.replace(/[^0-9]/g, '')) * item.quantity).toLocaleString()}
            </div>
          </div>
        ))}

        <div style={{
          borderTop: '2px solid #333',
          paddingTop: '15px',
          marginTop: '20px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '18px',
            fontWeight: '700'
          }}>
            <span>Total:</span>
            <span>₹{getTotalPrice().toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;