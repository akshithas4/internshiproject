import { useNavigate } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const navigate = useNavigate();
  
  return (
    <>
      <footer className="footer-top">
        <div className="footer-top-container">
          
          <div className="footer-icon-section">
            <i className="bi bi-truck footer-icon"></i>
            <h3 className="footer-icon-title">In US</h3>
          </div>

          <div className="footer-icon-section">
            <i className="bi bi-heart footer-icon"></i>
            <h3 className="footer-icon-title">Freshly Made</h3>
          </div>

          <div className="footer-icon-section">
            <i className="bi bi-gift footer-icon"></i>
            <h3 className="footer-icon-title">Gifting</h3>
          </div>

          <div className="footer-icon-section">
            <i className="bi bi-geo-alt footer-icon"></i>
            <h3 className="footer-icon-title">Find a Store</h3>
          </div>

        </div>
      </footer>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="footer-content">
            
            <div className="footer-column">
              <p className="footer-description">
                "Ah, the flavours of home… the taste of tradition! Our grandmothers used to spend hours on feeding us, preparing special pickles, sweets, snacks and savouries for our summer vacations"
              </p>
              <h3 className="footer-brand">Vellanki Foods</h3>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Shop</h4>
              <ul className="footer-list">
                <li className="footer-list-item"><span onClick={() => navigate('/sweets')} className="footer-link">Sweets</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/namkeen')} className="footer-link">Namkeen</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/millets')} className="footer-link">Millets</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/pickles')} className="footer-link">Pickles</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/daily-essentials')} className="footer-link">Daily Essentials</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/chilli-powder')} className="footer-link">Chilli Powders</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/gift-packs')} className="footer-link">Gift Packs</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/instant-delivery')} className="footer-link">Instant Delivery</span></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Important Links</h4>
              <ul className="footer-list">
                <li className="footer-list-item"><span onClick={() => navigate('/terms')} className="footer-link">Terms & Conditions</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/privacy')} className="footer-link">Privacy Policy</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/shipping')} className="footer-link">Shipping Policy</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/cancellation')} className="footer-link">Cancellation Policy</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/delivery')} className="footer-link">Delivery Policy</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/our-story')} className="footer-link">About Us</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/contact')} className="footer-link">Contact Us</span></li>
                <li className="footer-list-item"><span onClick={() => navigate('/faqs')} className="footer-link">FAQs</span></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Newsletter</h4>
              <p className="footer-newsletter-text">
                Sign up for exclusive offers, original stories, activism awareness, events and more.
              </p>
              <div>
                <input 
                  type="email" 
                  placeholder="Enter email" 
                  className="footer-input"
                />
                <button className="footer-button">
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