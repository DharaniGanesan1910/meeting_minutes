import React from 'react';
import { useNavigate } from 'react-router-dom';
import './styles.css';

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/upload'); // Navigates to UploadPage
  };

  return (
    <div className="container">
      <h1>Meeting Minutes Generator</h1>
      <div className="login-card">
        <input type="text" placeholder="Username or Email" />
        <input type="password" placeholder="Password" />
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default LoginPage;
