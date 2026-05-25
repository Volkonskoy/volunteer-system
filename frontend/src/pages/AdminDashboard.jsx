import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import RequestCard from '../components/RequestCard';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const AdminDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [stats, setStats] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', category: 'food', priority: 'medium' });
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    fetchRequests();
    fetchVolunteers();
    fetchStats();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get('/requests');
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchVolunteers = async () => {
    try {
      const res = await api.get('/auth/volunteers');
      setVolunteers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await api.get('/requests/stats');
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    try {
      await api.post('/requests', formData);
      setFormData({ title: '', description: '', category: 'food', priority: 'medium' });
      setIsCreating(false);
      fetchRequests();
      fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
      try {
          await api.delete(`/requests/${id}`);
          fetchRequests();
          fetchStats();
      } catch (err) {
          console.error(err);
      }
  }

  const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6'];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center glass-card gap-4">
        <div>
          <h2 className="text-3xl font-bold font-heading text-white drop-shadow-sm">Admin Dashboard</h2>
          <p className="text-gray-400 mt-1">Manage requests, view statistics, and coordinate volunteers.</p>
        </div>
        <button 
          onClick={() => setIsCreating(!isCreating)} 
          className="btn-primary w-full md:w-auto"
        >
          {isCreating ? 'Cancel' : '+ New Request'}
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 animate-slide-up">
          <div className="glass-card flex flex-col items-center">
            <h3 className="text-xl font-bold text-white mb-4">Requests by Status</h3>
            <div className="w-full h-64">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={stats.statuses} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                    {stats.statuses.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="glass-card flex flex-col items-center">
            <h3 className="text-xl font-bold text-white mb-4">Requests by Category</h3>
            <div className="w-full h-64">
              <ResponsiveContainer>
                <BarChart data={stats.categories}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip cursor={{fill: '#e2e8f0', opacity: 0.1}} contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }} />
                  <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]}>
                    {stats.categories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {isCreating && (
        <form onSubmit={handleCreateRequest} className="glass-card space-y-4 animate-slide-up">
          <h3 className="text-xl font-semibold mb-4 text-white">Create New Request</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-300">Title</label>
              <input type="text" className="input-field" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-300">Category</label>
              <select className="input-field appearance-none bg-dark-900/80 cursor-pointer" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option value="food" className="bg-dark-800">Food</option>
                <option value="medicine" className="bg-dark-800">Medicine</option>
                <option value="logistics" className="bg-dark-800">Logistics</option>
              </select>
            </div>
          </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-300">Priority</label>
              <select className="input-field appearance-none bg-dark-900/80 cursor-pointer" value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
                <option value="low" className="bg-dark-800">Low</option>
                <option value="medium" className="bg-dark-800">Medium</option>
                <option value="high" className="bg-dark-800">High</option>
              </select>
            </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Description</label>
            <textarea className="input-field h-24 resize-none" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
          </div>
          <button type="submit" className="btn-primary w-full md:w-auto py-3 px-8 mt-2">Submit Request</button>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold font-heading mb-6 text-white">All Requests</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {requests.length === 0 && <p className="text-gray-400 bg-dark-900/40 p-4 rounded-xl text-center border border-white/5 col-span-full">No requests found.</p>}
            {requests.map(req => (
                <RequestCard 
                    key={req._id} 
                    request={req} 
                    currentRole="Admin"
                    onDelete={handleDelete}
                />
            ))}
            </div>
        </div>

        <div>
            <div className="glass-card sticky top-24">
                <h3 className="text-xl font-bold font-heading mb-4 text-white border-b border-white/10 pb-3">Active Volunteers</h3>
                {volunteers.length === 0 ? (
                    <p className="text-gray-400 text-sm">No volunteers available.</p>
                ) : (
                    <ul className="space-y-3">
                        {volunteers.map(vol => (
                            <li key={vol._id} className="flex flex-col p-4 border border-white/5 rounded-xl bg-dark-900/50 hover:bg-dark-900 transition-colors group">
                                <span className="font-medium text-gray-200 group-hover:text-brand-400 transition-colors">{vol.name}</span>
                                <span className="text-xs text-gray-500 mt-1">{vol.email}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
