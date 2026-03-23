import diwaliSweets from './diwali_sweets.webp';
import diwaliCeleberation from './indian-festival.jpg';
import diwaliGift from './diwaligift.webp';

function Blog() {
  return (
    <div style={{ padding: '50px', background: 'white' }}>
      <h2 style={{ textAlign: 'center', fontSize: '36px', marginBottom: '40px' }}>Blog Posts</h2>
      
      <div style={{ display: 'flex', gap: '30px', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <img src={diwaliSweets} alt="Diwali Sweets" style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px' }} />
          <h3 style={{ fontSize: '24px', marginBottom: '15px', marginTop: '20px' }}>Traditional Diwali Sweets</h3>
          <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#666' }}>
            Celebrate the festival of lights with our authentic collection of traditional Diwali sweets. 
            From rich kaju katli to delicious motichoor laddu, each sweet is crafted with love and the 
            finest ingredients to bring joy to your festivities.
          </p>
        </div>

        <div style={{ width: '1px', background: '#ddd', height: '400px', margin: '0 15px' }}></div>

        <div style={{ flex: 1, textAlign: 'center' }}>
          <img src={diwaliCeleberation} alt="Diwali Celebration" style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px' }} />
          <h3 style={{ fontSize: '24px', marginBottom: '15px', marginTop: '20px' }}>Diwali Celebration Ideas</h3>
          <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#666' }}>
            Make your Diwali celebration memorable with our guide to traditional festivities. 
            Learn about the significance of each ritual and discover new ways to celebrate 
            with family and friends while enjoying delicious homemade treats.
          </p>
        </div>

        <div style={{ width: '1px', background: '#ddd', height: '400px', margin: '0 15px' }}></div>

        <div style={{ flex: 1, textAlign: 'center' }}>
          <img src={diwaliGift} alt="Diwali Gifts" style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px' }} />
          <h3 style={{ fontSize: '24px', marginBottom: '15px', marginTop: '20px' }}>Perfect Diwali Gift Packs</h3>
          <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#666' }}>
            Spread happiness this Diwali with our specially curated gift packs. 
            Each pack contains a variety of premium sweets and savories, beautifully 
            packaged to make your loved ones feel special during this auspicious festival.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Blog;