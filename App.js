import React, { useState } from 'react';
import './App.css';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Flights from './components/Flights';
import Passengers from './components/Passengers';
import Bookings from './components/Bookings';
import Aircraft from './components/Aircraft';
import Crew from './components/Crew';
import Routes from './components/Routes';
import Reports from './components/Reports';
import Settings from './components/Settings';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setActiveTab('dashboard');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'flights':
        return <Flights />;
      case 'passengers':
        return <Passengers />;
      case 'bookings':
        return <Bookings />;
      case 'aircraft':
        return <Aircraft />;
      case 'crew':
        return <Crew />;
      case 'routes':
        return <Routes />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-top">
          <h1>✈️ Airline Management System</h1>
          <div className="user-info">
            <span>👤 {user?.username}</span>
            <span className="user-role">({user?.role})</span>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </div>
        </div>
        <nav className="nav-tabs">
          <button 
            className={activeTab === 'dashboard' ? 'active' : ''} 
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button 
            className={activeTab === 'flights' ? 'active' : ''} 
            onClick={() => setActiveTab('flights')}
          >
            ✈️ Flights
          </button>
          <button 
            className={activeTab === 'passengers' ? 'active' : ''} 
            onClick={() => setActiveTab('passengers')}
          >
            👤 Passengers
          </button>
          <button 
            className={activeTab === 'bookings' ? 'active' : ''} 
            onClick={() => setActiveTab('bookings')}
          >
            🎫 Bookings
          </button>
          <button 
            className={activeTab === 'aircraft' ? 'active' : ''} 
            onClick={() => setActiveTab('aircraft')}
          >
            🛩️ Aircraft
          </button>
          <button 
            className={activeTab === 'crew' ? 'active' : ''} 
            onClick={() => setActiveTab('crew')}
          >
            👨‍✈️ Crew
          </button>
          <button 
            className={activeTab === 'routes' ? 'active' : ''} 
            onClick={() => setActiveTab('routes')}
          >
            🗺️ Routes
          </button>
          <button 
            className={activeTab === 'reports' ? 'active' : ''} 
            onClick={() => setActiveTab('reports')}
          >
            📈 Reports
          </button>
          <button 
            className={activeTab === 'settings' ? 'active' : ''} 
            onClick={() => setActiveTab('settings')}
          >
            ⚙️ Settings
          </button>
        </nav>
      </header>
      <main className="app-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
