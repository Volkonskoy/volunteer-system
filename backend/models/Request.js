const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['food', 'medicine', 'logistics'], 
    required: true 
  },
  priority: { 
    type: String, 
    enum: ['low', 'medium', 'high'], 
    default: 'medium' 
  },
  status: { 
    type: String, 
    enum: ['open', 'in progress', 'completed'], 
    default: 'open' 
  },
  report_photo_url: { type: String },
  report_comment: { type: String },
  creator_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  volunteer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Request', requestSchema);
