import vellankilogo from './vellankilogo.avif';

function Login() {
  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f5f5f5',
    padding: '20px'
  };

  const formContainerStyle = {
    background: 'white',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '400px'
  };

  const logoStyle = {
    textAlign: 'center',
    marginBottom: '30px'
  };

  const logoImageStyle = {
    height: '80px',
    width: 'auto'
  };

  const headingStyle = {
    textAlign: 'center',
    marginBottom: '30px',
    fontSize: '28px',
    color: '#333',
    fontWeight: '600'
  };

  const shoppingButtonStyle = {
    width: '100%',
    padding: '16px',
    background: '#6f42c1',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginBottom: '24px'
  };

  const dividerStyle = {
    display: 'flex',
    alignItems: 'center',
    margin: '24px 0',
    color: '#666',
    fontSize: '14px'
  };

  const dividerLineStyle = {
    flex: 1,
    height: '1px',
    background: '#ddd'
  };

  const dividerTextStyle = {
    padding: '0 16px',
    background: 'white'
  };

  const inputGroupStyle = {
    marginBottom: '20px'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    color: '#555',
    fontWeight: '500'
  };

  const inputStyle = {
    width: '100%',
    padding: '16px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px',
    boxSizing: 'border-box',
    outline: 'none'
  };

  const continueButtonStyle = {
    width: '100%',
    padding: '16px',
    background: '#333',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '16px'
  };

  return (
    <div style={containerStyle}>
      <div style={formContainerStyle}>
        <div style={logoStyle}>
          <img src={vellankilogo} alt="Vellanki Foods" style={logoImageStyle} />
        </div>
        
        <h1 style={headingStyle}>Sign in</h1>
        
        <button style={shoppingButtonStyle}>
          Continue with shopping
        </button>
        
        <div style={dividerStyle}>
          <div style={dividerLineStyle}></div>
          <span style={dividerTextStyle}>or</span>
          <div style={dividerLineStyle}></div>
        </div>
        
        <form>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Email</label>
            <input 
              type="email" 
              placeholder="Email" 
              style={inputStyle}
              required 
            />
          </div>
          
          <button type="submit" style={continueButtonStyle}>
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;