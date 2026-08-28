const express = require('express');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { getDoctors, getDoctorProfile, updateDoctorAvailability, getDoctorAvailability } = require('../controllers/doctorController');
const router = express.Router();

router.get('/', getDoctors);
router.get('/me/availability', protect, authorizeRoles('doctor'), getDoctorAvailability);
router.patch('/me/availability', protect, authorizeRoles('doctor'), updateDoctorAvailability);
router.get('/:id', getDoctorProfile);
router.get('/:id/availability', protect, authorizeRoles('doctor'), getDoctorAvailability);
router.patch('/:id/availability', protect, authorizeRoles('doctor'), updateDoctorAvailability);

module.exports = router;
