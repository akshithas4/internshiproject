import sweetimg from './sweetimg.webp';
import namkeenimg from './namkeenimg.jpg';
import picklesimg from './picklesimg.webp';
import dailyessentialimg from './dailyessentialimg.webp';
import chillipowderimg from './chillipowderimg.webp';
import giftvellankiimg from './giftvellankiimg.webp';
import { useNavigate } from 'react-router-dom';
import './FoodGallery.css';

function FoodGallery() {
  const navigate = useNavigate();

  return (
    <div className="food-gallery-container">
      <div className="food-gallery-row">
        <div className="food-gallery-item">
          <img src={sweetimg} alt="Sweets" className="food-gallery-image" onClick={() => navigate('/sweets')} />
          <div className="food-gallery-text">Sweets</div>
          <button onClick={() => navigate('/sweets')} className="food-gallery-button">Shop Now</button>
        </div>

        <div className="food-gallery-item">
          <img src={namkeenimg} alt="Namkeen" className="food-gallery-image" onClick={() => navigate('/namkeen')} />
          <div className="food-gallery-text">Namkeen</div>
          <button onClick={() => navigate('/namkeen')} className="food-gallery-button">Shop Now</button>
        </div>

        <div className="food-gallery-item">
          <img src={picklesimg} alt="Pickles" className="food-gallery-image" onClick={() => navigate('/pickles')} />
          <div className="food-gallery-text">Pickles</div>
          <button onClick={() => navigate('/pickles')} className="food-gallery-button">Shop Now</button>
        </div>
      </div>

      <div className="food-gallery-row">
        <div className="food-gallery-item">
          <img src={dailyessentialimg} alt="Daily Essential" className="food-gallery-image" onClick={() => navigate('/daily-essentials')} />
          <div className="food-gallery-text">Daily Essential</div>
          <button onClick={() => navigate('/daily-essentials')} className="food-gallery-button">Shop Now</button>
        </div>

        <div className="food-gallery-item">
          <img src={chillipowderimg} alt="Chilli Powder" className="food-gallery-image" onClick={() => navigate('/chilli-powder')} />
          <div className="food-gallery-text">Chilli Powder</div>
          <button onClick={() => navigate('/chilli-powder')} className="food-gallery-button">Shop Now</button>
        </div>

        <div className="food-gallery-item">
          <img src={giftvellankiimg} alt="Gift" className="food-gallery-image" onClick={() => navigate('/gift-packs')} />
          <div className="food-gallery-text">Gift</div>
          <button onClick={() => navigate('/gift-packs')} className="food-gallery-button">Shop Now</button>
        </div>
      </div>
    </div>
  );
}

export default FoodGallery;
