import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

// All product data in one place
export const productsData = {
  sweets: {
    title: 'Sweets',
    items: [
      { 
        id: 'sweet1', 
        name: 'Kaju Katli', 
        image: require('./sweet1.webp'),
        images: [require('./sweet1.webp'), require('./sweet2.webp')],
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
        images: [require('./sweet2.webp'), require('./sweet3.webp')],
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
        images: [require('./namkeen1.webp'), require('./namkeen1.webp')],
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
        images: [require('./namkeen2.webp'), require('./namkeen2.webp')],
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
        images: [require('./namkeen3.webp'), require('./namkeen3.webp')],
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
        images: [require('./namkeen4.webp'), require('./namkeen4.webp')],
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
        images: [require('./millet1.webp'), require('./millet1.webp')],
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
        images: [require('./millet2.webp'), require('./millet2.webp')],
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
        images: [require('./millet3.webp'), require('./millet3.webp')],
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
        images: [require('./millet4.webp'), require('./millet4.webp')],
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
        images: [require('./pickles1.webp'), require('./pickles1.webp')],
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
        images: [require('./pickles2.webp'), require('./pickles2.webp')],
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
        images: [require('./pickles3.webp'), require('./pickles3.webp')],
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
        images: [require('./pickles4.jpg'), require('./pickles4.jpg')],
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
        images: [require('./daily1.jpg'), require('./daily1.jpg')],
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
        images: [require('./daily2.webp'), require('./daily2.webp')],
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
        images: [require('./daily3.webp'), require('./daily3.webp')],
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
        images: [require('./daily4.webp'), require('./daily4.webp')],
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
    <nav className="navbar">
      <div 
        className="navbar-item"
        onMouseEnter={() => setShowSweets(true)} 
        onMouseLeave={() => setShowSweets(false)}
      >
        <span onClick={() => navigate('/sweets')} className="navbar-link">
          Sweets <i className="bi bi-chevron-down navbar-icon"></i>
        </span>
        {showSweets && (
          <div className="navbar-dropdown">
            {productsData.sweets.items.map(item => (
              <span 
                key={item.id}
                onClick={() => navigate('/sweets')} 
                className="navbar-dropdown-item"
              >
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div 
        className="navbar-item"
        onMouseEnter={() => setShowNamekeen(true)} 
        onMouseLeave={() => setShowNamekeen(false)}
      >
        <span onClick={() => navigate('/namkeen')} className="navbar-link">
          Namkeen <i className="bi bi-chevron-down navbar-icon"></i>
        </span>
        {showNamekeen && (
          <div className="navbar-dropdown">
            {productsData.namkeen.items.map(item => (
              <span 
                key={item.id}
                onClick={() => navigate('/namkeen')} 
                className="navbar-dropdown-item"
              >
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div 
        className="navbar-item"
        onMouseEnter={() => setShowMillets(true)} 
        onMouseLeave={() => setShowMillets(false)}
      >
        <span onClick={() => navigate('/millets')} className="navbar-link">
          Millets <i className="bi bi-chevron-down navbar-icon"></i>
        </span>
        {showMillets && (
          <div className="navbar-dropdown">
            {productsData.millets.items.map(item => (
              <span 
                key={item.id}
                onClick={() => navigate('/millets')} 
                className="navbar-dropdown-item"
              >
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div 
        className="navbar-item"
        onMouseEnter={() => setShowPickles(true)} 
        onMouseLeave={() => setShowPickles(false)}
      >
        <span onClick={() => navigate('/pickles')} className="navbar-link">
          Pickles <i className="bi bi-chevron-down navbar-icon"></i>
        </span>
        {showPickles && (
          <div className="navbar-dropdown">
            {productsData.pickles.items.map(item => (
              <span 
                key={item.id}
                onClick={() => navigate('/pickles')} 
                className="navbar-dropdown-item"
              >
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div 
        className="navbar-item"
        onMouseEnter={() => setShowDailyEssentials(true)} 
        onMouseLeave={() => setShowDailyEssentials(false)}
      >
        <span onClick={() => navigate('/daily-essentials')} className="navbar-link">
          Daily Essentials <i className="bi bi-chevron-down navbar-icon"></i>
        </span>
        {showDailyEssentials && (
          <div className="navbar-dropdown">
            {productsData.dailyEssentials.items.map(item => (
              <span 
                key={item.id}
                onClick={() => navigate('/daily-essentials')} 
                className="navbar-dropdown-item"
              >
                {item.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <span onClick={() => navigate('/chilli-powder')} className="navbar-link">
        Chilli Powder
      </span>
      
      <span onClick={() => navigate('/gift-packs')} className="navbar-link">
        Gift Packs
      </span>
    </nav>
  );
}

export default Navbar;