const router = require('express').Router();
const { register, login, getMe, getAllVolunteers, resetPassword } = require('../controllers/authController');
const { auth, adminAuth } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/reset-password', resetPassword);
router.get('/me', auth, getMe);
router.get('/volunteers', adminAuth, getAllVolunteers);

module.exports = router;
