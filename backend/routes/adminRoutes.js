const express = require('express');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { getAllUsers, getAllAppointments, createDepartment, getDepartments } = require('../controllers/adminController');
const router = express.Router();

router.use(protect);
router.use(authorizeRoles('admin'));
router.get('/users', getAllUsers);
router.get('/appointments', getAllAppointments);
router.post('/departments', createDepartment);
router.get('/departments', getDepartments);

module.exports = router;
