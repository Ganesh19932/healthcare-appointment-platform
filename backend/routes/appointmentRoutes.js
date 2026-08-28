const express = require('express');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { bookAppointment, getAppointments, updateAppointmentStatus, rescheduleAppointment, cancelAppointment } = require('../controllers/appointmentController');
const router = express.Router();

router.use(protect);
router.post('/', authorizeRoles('patient'), bookAppointment);
router.get('/', getAppointments);
router.patch('/:id/status', authorizeRoles('doctor','admin'), updateAppointmentStatus);
router.patch('/:id/reschedule', authorizeRoles('patient'), rescheduleAppointment);
router.delete('/:id', authorizeRoles('patient','doctor','admin'), cancelAppointment);

module.exports = router;
