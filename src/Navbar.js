import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// All product data in one place
export const productsData = {
  sweets: {
    title: 'Sweets',
    items: [
      { 
        id: 'sweet1', 
        name: 'Kaju Katli', 
        image: require('./sweet1.webp'),
        images: [require('./sweet1.webp'), require('./sweet1.webp')],
        options: [
          { grams: '250g', price: 250 },
          { grams: '500g', price: 450 },
          { grams: '1kg', price: 850 }
        ]
      },
      { 
        id: 'sweet2', 
        name: 'Gulab Jamun', 
        image: require('./sweet2.webp'),
        images: [require('./sweet2.webp'), require('./sweet2.webp')],
        options: [
          { grams: '250g', price: 200 },
          { grams: '500g', price: 350 },
          { grams: '1kg', price: 650 }
        ]
      },
      { 
        id: 'sweet3', 
        name: 'Rasgulla', 
        image: require('./sweet3.webp'),
        images: [require('./sweet3.webp'), require('./sweet3.webp')],
        options: [
          { grams: '250g', price: 170 },
          { grams: '500g', price: 300 },
          { grams: '1kg', price: 580 }
        ]
      },
      { 
        id: 'sweet4', 
        name: 'Motichoor Laddu', 
        image: require('./sweet4.webp'),
        images: [require('./sweet4.webp'), require('./sweet4.webp')],
        options: [
          { grams: '250g', price: 220 },
          { grams: '500g', price: 400 },
          { grams: '1kg', price: 750 }
        ]
      }
    ]
  },
  namkeen: {
    title: 'Namkeen',
    items: [
      { 
        id: 'namkeen1', 
        name: 'Mixture', 
        image: require('./namkeen1.webp'),
        options: [
          { grams: '250g', price: 150 },
          { grams: '500g', price: 280 },
          { grams: '1kg', price: 520 }
        ]
      },
      { 
        id: 'namkeen2', 
        name: 'Bhujia', 
        image: require('./namkeen2.webp'),
        options: [
          { grams: '250g', price: 120 },
          { grams: '500g', price: 220 },
          { grams: '1kg', price: 400 }
        ]
      },
      { 
        id: 'namkeen3', 
        name: 'Chivda', 
        image: require('./namkeen3.webp'),
        options: [
          { grams: '250g', price: 100 },
          { grams: '500g', price: 180 },
          { grams: '1kg', price: 340 }
        ]
      },
      { 
        id: 'namkeen4', 
        name: 'Murukku', 
        image: require('./namkeen4.webp'),
        options: [
          { grams: '250g', price: 130 },
          { grams: '500g', price: 240 },
          { grams: '1kg', price: 450 }
        ]
      }
    ]
  },
  millets: {
    title: 'Millets',
    items: [
      { 
        id: 'millet1', 
        name: 'Foxtail Millet', 
        image: require('./millet1.webp'),
        options: [
          { grams: '500g', price: 80 },
          { grams: '1kg', price: 150 },
          { grams: '5kg', price: 700 }
        ]
      },
      { 
        id: 'millet2', 
        name: 'Pearl Millet', 
        image: require('./millet2.webp'),
        options: [
          { grams: '500g', price: 70 },
          { grams: '1kg', price: 130 },
          { grams: '5kg', price: 600 }
        ]
      },
      { 
        id: 'millet3', 
        name: 'Finger Millet', 
        image: require('./millet3.webp'),
        options: [
          { grams: '500g', price: 90 },
          { grams: '1kg', price: 170 },
          { grams: '5kg', price: 800 }
        ]
      },
      { 
        id: 'millet4', 
        name: 'Barnyard Millet', 
        image: require('./millet4.webp'),
        options: [
          { grams: '500g', price: 100 },
          { grams: '1kg', price: 190 },
          { grams: '5kg', price: 900 }
        ]
      }
    ]
  },
  pickles: {
    title: 'Pickles',
    items: [
      { 
        id: 'pickle1', 
        name: 'Mango Pickle', 
        image: require('./pickles1.webp'),
        options: [
          { grams: '250g', price: 120 },
          { grams: '500g', price: 220 },
          { grams: '1kg', price: 400 }
        ]
      },
      { 
        id: 'pickle2', 
        name: 'Lemon Pickle', 
        image: require('./pickles2.webp'),
        options: [
          { grams: '250g', price: 100 },
          { grams: '500g', price: 180 },
          { grams: '1kg', price: 340 }
        ]
      },
      { 
        id: 'pickle3', 
        name: 'Mixed Pickle', 
        image: require('./pickles3.webp'),
        options: [
          { grams: '250g', price: 110 },
          { grams: '500g', price: 200 },
          { grams: '1kg', price: 380 }
        ]
      },
      { 
        id: 'pickle4', 
        name: 'Garlic Pickle', 
        image: require('./pickles4.jpg'),
        options: [
          { grams: '250g', price: 130 },
          { grams: '500g', price: 240 },
          { grams: '1kg', price: 450 }
        ]
      }
    ]
  },
  dailyEssentials: {
    title: 'Daily Essentials',
    items: [
      { 
        id: 'daily1', 
        name: 'Basmati Rice', 
        image: require('./daily1.jpg'),
        options: [
          { grams: '1kg', price: 150 },
          { grams: '5kg', price: 700 },
          { grams: '10kg', price: 1300 }
        ]
      },
      { 
        id: 'daily2', 
        name: 'Toor Dal', 
        image: require('./daily2.webp'),
        options: [
          { grams: '500g', price: 80 },
          { grams: '1kg', price: 150 },
          { grams: '5kg', price: 700 }
        ]
      },
      { 
        id: 'daily3', 
        name: 'Sunflower Oil', 
        image: require('./daily3.webp'),
        options: [
          { grams: '1L', price: 180 },
          { grams: '2L', price: 350 },
          { grams: '5L', price: 850 }
        ]
      },
      { 
        id: 'daily4', 
        name: 'Wheat Flour', 
        image: require('./daily4.webp'),
        options: [
          { grams: '1kg', price: 50 },
          { grams: '5kg', price: 230 },
          { grams: '10kg', price: 450 }
        ]
      }
    ]
  }
};

function Navbar() {
  const [showSweets, setShowSweets] = useState(false);
  const [showNamekeen, setShowNamekeen] = useState(false);
  const [showMillets, setShowMillets] = useState(false);
  const [showPickles, setShowPickles] = useState(false);
  const [showDailyEssentials, setShowDailyEssentials] = useState(false);
  const navigate = useNavigate();

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '50px',
      padding: '15px 40px',
      background: 'white',
      borderBottom: '1px solid #ddd',
      position: 'relative'
    }}>
      <div 
        onMouseEnter={() => setShowSweets(true)} 
        onMouseLeave={() => setShowSweets(false)}
        style={{ position: 'relative' }}
      >
        <span 
          onClick={() => navigate('/sweets')} 
          style={{
            textDecoration: 'none',
            color: '#333',
            textTransform: 'uppercase',
            fontSize: '14px',
            fontWeight: 'normal',
            cursor: 'pointer'
          }}
        >
          Sweets <i className="bi bi-chevron-down" style={{ fontSize: '10px', marginLeft: '5px' }}></i>
        </span>
        {showSweets && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'white',
            border: '1px solid #ddd',
            borderRadius: '6px',
            padding: '15px',
            minWidth: '200px',
            zIndex: 1000,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            marginTop: '5px'
          }}>
            {productsData.sweets.items.map(item => (
              <span 
                key={item.id}
                onClick={() => navigate('/sweets')} 
                style={{
                  display: 'block',
                  padding: '8px 12px',
                  textDecoration: 'none',
                  color: '#333',
                  fontSize: '14px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div 
        onMouseEnter={() => setShowNamekeen(true)} 
        onMouseLeave={() => setShowNamekeen(false)}
        style={{ position: 'relative' }}
      >
        <span 
          onClick={() => navigate('/namkeen')} 
          style={{
            textDecoration: 'none',
            color: '#333',
            textTransform: 'uppercase',
            fontSize: '14px',
            fontWeight: 'normal',
            cursor: 'pointer'
          }}
        >
          Namkeen <i className="bi bi-chevron-down" style={{ fontSize: '10px', marginLeft: '5px' }}></i>
        </span>
        {showNamekeen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'white',
            border: '1px solid #ddd',
            borderRadius: '6px',
            padding: '15px',
            minWidth: '200px',
            zIndex: 1000,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            marginTop: '5px'
          }}>
            {productsData.namkeen.items.map(item => (
              <span 
                key={item.id}
                onClick={() => navigate('/namkeen')} 
                style={{
                  display: 'block',
                  padding: '8px 12px',
                  textDecoration: 'none',
                  color: '#333',
                  fontSize: '14px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div 
        onMouseEnter={() => setShowMillets(true)} 
        onMouseLeave={() => setShowMillets(false)}
        style={{ position: 'relative' }}
      >
        <span 
          onClick={() => navigate('/millets')} 
          style={{
            textDecoration: 'none',
            color: '#333',
            textTransform: 'uppercase',
            fontSize: '14px',
            fontWeight: 'normal',
            cursor: 'pointer'
          }}
        >
          Millets <i className="bi bi-chevron-down" style={{ fontSize: '10px', marginLeft: '5px' }}></i>
        </span>
        {showMillets && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'white',
            border: '1px solid #ddd',
            borderRadius: '6px',
            padding: '15px',
            minWidth: '200px',
            zIndex: 1000,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            marginTop: '5px'
          }}>
            {productsData.millets.items.map(item => (
              <span 
                key={item.id}
                onClick={() => navigate('/millets')} 
                style={{
                  display: 'block',
                  padding: '8px 12px',
                  textDecoration: 'none',
                  color: '#333',
                  fontSize: '14px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div 
        onMouseEnter={() => setShowPickles(true)} 
        onMouseLeave={() => setShowPickles(false)}
        style={{ position: 'relative' }}
      >
        <span 
          onClick={() => navigate('/pickles')} 
          style={{
            textDecoration: 'none',
            color: '#333',
            textTransform: 'uppercase',
            fontSize: '14px',
            fontWeight: 'normal',
            cursor: 'pointer'
          }}
        >
          Pickles <i className="bi bi-chevron-down" style={{ fontSize: '10px', marginLeft: '5px' }}></i>
        </span>
        {showPickles && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'white',
            border: '1px solid #ddd',
            borderRadius: '6px',
            padding: '15px',
            minWidth: '200px',
            zIndex: 1000,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            marginTop: '5px'
          }}>
            {productsData.pickles.items.map(item => (
              <span 
                key={item.id}
                onClick={() => navigate('/pickles')} 
                style={{
                  display: 'block',
                  padding: '8px 12px',
                  textDecoration: 'none',
                  color: '#333',
                  fontSize: '14px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div 
        onMouseEnter={() => setShowDailyEssentials(true)} 
        onMouseLeave={() => setShowDailyEssentials(false)}
        style={{ position: 'relative' }}
      >
        <span 
          onClick={() => navigate('/daily-essentials')} 
          style={{
            textDecoration: 'none',
            color: '#333',
            textTransform: 'uppercase',
            fontSize: '14px',
            fontWeight: 'normal',
            cursor: 'pointer'
          }}
        >
          Daily Essentials <i className="bi bi-chevron-down" style={{ fontSize: '10px', marginLeft: '5px' }}></i>
        </span>
        {showDailyEssentials && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'white',
            border: '1px solid #ddd',
            borderRadius: '6px',
            padding: '15px',
            minWidth: '200px',
            zIndex: 1000,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            marginTop: '5px'
          }}>
            {productsData.dailyEssentials.items.map(item => (
              <span 
                key={item.id}
                onClick={() => navigate('/daily-essentials')} 
                style={{
                  display: 'block',
                  padding: '8px 12px',
                  textDecoration: 'none',
                  color: '#333',
                  fontSize: '14px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <span 
        onClick={() => navigate('/chilli-powder')} 
        style={{
          textDecoration: 'none',
          color: '#333',
          textTransform: 'uppercase',
          fontSize: '14px',
          fontWeight: 'normal',
          cursor: 'pointer'
        }}
      >
        Chilli Powder
      </span>
      
      <span 
        onClick={() => navigate('/gift-packs')} 
        style={{
          textDecoration: 'none',
          color: '#333',
          textTransform: 'uppercase',
          fontSize: '14px',
          fontWeight: 'normal',
          cursor: 'pointer'
        }}
      >
        Gift Packs
      </span>
      
      <span 
        onClick={() => navigate('/instant-delivery')} 
        style={{
          textDecoration: 'none',
          color: 'white',
          background: 'red',
          padding: '8px 15px',
          borderRadius: '5px',
          textTransform: 'uppercase',
          fontSize: '12px',
          fontWeight: 'normal',
          cursor: 'pointer'
        }}
      >
        Instant Delivery
      </span>
    </nav>
  );
}

export default Navbar;