import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
      setUser(currentUser);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const handleBackHome = () => {
    navigate('/');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1 className="profile-title">User Profile</h1>

        <div className="profile-fields">
          <div className="profile-field">
            <div className="profile-field-label">First Name</div>
            <div className="profile-field-value">{user.firstName}</div>
          </div>

          <div className="profile-field">
            <div className="profile-field-label">Last Name</div>
            <div className="profile-field-value">{user.lastName}</div>
          </div>

          <div className="profile-field">
            <div className="profile-field-label">Email</div>
            <div className="profile-field-value">{user.email}</div>
          </div>

          <div className="profile-field">
            <div className="profile-field-label">Phone Number</div>
            <div className="profile-field-value">{user.phone}</div>
          </div>
        </div>

        <div className="profile-buttons">
          <button className="profile-back-btn" onClick={handleBackHome}>
            Back to Home
          </button>

          <button className="profile-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
