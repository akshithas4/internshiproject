import React from 'react';
import sweet1 from './sweet1.webp';
import sweet2 from './sweet2.webp';
import sweet3 from './sweet3.webp';
import sweet4 from './sweet4.webp';

function Sweets() {
  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '40px', color: '#333' }}>Sweets</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '30px', 
        maxWidth: '1200px', 
        margin: '0 auto' 
      }}>
        
        <div style={{ 
          background: 'white', 
          borderRadius: '8px', 
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)', 
          padding: '15px', 
          textAlign: 'center', 
          border: '1px solid #f0f0f0' 
        }}>
          <img src={sweet1} alt="Kaju Katli" style={{ 
            width: '100%', 
            height: '180px', 
            objectFit: 'cover', 
            borderRadius: '6px', 
            marginBottom: '12px' 
          }} />
          <div style={{ fontSize: '16px', fontWeight: '500', marginBottom: '8px', color: '#333' }}>
            Kaju Katli
          </div>
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', color: '#999', marginRight: '4px' }}>from</span>
            <span style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>₹450</span>
          </div>
          <div style={{ 
            border: '1px solid #ddd', 
            borderRadius: '4px', 
            padding: '6px 12px', 
            fontSize: '14px', 
            color: '#333', 
            backgroundColor: '#f9f9f9', 
            marginBottom: '8px' 
          }}>
            500g ▼
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              border: '1px solid #ddd', 
              borderRadius: '4px' 
            }}>
              <button style={{ 
                width: '30px', 
                height: '30px', 
                border: 'none', 
                background: 'transparent', 
                fontSize: '16px', 
                cursor: 'pointer' 
              }}>-</button>
              <span style={{ padding: '0 8px', fontSize: '14px' }}>1</span>
              <button style={{ 
                width: '30px', 
                height: '30px', 
                border: 'none', 
                background: 'transparent', 
                fontSize: '16px', 
                cursor: 'pointer' 
              }}>+</button>
            </div>
            <button style={{ 
              backgroundColor: '#dc3545', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              padding: '8px 16px', 
              fontSize: '12px', 
              fontWeight: '600', 
              cursor: 'pointer' 
            }}>
              ADD TO CART
            </button>
          </div>
        </div>

        <div style={{ 
          background: 'white', 
          borderRadius: '8px', 
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)', 
          padding: '15px', 
          textAlign: 'center', 
          border: '1px solid #f0f0f0' 
        }}>
          <img src={sweet2} alt="Gulab Jamun" style={{ 
            width: '100%', 
            height: '180px', 
            objectFit: 'cover', 
            borderRadius: '6px', 
            marginBottom: '12px' 
          }} />
          <div style={{ fontSize: '16px', fontWeight: '500', marginBottom: '8px', color: '#333' }}>
            Gulab Jamun
          </div>
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', color: '#999', marginRight: '4px' }}>from</span>
            <span style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>₹350</span>
          </div>
          <div style={{ 
            border: '1px solid #ddd', 
            borderRadius: '4px', 
            padding: '6px 12px', 
            fontSize: '14px', 
            color: '#333', 
            backgroundColor: '#f9f9f9', 
            marginBottom: '8px' 
          }}>
            500g ▼
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              border: '1px solid #ddd', 
              borderRadius: '4px' 
            }}>
              <button style={{ 
                width: '30px', 
                height: '30px', 
                border: 'none', 
                background: 'transparent', 
                fontSize: '16px', 
                cursor: 'pointer' 
              }}>-</button>
              <span style={{ padding: '0 8px', fontSize: '14px' }}>1</span>
              <button style={{ 
                width: '30px', 
                height: '30px', 
                border: 'none', 
                background: 'transparent', 
                fontSize: '16px', 
                cursor: 'pointer' 
              }}>+</button>
            </div>
            <button style={{ 
              backgroundColor: '#dc3545', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              padding: '8px 16px', 
              fontSize: '12px', 
              fontWeight: '600', 
              cursor: 'pointer' 
            }}>
              ADD TO CART
            </button>
          </div>
        </div>

        <div style={{ 
          background: 'white', 
          borderRadius: '8px', 
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)', 
          padding: '15px', 
          textAlign: 'center', 
          border: '1px solid #f0f0f0' 
        }}>
          <img src={sweet3} alt="Rasgulla" style={{ 
            width: '100%', 
            height: '180px', 
            objectFit: 'cover', 
            borderRadius: '6px', 
            marginBottom: '12px' 
          }} />
          <div style={{ fontSize: '16px', fontWeight: '500', marginBottom: '8px', color: '#333' }}>
            Rasgulla
          </div>
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', color: '#999', marginRight: '4px' }}>from</span>
            <span style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>₹300</span>
          </div>
          <div style={{ 
            border: '1px solid #ddd', 
            borderRadius: '4px', 
            padding: '6px 12px', 
            fontSize: '14px', 
            color: '#333', 
            backgroundColor: '#f9f9f9', 
            marginBottom: '8px' 
          }}>
            500g ▼
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              border: '1px solid #ddd', 
              borderRadius: '4px' 
            }}>
              <button style={{ 
                width: '30px', 
                height: '30px', 
                border: 'none', 
                background: 'transparent', 
                fontSize: '16px', 
                cursor: 'pointer' 
              }}>-</button>
              <span style={{ padding: '0 8px', fontSize: '14px' }}>1</span>
              <button style={{ 
                width: '30px', 
                height: '30px', 
                border: 'none', 
                background: 'transparent', 
                fontSize: '16px', 
                cursor: 'pointer' 
              }}>+</button>
            </div>
            <button style={{ 
              backgroundColor: '#dc3545', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              padding: '8px 16px', 
              fontSize: '12px', 
              fontWeight: '600', 
              cursor: 'pointer' 
            }}>
              ADD TO CART
            </button>
          </div>
        </div>

        <div style={{ 
          background: 'white', 
          borderRadius: '8px', 
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)', 
          padding: '15px', 
          textAlign: 'center', 
          border: '1px solid #f0f0f0' 
        }}>
          <img src={sweet4} alt="Motichoor Laddu" style={{ 
            width: '100%', 
            height: '180px', 
            objectFit: 'cover', 
            borderRadius: '6px', 
            marginBottom: '12px' 
          }} />
          <div style={{ fontSize: '16px', fontWeight: '500', marginBottom: '8px', color: '#333' }}>
            Motichoor Laddu
          </div>
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', color: '#999', marginRight: '4px' }}>from</span>
            <span style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>₹400</span>
          </div>
          <div style={{ 
            border: '1px solid #ddd', 
            borderRadius: '4px', 
            padding: '6px 12px', 
            fontSize: '14px', 
            color: '#333', 
            backgroundColor: '#f9f9f9', 
            marginBottom: '8px' 
          }}>
            500g ▼
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              border: '1px solid #ddd', 
              borderRadius: '4px' 
            }}>
              <button style={{ 
                width: '30px', 
                height: '30px', 
                border: 'none', 
                background: 'transparent', 
                fontSize: '16px', 
                cursor: 'pointer' 
              }}>-</button>
              <span style={{ padding: '0 8px', fontSize: '14px' }}>1</span>
              <button style={{ 
                width: '30px', 
                height: '30px', 
                border: 'none', 
                background: 'transparent', 
                fontSize: '16px', 
                cursor: 'pointer' 
              }}>+</button>
            </div>
            <button style={{ 
              backgroundColor: '#dc3545', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              padding: '8px 16px', 
              fontSize: '12px', 
              fontWeight: '600', 
              cursor: 'pointer' 
            }}>
              ADD TO CART
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Sweets;