import React from 'react';
import vellankilogo from './vellankilogo.avif';
import Navbar from './Navbar';
import AppRoutes from './routes/routes';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';
import { useNavigate } from 'react-router-dom';
import { CartProvider, useCart } from './CartContext';

function AppContent() {
  const navigate = useNavigate();
  const { getTotalItems } = useCart();

  return (
    <div className="app-container">
      <header className="header">
        <p className="header-text">We are accepting orders to UK now</p>
      </header>
      
      <nav className="nav-header">
        <img 
          src={vellankilogo} 
          alt="Logo" 
          className="logo" 
          onClick={() => navigate('/')}
          style={{ cursor: 'pointer' }}
        />
        
        <div className="icon-container">
          <i className="bi bi-person login-icon" onClick={() => navigate('/login')}></i>
          <i className="bi bi-search search-icon" onClick={() => navigate('/search')}></i>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <i className="bi bi-cart cart-icon" onClick={() => navigate('/cart')}></i>
            {getTotalItems() > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                backgroundColor: '#dc3545',
                color: 'white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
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