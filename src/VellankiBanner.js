import vellankiflavourimg from './vellankiflavourimg.jpg';
import './VellankiBanner.css';

function VellankiBanner() {
  return (
    <div className="vellanki-banner-container">
      <img src={vellankiflavourimg} alt="Vellanki Flavour of Home" className="vellanki-banner-image" />
      <div className="vellanki-banner-text">
        <div className="vellanki-banner-title">Vellanki</div>
        <div className="vellanki-banner-subtitle">Flavour of Home</div>
      </div>
    </div>
  );
}

export default VellankiBanner;