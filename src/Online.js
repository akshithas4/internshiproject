import amazon from './amazon.webp';
import swiggy from './swiggy.webp';
import zomato from './zomato.webp';
import insane from './insane.webp';
import instamart from './instamart.webp';
import './Online.css';

function Online() {
  return (
    <div className="online-section">
      <h2 className="online-title">
        Also available on
      </h2>
      
      <div className="online-logos-container">
        <img src={amazon} alt="Amazon" className="online-logo" />
        <img src={swiggy} alt="Swiggy" className="online-logo" />
        <img src={zomato} alt="Zomato" className="online-logo" />
        <img src={insane} alt="Insane" className="online-logo" />
        <img src={instamart} alt="Instamart" className="online-logo" />
      </div>
    </div>
  );
}

export default Online;