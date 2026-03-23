import vellankiflavourimg from './vellankiflavourimg.jpg';

function VellankiBanner() {
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <img src={vellankiflavourimg} alt="Vellanki Flavour of Home" style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'white', fontSize: '48px', fontWeight: 'bold', textAlign: 'center' }}>
        <div>Vellanki</div>
        <div style={{ fontStyle: 'italic' }}>Flavour of Home</div>
      </div>
    </div>
  );
}

export default VellankiBanner;