import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password);
      // user.id hack to save it for simple checks
      localStorage.setItem('userId', user.id); 
      if (user.role === 'Admin') {
        navigate('/admin');
      } else {
        navigate('/volunteer');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 glass-card animate-slide-up">
      <h2 className="text-3xl font-bold font-heading text-center text-white mb-2 drop-shadow-sm">Welcome Back</h2>
      <p className="text-center text-gray-400 mb-6 text-sm">Sign in to your account</p>
      {error && <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl text-sm mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-field"
            required
          />
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <label className="block text-sm font-medium text-gray-300">Password</label>
            <Link to="/forgot-password" className="text-sm text-brand-400 hover:text-brand-300 transition-colors">Forgot password?</Link>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
            required
          />
        </div>
        <button type="submit" className="btn-primary w-full mt-6 py-3">
          Sign In
        </button>
      </form>
      <p className="text-center text-sm text-gray-400 mt-6">
        Don't have an account? <Link to="/register" className="text-brand-400 hover:text-brand-300 transition-colors">Register here</Link>
      </p>
    </div>
  );
};

export default Login;
