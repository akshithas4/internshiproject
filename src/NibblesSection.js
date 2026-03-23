import nibbles1 from './nibbles1.webp';
import nibbles2 from './nibbles2.webp';

function NibblesSection() {
  const containerStyle = {
    display: 'flex',
    padding: '60px 40px',
    background: 'white',
    gap: '80px',
    alignItems: 'flex-start',
    maxWidth: '1400px',
    margin: '0 auto'
  };

  const leftImageStyle = {
    flex: '0 0 500px',
    position: 'relative',
    height: '700px'
  };

  const frontImageStyle = {
    position: 'absolute',
    width: '350px',
    height: '450px',
    objectFit: 'cover',
    zIndex: 2,
    top: '0',
    left: '0'
  };

  const backImageStyle = {
    position: 'absolute',
    width: '350px',
    height: '450px',
    objectFit: 'cover',
    zIndex: 1,
    top: '80px',
    right: '0'
  };

  const rightContentStyle = {
    flex: 1,
    paddingLeft: '40px',
    paddingTop: '0',
    textAlign: 'left'
  };

  const headingStyle = {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '30px',
    color: '#333',
    lineHeight: '1.2'
  };

  const paragraphStyle = {
    fontSize: '16px',
    lineHeight: '1.8',
    color: '#555',
    marginBottom: '25px',
    textAlign: 'justify'
  };

  const buttonStyle = {
    background: 'transparent',
    color: '#666',
    padding: '10px 0',
    border: 'none',
    fontSize: '14px',
    fontWeight: 'normal',
    cursor: 'pointer',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginTop: '20px',
    textDecoration: 'underline'
  };

  return (
    <div style={containerStyle}>
      <div style={leftImageStyle}>
        <img src={nibbles2} alt="Nibbles 2" style={backImageStyle} />
        <img src={nibbles1} alt="Nibbles 1" style={frontImageStyle} />
      </div>

      <div style={rightContentStyle}>
        <h2 style={headingStyle}>4pm Nibbles</h2>
        <p style={paragraphStyle}>
          4pm? Time for evening chai – and a delicious namkeen to go with it! Try our traditional South Indian snacks. 
          Whether you're relaxing in solitude on your balcony, enjoying the rain, or hosting a large and boisterous 
          evening get-together, make sure you're stocked up on your favourite snacks, like our traditional Telugu-style 
          namkeen, such as vampoosa, muruku, chegodi and Telangana chekkalu. These light snacks are protein rich and 
          utterly delicious, especially with a cup of strong tea or coffee!
        </p>
        <p style={paragraphStyle}>
          If you're looking for a more filling snack, try our old-style railway onion samosa. This is one of our 
          specialities and a universal crowd pleaser! We offer a wide variety of exclusive retro snacks that come 
          from a simpler time. These old-school snacks include tepala chekkalu, moong dal muruku and of course, 
          the railway onion samosa.
        </p>
        <button style={buttonStyle}>SHOP NOW</button>
      </div>
    </div>
  );
}

export default NibblesSection;