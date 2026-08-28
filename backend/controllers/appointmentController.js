const Appointment = require('../models/Appointment');
const DoctorProfile = require('../models/DoctorProfile');
const { getIo } = require('../socket');

exports.bookAppointment = async (req, res) => {
  const { doctorId, date, startTime, endTime, reason, fee } = req.body;
  const appointmentDate = new Date(date);
  const conflict = await Appointment.findOne({ doctor: doctorId, date: appointmentDate, startTime });
  if (conflict) {
    return res.status(409).json({ message: 'Selected time slot is already booked' });
  }

  const appointment = await Appointment.create({
    patient: req.user._id,
    doctor: doctorId,
    date: appointmentDate,
    startTime,
    endTime,
    reason,
    fee,
    status: 'pending'
  });

  const io = getIo();
  if (io) {
    io.to(doctorId.toString()).emit('notification', { message: 'New appointment request received', appointmentId: appointment._id });
  }
  res.status(201).json({ appointment });
};

exports.getAppointments = async (req, res) => {
  const query = {};
  if (req.user.role === 'patient') query.patient = req.user._id;
  if (req.user.role === 'doctor') query.doctor = req.user._id;

  const appointments = await Appointment.find(query)
    .populate('patient', 'name email phone')
    .populate('doctor', 'name email phone')
    .sort({ date: 1, startTime: 1 });

  res.json({ appointments });
};

exports.updateAppointmentStatus = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

  if (req.user.role === 'doctor' && appointment.doctor.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  appointment.status = req.body.status;
  if (req.body.notes) appointment.notes = req.body.notes;
  await appointment.save();

  const io = getIo();
  if (io) {
    io.to(appointment.patient.toString()).emit('notification', { message: `Appointment ${appointment.status}` });
  }
  res.json({ appointment });
};

exports.rescheduleAppointment = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

  if (req.user.role !== 'patient' || appointment.patient.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  if (appointment.status === 'cancelled') {
    return res.status(400).json({ message: 'Cannot reschedule a cancelled appointment' });
  }

  const { date, startTime, endTime } = req.body;
  const appointmentDate = new Date(date);
  const conflict = await Appointment.findOne({
    doctor: appointment.doctor,
    date: appointmentDate,
    startTime,
    _id: { $ne: appointment._id }
  });
  if (conflict) {
    return res.status(409).json({ message: 'Selected time slot is already booked' });
  }

  appointment.date = appointmentDate;
  appointment.startTime = startTime;
  appointment.endTime = endTime;
  appointment.status = 'pending';
  await appointment.save();

  const io = getIo();
  if (io) {
    io.to(appointment.doctor.toString()).emit('notification', { message: 'Appointment rescheduled request received', appointmentId: appointment._id });
  }
  res.json({ appointment });
};

exports.cancelAppointment = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

  if (req.user.role === 'patient' && appointment.patient.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  appointment.status = 'cancelled';
  await appointment.save();
  res.json({ message: 'Appointment cancelled' });
};
