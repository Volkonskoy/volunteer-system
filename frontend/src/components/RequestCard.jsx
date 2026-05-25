import React from 'react';

const RequestCard = ({ request, onClaim, onComplete, onDelete, currentRole }) => {
  const priorityColor = {
    low: 'bg-green-500/20 text-green-400 border border-green-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
    high: 'bg-red-500/20 text-red-400 border border-red-500/30'
  }[request.priority];

  const statusColor = {
    open: 'bg-brand-500/20 text-brand-400 border border-brand-500/30',
    'in progress': 'bg-orange-500/20 text-orange-400 border border-orange-500/30',
    completed: 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
  }[request.status];

  return (
    <div className="bg-dark-800/40 rounded-xl border border-white/5 p-5 hover:bg-dark-800/60 transition-all backdrop-blur-md group">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-100 group-hover:text-brand-400 transition-colors">{request.title}</h3>
        <div className="flex gap-2">
           <span className={`px-2 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${targetColor(request.category)}`}>
            {request.category}
          </span>
        </div>
      </div>
      <p className="text-gray-300 text-sm mb-4 line-clamp-3">{request.description}</p>
      
      <div className="flex flex-wrap items-center gap-2 mb-4 text-xs">
        <span className={`px-2 py-1 rounded w-fit capitalize font-medium ${priorityColor}`}>
          Priority: {request.priority}
        </span>
        <span className={`px-2 py-1 rounded w-fit capitalize font-medium ${statusColor}`}>
          Status: {request.status}
        </span>
      </div>
      
      <div className="text-xs text-gray-500 mb-4">
          <p>Created by: <span className="text-gray-400">{request.creator_id?.name || 'Unknown'}</span></p>
          {request.volunteer_id && <p>Assigned to: <span className="text-gray-400">{request.volunteer_id.name}</span></p>}
      </div>

      {request.status === 'completed' && (request.report_photo_url || request.report_comment) && (
        <div className="mt-4 p-4 bg-dark-900/50 rounded-lg border border-white/5">
          <h4 className="text-sm font-semibold text-gray-300 mb-2">Report Details</h4>
          {request.report_comment && <p className="text-sm text-gray-400 italic mb-2">"{request.report_comment}"</p>}
          {request.report_photo_url && (
            <a href={`http://localhost:5000${request.report_photo_url}`} target="_blank" rel="noopener noreferrer">
              <img 
                src={`http://localhost:5000${request.report_photo_url}`} 
                alt="Report" 
                className="w-full h-32 object-cover rounded border border-white/10 hover:opacity-80 transition-opacity cursor-pointer"
              />
            </a>
          )}
        </div>
      )}

      <div className="flex justify-end gap-2 mt-2 pt-4 border-t border-white/5">
        {currentRole === 'Volunteer' && request.status === 'open' && (
          <button onClick={() => onClaim(request._id)} className="btn-primary text-sm w-full">
            Claim Task
          </button>
        )}
        {currentRole === 'Volunteer' && request.status === 'in progress' && request.volunteer_id?._id === window.localStorage.getItem('userId') && (
           <button onClick={() => onComplete(request)} className="px-4 py-2 bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 font-medium rounded-lg hover:bg-emerald-500/30 transition-colors text-sm w-full">
             Mark as Completed
           </button>
        )}
        {currentRole === 'Admin' && (
          <>
             <button onClick={() => onDelete(request._id)} className="px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-500 hover:bg-red-500/20 font-medium rounded-lg w-full transition-colors text-sm">
               Delete
             </button>
          </>
        )}
      </div>
    </div>
  );
};

function targetColor(cat) {
    if(cat === 'food') return 'bg-orange-500/20 text-orange-400 border border-orange-500/30';
    if(cat === 'medicine') return 'bg-red-500/20 text-red-400 border border-red-500/30';
    if(cat === 'logistics') return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
    return 'bg-gray-500/20 text-gray-400 border border-gray-500/30';
}

export default RequestCard;
