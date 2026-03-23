import amazon from './amazon.webp';
import swiggy from './swiggy.webp';
import zomato from './zomato.webp';
import insane from './insane.webp';
import instamart from './instamart.webp';

function Online() {
  return (
    <div style={{ background: '#f5f5f5', padding: '50px', textAlign: 'center' }}>
      <h2 style={{ fontSize: '36px', marginBottom: '40px', color: '#333' }}>
        Also available on
      </h2>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '40px', maxWidth: '1000px', margin: '0 auto' }}>
        <img src={amazon} alt="Amazon" style={{ height: '100px', objectFit: 'contain' }} />
        <img src={swiggy} alt="Swiggy" style={{ height: '100px', objectFit: 'contain' }} />
        <img src={zomato} alt="Zomato" style={{ height: '100px', objectFit: 'contain' }} />
        <img src={insane} alt="Insane" style={{ height: '100px', objectFit: 'contain' }} />
        <img src={instamart} alt="Instamart" style={{ height: '100px', objectFit: 'contain' }} />
      </div>
    </div>
  );
}

export default Online;