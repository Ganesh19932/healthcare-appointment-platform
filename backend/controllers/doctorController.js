const User = require('../models/User');
const DoctorProfile = require('../models/DoctorProfile');

exports.getDoctors = async (req, res) => {
  const filters = {};
  if (req.query.specialization) filters.specialization = req.query.specialization;
  if (req.query.name) filters['user.name'] = new RegExp(req.query.name, 'i');

  const doctors = await DoctorProfile.find(filters)
    .populate('user', 'name email phone profilePic')
    .populate('department', 'name');

  res.json({ doctors });
};

exports.getDoctorProfile = async (req, res) => {
  const doctor = await DoctorProfile.findOne({ user: req.params.id })
    .populate('user', 'name email phone profilePic')
    .populate('department', 'name');
  if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
  res.json({ doctor });
};

exports.getDoctorAvailability = async (req, res) => {
  const userId = req.params.id === 'me' || !req.params.id ? req.user._id : req.params.id;
  const doctorProfile = await DoctorProfile.findOne({ user: userId });
  if (!doctorProfile) return res.status(404).json({ message: 'Doctor profile not found' });
  if (doctorProfile.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  res.json({ availableSlots: doctorProfile.availableSlots });
};

exports.updateDoctorAvailability = async (req, res) => {
  const doctorProfile = await DoctorProfile.findOne({ user: req.params.id });
  if (!doctorProfile) return res.status(404).json({ message: 'Doctor profile not found' });
  if (doctorProfile.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  doctorProfile.availableSlots = req.body.availableSlots;
  await doctorProfile.save();
  res.json({ doctorProfile });
};
