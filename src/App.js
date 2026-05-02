import React, { useState, useEffect } from 'react';
import vellankilogo from './vellankilogo.avif';
import popupImage from './popup.webp';
import Navbar from './Navbar';
import AppRoutes from './routes/routes';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';
import { useNavigate } from 'react-router-dom';
import { CartProvider, useCart } from './CartContext';

function AppContent() {
  const navigate = useNavigate();
  const { getTotalItems } = useCart();
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    setShowPopup(true);
  }, []);

  const handleProfileClick = () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      navigate('/profile');
    } else {
      navigate('/login');
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    navigate('/');
  };

  return (
    <div className="app-container">
      {showPopup && (
        <div className="popup-overlay" onClick={handleClosePopup}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={handleClosePopup}>
              ×
            </button>
            <img src={popupImage} alt="Popup" className="popup-image" />
          </div>
        </div>
      )}

      <header className="header">
        <p className="header-text">We are accepting orders to UK now</p>
      </header>
      
      <nav className="nav-header">
        <img 
          src={vellankilogo} 
          alt="Logo" 
          className="logo logo-clickable" 
          onClick={() => setShowPopup(true)}
        />
        
        <div className="icon-container">
          <i className="bi bi-person login-icon" onClick={handleProfileClick}></i>
          <i className="bi bi-search search-icon" onClick={() => navigate('/search')}></i>
          <div className="cart-badge-container">
            <i className="bi bi-cart cart-icon" onClick={() => navigate('/cart')}></i>
            {getTotalItems() > 0 && (
              <span className="cart-badge">
                {getTotalItems()}
              </span>
            )}
          </div>
        </div>
      </nav>

      <Navbar />
      
      <AppRoutes />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;