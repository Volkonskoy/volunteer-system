const Request = require('../models/Request');

const createRequest = async (req, res) => {
  try {
    const { title, description, category, priority } = req.body;
    const newRequest = new Request({
      title,
      description,
      category,
      priority,
      creator_id: req.user.id
    });
    const savedRequest = await newRequest.save();
    res.status(201).json(savedRequest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getRequests = async (req, res) => {
  try {
    const { category, priority, status } = req.query;
    let query = {};
    if (category) query.category = category;
    if (priority) query.priority = priority;
    if (status) query.status = status;

    const requests = await Request.find(query)
      .populate('creator_id', 'name')
      .populate('volunteer_id', 'name')
      .sort({ createdAt: -1 }); // newer first
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getRequestById = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate('creator_id', 'name')
      .populate('volunteer_id', 'name');
    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json(request);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateRequest = async (req, res) => {
  try {
    const updatedRequest = await Request.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedRequest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteRequest = async (req, res) => {
  try {
    await Request.findByIdAndDelete(req.params.id);
    res.json({ message: 'Request deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const claimRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.status !== 'open') return res.status(400).json({ message: 'Request is not open' });

    request.status = 'in progress';
    request.volunteer_id = req.user.id;
    await request.save();

    res.json(request);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const completeRequest = async (req, res) => {
  try {
     const request = await Request.findById(req.params.id);
     if (!request) return res.status(404).json({ message: 'Request not found' });
     
     // Only the assigned volunteer or an admin should complete
     if (request.volunteer_id && request.volunteer_id.toString() !== req.user.id && req.user.role !== 'Admin') {
         return res.status(403).json({ message: 'Not authorized to complete this request' });
     }

     request.status = 'completed';
     
     // Save photo url and comment if provided
     if (req.file) {
       request.report_photo_url = '/uploads/' + req.file.filename;
     }
     if (req.body.report_comment) {
       request.report_comment = req.body.report_comment;
     }

     await request.save();
     res.json(request);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getStats = async (req, res) => {
  try {
    // Aggregate by status
    const statuses = await Request.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);
    
    // Aggregate by category
    const categories = await Request.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);

    // Format for Recharts
    const statsData = {
      statuses: statuses.map(s => ({ name: s._id, value: s.count })),
      categories: categories.map(c => ({ name: c._id, value: c.count }))
    };

    res.json(statsData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createRequest,
  getRequests,
  getRequestById,
  updateRequest,
  deleteRequest,
  claimRequest,
  completeRequest,
  getStats
};
