import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import RequestCard from '../components/RequestCard';

const VolunteerWorkspace = () => {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState({ category: '', priority: '' });
  const [completionData, setCompletionData] = useState({ activeRequestId: null, file: null, comment: '' });

  useEffect(() => {
    fetchRequests();
  }, [filter]);

  const fetchRequests = async () => {
    try {
      let url = '/requests?';
      if (filter.category) url += `category=${filter.category}&`;
      if (filter.priority) url += `priority=${filter.priority}`;
      
      const res = await api.get(url);
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClaim = async (id) => {
    try {
      await api.put(`/requests/${id}/claim`);
      fetchRequests();
    } catch (err) {
      alert(err.response?.data?.message || 'Error claiming task');
    }
  };

  const initCompleteData = (request) => {
    setCompletionData({ activeRequestId: request._id, file: null, comment: '' });
  };

  const submitCompletion = async (e) => {
    e.preventDefault();
    if (!completionData.activeRequestId) return;

    try {
      const formData = new FormData();
      if (completionData.comment) formData.append('report_comment', completionData.comment);
      if (completionData.file) formData.append('photo', completionData.file);

      // using native fetch or axios with specific headers
      await api.put(`/requests/${completionData.activeRequestId}/complete`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setCompletionData({ activeRequestId: null, file: null, comment: '' });
      fetchRequests();
    } catch (err) {
      alert(err.response?.data?.message || 'Error completing task');
    }
  };

  const activeTasks = requests.filter(r => r.status === 'in progress' && r.volunteer_id?._id === window.localStorage.getItem('userId'));
  const availableTasks = requests.filter(r => r.status === 'open');
  const completedTasks = requests.filter(r => r.status === 'completed' && r.volunteer_id?._id === window.localStorage.getItem('userId'))

  return (
    <div className="space-y-8 animate-fade-in relative">
      {/* Modal for reporting completion */}
      {completionData.activeRequestId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="glass-card w-full max-w-md animate-slide-up">
            <h3 className="text-xl font-bold text-white mb-4">Complete Task & Submit Report</h3>
            <form onSubmit={submitCompletion} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-300">Photo Proof (optional we strongly recommend)</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={e => setCompletionData({...completionData, file: e.target.files[0]})}
                  className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-500/20 file:text-brand-400 hover:file:bg-brand-500/30 cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-300">Comment</label>
                <textarea 
                  className="input-field h-24 resize-none" 
                  placeholder="How did it go?"
                  value={completionData.comment} 
                  onChange={e => setCompletionData({...completionData, comment: e.target.value})} 
                />
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button 
                  type="button" 
                  className="px-4 py-2 bg-gray-500/10 text-gray-400 rounded-lg shrink-0 hover:bg-gray-500/20 transition-colors"
                  onClick={() => setCompletionData({ activeRequestId: null, file: null, comment: '' })}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">Submit & Complete</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="glass-card flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
           <h2 className="text-3xl font-bold font-heading text-white drop-shadow-sm">Volunteer Workspace</h2>
           <p className="text-gray-400 mt-1">Find and manage your aid requests.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <select 
            className="input-field max-w-[150px] appearance-none bg-dark-900/80 cursor-pointer"
            value={filter.category}
            onChange={(e) => setFilter({...filter, category: e.target.value})}
          >
            <option value="" className="bg-dark-800">All Categories</option>
            <option value="food" className="bg-dark-800">Food</option>
            <option value="medicine" className="bg-dark-800">Medicine</option>
            <option value="logistics" className="bg-dark-800">Logistics</option>
          </select>
          <select 
            className="input-field max-w-[150px] appearance-none bg-dark-900/80 cursor-pointer"
            value={filter.priority}
            onChange={(e) => setFilter({...filter, priority: e.target.value})}
          >
            <option value="" className="bg-dark-800">All Priorities</option>
            <option value="low" className="bg-dark-800">Low</option>
            <option value="medium" className="bg-dark-800">Medium</option>
            <option value="high" className="bg-dark-800">High</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
              <h3 className="text-2xl font-bold font-heading mb-6 text-emerald-400">Open Requests</h3>
              <div className="space-y-4">
                {availableTasks.length === 0 && <p className="text-gray-400 glass-card text-center border-white/5 bg-dark-800/20">No open requests available.</p>}
                {availableTasks.map(req => (
                    <RequestCard 
                        key={req._id} 
                        request={req} 
                        currentRole="Volunteer"
                        onClaim={handleClaim}
                        onComplete={initCompleteData}
                    />
                ))}
              </div>
          </div>
          <div>
              <h3 className="text-2xl font-bold font-heading mb-6 text-brand-400">Your Active Tasks</h3>
              <div className="space-y-4 mb-10">
                {activeTasks.length === 0 && <p className="text-gray-400 glass-card text-center border-white/5 bg-dark-800/20">You have no active tasks right now.</p>}
                {activeTasks.map(req => (
                    <RequestCard 
                        key={req._id} 
                        request={req} 
                        currentRole="Volunteer"
                        onClaim={handleClaim}
                        onComplete={initCompleteData}
                    />
                ))}
              </div>

              <h3 className="text-xl font-bold font-heading mb-4 text-gray-500">Your Completed Tasks</h3>
              <div className="space-y-4 opacity-75">
                {completedTasks.length === 0 && <p className="text-gray-500 glass-card text-center text-sm border-white/5 bg-dark-800/10">No completed tasks yet.</p>}
                {completedTasks.map(req => (
                    <RequestCard 
                        key={req._id} 
                        request={req} 
                        currentRole="Volunteer"
                    />
                ))}
              </div>
          </div>
      </div>
    </div>
  );
};

export default VolunteerWorkspace;
