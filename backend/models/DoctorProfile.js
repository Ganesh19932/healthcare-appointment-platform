const mongoose = require('mongoose');

const doctorProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  specialization: { type: String, required: true, trim: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  experience: { type: Number, default: 0 },
  fee: { type: Number, default: 0 },
  bio: { type: String, trim: true },
  rating: { type: Number, default: 0 },
  qualifications: { type: [String], default: [] },
  availableSlots: [{
    dayOfWeek: { type: String, enum: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] },
    startTime: String,
    endTime: String,
    slotDuration: Number
  }]
});

module.exports = mongoose.model('DoctorProfile', doctorProfileSchema);
