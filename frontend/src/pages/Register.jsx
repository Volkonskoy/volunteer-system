import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Volunteer'
  });
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData.name, formData.email, formData.password, formData.role);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 glass-card animate-slide-up">
      <h2 className="text-3xl font-heading font-bold text-center text-white mb-2 drop-shadow-sm">Create Account</h2>
      <p className="text-center text-gray-400 mb-6 text-sm">Join FocusGuard today</p>
      {error && <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl text-sm mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="input-field appearance-none bg-dark-900/80 cursor-pointer"
          >
            <option value="Volunteer" className="bg-dark-800">Volunteer</option>
            <option value="Admin" className="bg-dark-800">Admin (Coordinator)</option>
          </select>
        </div>
        <button type="submit" className="btn-primary w-full mt-6 py-3">
          Sign Up
        </button>
      </form>
      <p className="text-center text-sm text-gray-400 mt-6">
        Already have an account? <Link to="/login" className="text-brand-400 hover:text-brand-300 transition-colors">Login here</Link>
      </p>
    </div>
  );
};

export default Register;
