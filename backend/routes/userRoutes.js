const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getProfile, updateProfile } = require('../controllers/userController');
const router = express.Router();

router.use(protect);
router.get('/me', getProfile);
router.patch('/me', updateProfile);

module.exports = router;
