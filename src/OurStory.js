import { useNavigate } from 'react-router-dom';
import './OurStory.css';

function OurStory() {
  const navigate = useNavigate();

  return (
    <div className="our-story-container">
      <p className="our-story-subtitle">Vellanki Foods</p>
      <h1 className="our-story-title">OUR STORY</h1>
      <p className="our-story-description">
        Vellanki Foods was established in 1950 with a vision to bring authentic traditional Indian sweets 
        and savories to every household. Starting as a small family business in Hyderabad, we have grown 
        into a trusted name known for quality, taste, and tradition. Our recipes have been passed down 
        through generations, ensuring that every bite takes you back to the authentic flavors of India. 
        With over 70 years of experience, we continue to serve our customers with the same passion and 
        dedication that our founders started with.
      </p>
      <button className="our-story-button" onClick={() => navigate('/our-story')}>
        Read More
      </button>
    </div>
  );
}

export default OurStory;
