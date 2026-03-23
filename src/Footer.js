import { useNavigate } from 'react-router-dom';

function Footer() {
  const navigate = useNavigate();
  
  return (
    <>
      <footer style={{ background: '#d32f2f', color: 'white', padding: '20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center' }}>
            <i className="bi bi-truck" style={{ fontSize: '32px', marginBottom: '8px', display: 'block' }}></i>
            <h3 style={{ fontSize: '14px', margin: '5px 0' }}>In US</h3>
          </div>

          <div style={{ textAlign: 'center' }}>
            <i className="bi bi-heart" style={{ fontSize: '32px', marginBottom: '8px', display: 'block' }}></i>
            <h3 style={{ fontSize: '14px', margin: '5px 0' }}>Freshly Made</h3>
          </div>

          <div style={{ textAlign: 'center' }}>
            <i className="bi bi-gift" style={{ fontSize: '32px', marginBottom: '8px', display: 'block' }}></i>
            <h3 style={{ fontSize: '14px', margin: '5px 0' }}>Gifting</h3>
          </div>

          <div style={{ textAlign: 'center' }}>
            <i className="bi bi-geo-alt" style={{ fontSize: '32px', marginBottom: '8px', display: 'block' }}></i>
            <h3 style={{ fontSize: '14px', margin: '5px 0' }}>Find a Store</h3>
          </div>

        </div>
      </footer>

      <div style={{ background: '#333', padding: '50px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', gap: '50px' }}>
            
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '16px', color: '#ccc', lineHeight: '1.6', marginBottom: '20px' }}>
                "Ah, the flavours of home… the taste of tradition! Our grandmothers used to spend hours on feeding us, preparing special pickles, sweets, snacks and savouries for our summer vacations"
              </p>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: 'white' }}>Vellanki Foods</h3>
            </div>

            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: 'white', marginBottom: '20px' }}>Shop</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/sweets')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Sweets</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/namkeen')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Namkeen</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/millets')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Millets</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/pickles')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Pickles</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/daily-essentials')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Daily Essentials</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/chilli-powder')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Chilli Powders</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/gift-packs')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Gift Packs</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/instant-delivery')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Instant Delivery</span></li>
              </ul>
            </div>

            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: 'white', marginBottom: '20px' }}>Important Links</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/terms')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Terms & Conditions</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/privacy')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Privacy Policy</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/shipping')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Shipping Policy</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/cancellation')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Cancellation Policy</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/delivery')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Delivery Policy</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/about')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>About Us</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/contact')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>Contact Us</span></li>
                <li style={{ marginBottom: '8px' }}><span onClick={() => navigate('/faqs')} style={{ color: '#ccc', textDecoration: 'none', cursor: 'pointer' }}>FAQs</span></li>
              </ul>
            </div>

            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: 'white', marginBottom: '20px' }}>Newsletter</h4>
              <p style={{ fontSize: '14px', color: '#ccc', marginBottom: '20px' }}>
                Sign up for exclusive offers, original stories, activism awareness, events and more.
              </p>
              <div>
                <input 
                  type="email" 
                  placeholder="Enter email" 
                  style={{ 
                    width: '100%', 
                    padding: '10px', 
                    marginBottom: '10px', 
                    border: '1px solid #ddd', 
                    borderRadius: '4px' 
                  }} 
                />
                <button 
                  style={{ 
                    background: '#d32f2f', 
                    color: 'white', 
                    padding: '10px 20px', 
                    border: 'none', 
                    borderRadius: '4px', 
                    cursor: 'pointer' 
                  }}
                >
                  Sign up
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;