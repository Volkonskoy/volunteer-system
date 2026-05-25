import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-panel border-b-0 border-t-0 rounded-b-3xl mx-4 mt-2 sticky top-2 z-50">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <h1 className="text-2xl font-bold font-heading gradient-text tracking-wide drop-shadow-sm">
              <Link to={user?.role === 'Admin' ? '/admin' : '/volunteer'}>
                FocusGuard
              </Link>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-gray-300 font-medium text-sm hidden sm:inline-block">
                  Hello, {user.name} <span className="text-brand-400 opacity-80 decoration-brand-400">({user.role})</span>
                </span>
                <button 
                  onClick={handleLogout}
                  className="btn-secondary text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-300 hover:text-white font-medium text-sm transition-colors">Login</Link>
                <Link to="/register" className="btn-primary text-sm px-5">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
