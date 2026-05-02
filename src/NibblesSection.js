import nibbles1 from './nibbles1.webp';
import nibbles2 from './nibbles2.webp';
import { useNavigate } from 'react-router-dom';
import './NibblesSection.css';

function NibblesSection() {
  const navigate = useNavigate();

  return (
    <div className="nibbles-container">
      <div className="nibbles-left-image">
        <img src={nibbles2} alt="Nibbles 2" className="nibbles-back-image" />
        <img src={nibbles1} alt="Nibbles 1" className="nibbles-front-image" />
      </div>

      <div className="nibbles-right-content">
        <h2 className="nibbles-heading">4pm Nibbles</h2>
        <p className="nibbles-paragraph">
          4pm? Time for evening chai – and a delicious namkeen to go with it! Try our traditional South Indian snacks. 
          Whether you're relaxing in solitude on your balcony, enjoying the rain, or hosting a large and boisterous 
          evening get-together, make sure you're stocked up on your favourite snacks, like our traditional Telugu-style 
          namkeen, such as vampoosa, muruku, chegodi and Telangana chekkalu. These light snacks are protein rich and 
          utterly delicious, especially with a cup of strong tea or coffee!
        </p>
        <p className="nibbles-paragraph">
          If you're looking for a more filling snack, try our old-style railway onion samosa. This is one of our 
          specialities and a universal crowd pleaser! We offer a wide variety of exclusive retro snacks that come 
          from a simpler time. These old-school snacks include tepala chekkalu, moong dal muruku and of course, 
          the railway onion samosa.
        </p>
        <button className="nibbles-button" onClick={() => navigate('/namkeen')}>SHOP NOW</button>
      </div>
    </div>
  );
}

export default NibblesSection;