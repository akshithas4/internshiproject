import React from 'react';
import ourstoryread from './oustoryread.webp';
import ourstory1 from './ourstory1.webp';
import ourstory2 from './ourstory2.webp';
import ourstory3 from './ourstory3.webp';
import ourstory4 from './ourstory4.webp';
import Footer from './Footer';
import './OurStoryPage.css';

function OurStoryPage() {
  return (
    <div className="ourstory-page">
      <div className="ourstory-image-container">
        <img src={ourstoryread} alt="Our Story" className="ourstory-page-image" />
        <div className="ourstory-text-overlay">
          <p className="ourstory-brand">Vellanki Foods</p>
          <h1 className="ourstory-title">OUR STORY</h1>
          <p className="ourstory-estd">ESTD 1980</p>
        </div>
      </div>
      <div className="ourstory-info-band">
        <p className="ourstory-info-text">
          Do you remember the taste of pickles from Grandma's kitchen? Do you remember the excitement you felt when she made that special sweet just for you?
        </p>
      </div>
      <div className="ourstory-content-section">
        <div className="ourstory-images-left">
          <img src={ourstory1} alt="Our Story 1" className="ourstory-image-1" />
          <img src={ourstory2} alt="Our Story 2" className="ourstory-image-2" />
        </div>
        <div className="ourstory-text-right">
          <h2 className="ourstory-years-heading">25 years & counting</h2>
          <p className="ourstory-description">
            For over 25 plus years, Vellanki Foods has pursued a single goal – to bring back our grandmothers' recipes and introduce them to a new generation.
          </p>
          <p className="ourstory-description">
            In 1989, we realised that times were changing. With mothers beginning to work outside the home, it was increasingly difficult to invest the time and effort needed to prepare pickles and powders for the family. Home-made pickles were disappearing from the typical Telugu home.
          </p>
          <p className="ourstory-description">
            Beginning in a small way in Hyderabad, Vellanki Foods set out to bring our ancestors' pachadis and podis back to life. We started selling these traditional condiments to our patrons, helping them enjoy the spice that brings Telugu meals alive—without needing to prepare the intricate, time-consuming items themselves!
          </p>
          <p className="ourstory-description">
            As we grew, we began to expand our menu. By 2000, we were offering traditional Indian mithai and namkeen as well. We're especially known for our traditional South Indian sweets such as pootharekulu, bobbatlu, gavvalu and ariselu.
          </p>
        </div>
      </div>
      <div className="ourstory-grey-section">
        <div className="ourstory-text-left">
          <h2 className="ourstory-farm-heading">From the farm to the plate, from India to the world.</h2>
          <p className="ourstory-description">
            Quality, authenticity, transparency and honesty are our watchwords. Our own farms provide a number of the ingredients we use, including rice, gongura, tomatoes, and more. This helps us control the quality of our products, right from the ingredient selection process.
          </p>
          <p className="ourstory-description">
            Today, our loyal clientele is spread across the world, thanks to food that's artisanally produced with carefully chosen raw materials and rigorously followed traditional cooking techniques. We ensure that the food on your plate is always fresh, hygienic, and of the best quality. Just like from Grandma's kitchen!
          </p>
          <p className="ourstory-description">
            Our international presence is grounded in strong traditional values. With more than 60% of our workforce being women, and spearheaded by women leadership, we're proud to say that our company is able to empower women, both in the workplace and at home.
          </p>
          <p className="ourstory-description">
            From the date of our inception, Vellanki Foods has striven to produce the most delectable snacks, sweets and savouries. Come to us for great quality and homely flavours. Come to us for a taste of home.
          </p>
        </div>
        <div className="ourstory-images-right">
          <img src={ourstory3} alt="Our Story 3" className="ourstory-image-3" />
          <img src={ourstory4} alt="Our Story 4" className="ourstory-image-4" />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default OurStoryPage;
