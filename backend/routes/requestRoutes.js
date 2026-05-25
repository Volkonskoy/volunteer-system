const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir)
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_'))
  }
});
const upload = multer({ storage: storage });

const {
  createRequest,
  getRequests,
  getRequestById,
  updateRequest,
  deleteRequest,
  claimRequest,
  completeRequest,
  getStats
} = require('../controllers/requestController');
const { auth, adminAuth } = require('../middleware/auth');

// Admin only stats route
router.get('/stats', adminAuth, getStats);

// Public to all authenticated users
router.get('/', auth, getRequests);
router.get('/:id', auth, getRequestById);

// Admin only routes
router.post('/', adminAuth, createRequest);
router.put('/:id', adminAuth, updateRequest);
router.delete('/:id', adminAuth, deleteRequest);

// Volunteer/Admin actions
router.put('/:id/claim', auth, claimRequest);
// Handle file upload named 'photo'
router.put('/:id/complete', auth, upload.single('photo'), completeRequest);

module.exports = router;
