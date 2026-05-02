import diwaliSweets from './diwali_sweets.webp';
import diwaliCeleberation from './indian-festival.jpg';
import diwaliGift from './diwaligift.webp';
import './Blog.css';

function Blog() {
  return (
    <div className="blog-section">
      <div className="blog-container">
        <div className="blog-header">
          <p className="blog-subtitle">Our Stories</p>
          <h2 className="blog-title">Blog Posts</h2>
        </div>
        
        <div className="blog-grid">
          <div className="blog-card">
            <img src={diwaliSweets} alt="Diwali Sweets" className="blog-image" />
            <div className="blog-content">
              <h3 className="blog-card-title">Traditional Diwali Sweets</h3>
              <p className="blog-description">
                Celebrate the festival of lights with our authentic collection of traditional Diwali sweets. 
                From rich kaju katli to delicious motichoor laddu, each sweet is crafted with love and the 
                finest ingredients to bring joy to your festivities.
              </p>
              <a href="#" className="blog-link">Read More →</a>
            </div>
          </div>

          <div className="blog-card">
            <img src={diwaliCeleberation} alt="Diwali Celebration" className="blog-image" />
            <div className="blog-content">
              <h3 className="blog-card-title">Diwali Celebration Ideas</h3>
              <p className="blog-description">
                Make your Diwali celebration memorable with our guide to traditional festivities. 
                Learn about the significance of each ritual and discover new ways to celebrate 
                with family and friends while enjoying delicious homemade treats.
              </p>
              <a href="#" className="blog-link">Read More →</a>
            </div>
          </div>

          <div className="blog-card">
            <img src={diwaliGift} alt="Diwali Gifts" className="blog-image" />
            <div className="blog-content">
              <h3 className="blog-card-title">Perfect Diwali Gift Packs</h3>
              <p className="blog-description">
                Spread happiness this Diwali with our specially curated gift packs. 
                Each pack contains a variety of premium sweets and savories, beautifully 
                packaged to make your loved ones feel special during this auspicious festival.
              </p>
              <a href="#" className="blog-link">Read More →</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Blog;