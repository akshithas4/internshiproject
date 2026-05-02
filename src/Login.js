import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import vellankilogo from './vellankilogo.avif';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.length === 0) {
      const defaultUser = {
        email: 'akshithas024@gmail.com',
        password: '1234',
        firstName: 'Akshitha',
        lastName: 'S',
        phone: '1223334444'
      };
      localStorage.setItem('users', JSON.stringify([defaultUser]));
    }
  }, []);

  const validatePassword = (pass) => {
    const hasUpperCase = /[A-Z]/.test(pass);
    const hasLowerCase = /[a-z]/.test(pass);
    const hasNumber = /\d/.test(pass);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    const isLengthValid = pass.length >= 8;

    if (!isLengthValid) {
      return 'Password must be at least 8 characters long';
    }
    if (!hasUpperCase) {
      return 'Password must contain at least one uppercase letter';
    }
    if (!hasLowerCase) {
      return 'Password must contain at least one lowercase letter';
    }
    if (!hasNumber) {
      return 'Password must contain at least one number';
    }
    if (!hasSpecialChar) {
      return 'Password must contain at least one special character (!@#$%^&*...)';
    }
    return '';
  };

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    if (isSignUp && newEmail && !newEmail.endsWith('@gmail.com')) {
      setEmailError('Invalid email. Only Gmail addresses are allowed.');
    } else {
      setEmailError('');
    }
  };

  const handlePhoneChange = (e) => {
    const newPhone = e.target.value;
    setPhone(newPhone);
    if (isSignUp && newPhone) {
      if (newPhone.length !== 10 || !/^\d+$/.test(newPhone)) {
        setPhoneError('Invalid phone number. Must be exactly 10 digits.');
      } else {
        setPhoneError('');
      }
    } else {
      setPhoneError('');
    }
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    if (isSignUp && newPassword) {
      setPasswordError(validatePassword(newPassword));
    } else {
      setPasswordError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignUp) {
      if (emailError || phoneError || passwordError) {
        return;
      }

      if (email.trim() && password.trim() && firstName.trim() && lastName.trim() && phone.trim()) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userExists = users.find(user => user.email === email);
        
        if (userExists) {
          setEmailError('Email already registered. Please sign in.');
          return;
        }
        
        const newUser = {
          email,
          password,
          firstName,
          lastName,
          phone
        };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        navigate('/');
      }
    } else {
      if (email.trim() && password.trim()) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
          localStorage.setItem('currentUser', JSON.stringify(user));
          navigate('/');
        } else {
          setEmailError('Invalid email or password');
        }
      }
    }
  };

  const handleShoppingClick = () => {
    navigate('/');
  };

  const toggleSignUp = () => {
    setIsSignUp(!isSignUp);
    setEmailError('');
    setPhoneError('');
    setPasswordError('');
    setEmail('');
    setPassword('');
    setFirstName('');
    setLastName('');
    setPhone('');
  };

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

  const errorStyle = {
    marginTop: '8px',
    fontSize: '12px',
    color: '#dc3545'
  };

  return (
    <div style={containerStyle}>
      <div style={formContainerStyle}>
        <div style={logoStyle}>
          <img src={vellankilogo} alt="Vellanki Foods" style={logoImageStyle} />
        </div>
        
        <h1 style={headingStyle}>{isSignUp ? 'Sign up' : 'Sign in'}</h1>
        
        <button style={shoppingButtonStyle} onClick={handleShoppingClick}>
          Continue with shopping
        </button>
        
        <div style={dividerStyle}>
          <div style={dividerLineStyle}></div>
          <span style={dividerTextStyle}>or</span>
          <div style={dividerLineStyle}></div>
        </div>
        
        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <>
              <div style={inputGroupStyle}>
                <label style={labelStyle}>First Name</label>
                <input 
                  type="text" 
                  placeholder="First Name" 
                  style={inputStyle}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required 
                />
              </div>
              
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Last Name</label>
                <input 
                  type="text" 
                  placeholder="Last Name" 
                  style={inputStyle}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required 
                />
              </div>
              
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Phone</label>
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  style={inputStyle}
                  value={phone}
                  onChange={handlePhoneChange}
                  required 
                />
                {phoneError && (
                  <div style={errorStyle}>
                    {phoneError}
                  </div>
                )}
              </div>
            </>
          )}
          
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Email</label>
            <input 
              type="email" 
              placeholder="Email" 
              style={inputStyle}
              value={email}
              onChange={handleEmailChange}
              required 
            />
            {emailError && (
              <div style={errorStyle}>
                {emailError}
              </div>
            )}
          </div>
          
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Password</label>
            <input 
              type="password" 
              placeholder="Password" 
              style={inputStyle}
              value={password}
              onChange={handlePasswordChange}
              required 
            />
            {isSignUp && passwordError && (
              <div style={errorStyle}>
                {passwordError}
              </div>
            )}
          </div>
          
          <button type="submit" style={continueButtonStyle}>
            {isSignUp ? 'Sign Up' : 'Continue'}
          </button>
          
          <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '14px', color: '#666' }}>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            <span 
              onClick={toggleSignUp}
              style={{ 
                color: '#6f42c1', 
                cursor: 'pointer', 
                marginLeft: '5px',
                fontWeight: '600'
              }}
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
