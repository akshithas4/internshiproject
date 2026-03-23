import { useState, useEffect } from 'react';
import newbanner from './newbanner.webp';
import giftbannernew from './giftbannernew.webp';
import hamperbanner from './hamperbanner.webp';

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
    <div style={{ position: 'relative', width: '100%' }}>
      <div onClick={previous} style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'white', fontSize: '60px', cursor: 'pointer', zIndex: 10, userSelect: 'none' }}>
        ‹
      </div>

      <img src={images[current]} alt="banner" style={{ width: '100%', height: '500px', objectFit: 'cover' }} />

      <div onClick={next} style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', color: 'white', fontSize: '60px', cursor: 'pointer', zIndex: 10, userSelect: 'none' }}>
        ›
      </div>

      <div style={{ textAlign: 'center', padding: '10px' }}>
        {images.map((img, index) => (
          <span key={index} onClick={() => setCurrent(index)} style={{ width: '10px', height: '10px', margin: '5px', borderRadius: '50%', background: current === index ? 'black' : 'gray', display: 'inline-block', cursor: 'pointer' }} />
        ))}
      </div>
    </div>
  );
}

export default Carousel;
