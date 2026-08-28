const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Department = require('../models/Department');

exports.getAllUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json({ users });
};

exports.getAllAppointments = async (req, res) => {
  const appointments = await Appointment.find()
    .populate('patient', 'name email phone')
    .populate('doctor', 'name email phone')
    .sort({ date: 1, startTime: 1 });
  res.json({ appointments });
};

exports.createDepartment = async (req, res) => {
  const { name, description } = req.body;
  const department = await Department.create({ name, description });
  res.status(201).json({ department });
};

exports.getDepartments = async (req, res) => {
  const departments = await Department.find();
  res.json({ departments });
};
