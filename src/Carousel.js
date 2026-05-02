import { useState, useEffect } from 'react';
import newbanner from './newbanner.webp';
import giftbannernew from './giftbannernew.webp';
import hamperbanner from './hamperbanner.webp';
import './Carousel.css';

function Carousel() {
  const [current, setCurrent] = useState(0);
  const images = [newbanner, giftbannernew, hamperbanner];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((current + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  });

  const previous = () => {
    if (current === 0) {
      setCurrent(images.length - 1);
    } else {
      setCurrent(current - 1);
    }
  };

  const next = () => {
    if (current === images.length - 1) {
      setCurrent(0);
    } else {
      setCurrent(current + 1);
    }
  };

  return (
    <div className="carousel-container">
      <button onClick={previous} className="carousel-button carousel-button-prev">
        ‹
      </button>

      <img src={images[current]} alt="banner" className="carousel-image" />

      <button onClick={next} className="carousel-button carousel-button-next">
        ›
      </button>

      <div className="carousel-dots">
        {images.map((img, index) => (
          <button 
            key={index} 
            onClick={() => setCurrent(index)} 
            className={`carousel-dot ${current === index ? 'carousel-dot-active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;
