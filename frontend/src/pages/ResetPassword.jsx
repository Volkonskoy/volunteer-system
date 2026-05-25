import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { resetPassword } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await resetPassword(email, newPassword);
      setSuccess('Password has been reset successfully. You can now login.');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 glass-card animate-slide-up">
      <h2 className="text-3xl font-bold font-heading text-center text-white mb-2 drop-shadow-sm">Reset Password</h2>
      <p className="text-center text-gray-400 mb-6 text-sm">Enter your email and a new password</p>
      
      {error && <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl text-sm mb-4">{error}</div>}
      {success && <div className="bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 p-3 rounded-xl text-sm mb-4">{success}</div>}
      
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
          <label className="block text-sm font-medium text-gray-300 mb-1">New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="input-field"
            required
            minLength={6}
          />
        </div>
        <button type="submit" className="btn-primary w-full mt-6 py-3">
          Update Password
        </button>
      </form>
      <p className="text-center text-sm text-gray-400 mt-6">
        Remembered your password? <Link to="/login" className="text-brand-400 hover:text-brand-300 transition-colors">Login here</Link>
      </p>
    </div>
  );
};

export default ResetPassword;
