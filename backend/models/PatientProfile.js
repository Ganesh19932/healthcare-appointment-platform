const mongoose = require('mongoose');

const patientProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  dob: Date,
  gender: { type: String, enum: ['male', 'female', 'other'] },
  bloodGroup: String,
  address: String,
  medicalHistory: { type: [String], default: [] }
});

module.exports = mongoose.model('PatientProfile', patientProfileSchema);
