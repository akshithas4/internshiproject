import sweetimg from './sweetimg.webp';
import namkeenimg from './namkeenimg.jpg';
import picklesimg from './picklesimg.webp';
import dailyessentialimg from './dailyessentialimg.webp';
import chillipowderimg from './chillipowderimg.webp';
import giftvellankiimg from './giftvellankiimg.webp';
import { useNavigate } from 'react-router-dom';

function FoodGallery() {
  const navigate = useNavigate();

  const containerStyle = {
    padding: '50px',
    background: 'white'
  };

  const rowStyle = {
    display: 'flex',
    gap: '20px',
    marginBottom: '20px'
  };

  const itemStyle = {
    flex: 1,
    position: 'relative'
  };

  const imageStyle = {
    width: '100%',
    height: '300px',
    cursor: 'pointer'
  };

  const textStyle = {
    position: 'absolute',
    top: '40%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    color: 'white',
    fontSize: '24px'
  };

  const buttonStyle = {
    position: 'absolute',
    top: '60%',
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'white',
    color: 'black',
    border: 'none',
    padding: '10px 20px',
    cursor: 'pointer'
  };

  return (
    <div style={containerStyle}>
      <div style={rowStyle}>
        <div style={itemStyle}>
          <img src={sweetimg} alt="Sweets" style={imageStyle} onClick={() => navigate('/sweets')} />
          <div style={textStyle}>Sweets</div>
          <button onClick={() => navigate('/sweets')} style={buttonStyle}>Shop Now</button>
        </div>

        <div style={itemStyle}>
          <img src={namkeenimg} alt="Namkeen" style={imageStyle} onClick={() => navigate('/namkeen')} />
          <div style={textStyle}>Namkeen</div>
          <button onClick={() => navigate('/namkeen')} style={buttonStyle}>Shop Now</button>
        </div>

        <div style={itemStyle}>
          <img src={picklesimg} alt="Pickles" style={imageStyle} onClick={() => navigate('/pickles')} />
          <div style={textStyle}>Pickles</div>
          <button onClick={() => navigate('/pickles')} style={buttonStyle}>Shop Now</button>
        </div>
      </div>

      <div style={rowStyle}>
        <div style={itemStyle}>
          <img src={dailyessentialimg} alt="Daily Essential" style={imageStyle} onClick={() => navigate('/daily-essentials')} />
          <div style={textStyle}>Daily Essential</div>
          <button onClick={() => navigate('/daily-essentials')} style={buttonStyle}>Shop Now</button>
        </div>

        <div style={itemStyle}>
          <img src={chillipowderimg} alt="Chilli Powder" style={imageStyle} onClick={() => navigate('/chilli-powder')} />
          <div style={textStyle}>Chilli Powder</div>
          <button onClick={() => navigate('/chilli-powder')} style={buttonStyle}>Shop Now</button>
        </div>

        <div style={itemStyle}>
          <img src={giftvellankiimg} alt="Gift" style={imageStyle} onClick={() => navigate('/gift-packs')} />
          <div style={textStyle}>Gift</div>
          <button onClick={() => navigate('/gift-packs')} style={buttonStyle}>Shop Now</button>
        </div>
      </div>
    </div>
  );
}

export default FoodGallery;
