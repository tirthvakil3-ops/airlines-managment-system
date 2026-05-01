// filepath: src/components/Login.js
import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate login validation
    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        onLogin({ username, role: 'Administrator' });
      } else if (username === 'store' && password === 'store123') {
        onLogin({ username, role: 'Store Keeper' });
      } else if (username && password) {
        onLogin({ username, role: 'User' });
      } else {
        setError('Invalid credentials. Try admin/admin123');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>✈️</h1>
          <h2>Airline Management System</h2>
          <p>Secure Login</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="btn-login" disabled={isLoading}>
            {isLoading ? 'Authenticating...' : 'Login'}
          </button>
        </form>
        <div className="login-hint">
          <p>Demo Credentials:</p>
          <code>admin / admin123</code>
        </div>
      </div>
    </div>
  );
};

export default Login;