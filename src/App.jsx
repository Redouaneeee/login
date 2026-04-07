import React, { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import './App.css';

function App() {
  const [showLogin, setShowLogin] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (token, userData) => {
    localStorage.setItem('token', token);
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
  };

  // Show dashboard when logged in
  if (isAuthenticated) {
    return (
      <div className="app">
        <div className="dashboard">
          <div className="dashboard-card">
            <h1>Welcome, {user?.name || user?.email}!</h1>
            <p>You have successfully logged in to your account.</p>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show login/register forms when not logged in
  return (
    <div className="app">
      {showLogin ? (
        <Login 
          onLogin={handleLogin} 
          onSwitchToRegister={() => setShowLogin(false)}
        />
      ) : (
        <Register 
          onRegister={handleLogin} 
          onSwitchToLogin={() => setShowLogin(true)}
        />
      )}
    </div>
  );
}

export default App;