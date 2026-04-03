import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Annotation from './pages/Annotation';
import Pricing from './pages/Pricing';
import Auth from './pages/Auth';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const userData = localStorage.getItem('user');
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen bg-gray-900 text-white">Loading...</div>;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-gray-100">
        {user && (
          <nav className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold">Constitutional Video Analysis</h1>
            <div className="flex items-center gap-6">
              <span className="text-sm text-gray-400">{user.email}</span>
              <span className="bg-blue-600 px-3 py-1 rounded text-xs font-bold">{user.subscription_tier.toUpperCase()}</span>
              <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm">
                Logout
              </button>
            </div>
          </nav>
        )}

        <Routes>
          <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <Auth setUser={setUser} />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/auth" />} />
          <Route path="/annotation" element={user ? <Annotation /> : <Navigate to="/auth" />} />
          <Route path="/pricing" element={<Pricing user={user} setUser={setUser} />} />
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Navigate to="/auth" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
