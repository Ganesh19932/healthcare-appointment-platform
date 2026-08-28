const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Department = require('./models/Department');
const DoctorProfile = require('./models/DoctorProfile');
const PatientProfile = require('./models/PatientProfile');
const Appointment = require('./models/Appointment');
const connectDB = require('./config/db');

dotenv.config();

const seed = async () => {
  await connectDB();
  await Promise.all([
    User.deleteMany(),
    Department.deleteMany(),
    DoctorProfile.deleteMany(),
    PatientProfile.deleteMany(),
    Appointment.deleteMany()
  ]);

  const departments = await Department.create([
    { name: 'General Medicine', description: 'Primary care and general consultations.' },
    { name: 'Cardiology', description: 'Heart specialists and treatments.' },
    { name: 'Dermatology', description: 'Skin care and dermatology services.' }
  ]);

  const admin = await User.create({ name: 'Admin User', email: 'admin@example.com', password: 'Admin@1234', role: 'admin', isVerified: true });
  const doctor1 = await User.create({ name: 'Dr. Maya Patel', email: 'dr.maya@example.com', password: 'Doctor@123', role: 'doctor', phone: '555-0101', isVerified: true });
  const doctor2 = await User.create({ name: 'Dr. Aaron Smith', email: 'dr.aaron@example.com', password: 'Doctor@123', role: 'doctor', phone: '555-0102', isVerified: true });
  const patient1 = await User.create({ name: 'Ravi Kumar', email: 'ravi.kumar@example.com', password: 'Patient@123', role: 'patient', phone: '555-0201', isVerified: true });
  const patient2 = await User.create({ name: 'Priya Singh', email: 'priya.singh@example.com', password: 'Patient@123', role: 'patient', phone: '555-0202', isVerified: true });

  await DoctorProfile.create([
    {
      user: doctor1._id,
      specialization: 'General Physician',
      department: departments[0]._id,
      experience: 10,
      fee: 70,
      bio: 'Experienced general physician focused on family healthcare.',
      qualifications: ['MBBS', 'MD - General Medicine'],
      availableSlots: [
        { dayOfWeek: 'Monday', startTime: '09:00', endTime: '13:00', slotDuration: 30 },
        { dayOfWeek: 'Wednesday', startTime: '10:00', endTime: '14:00', slotDuration: 30 }
      ]
    },
    {
      user: doctor2._id,
      specialization: 'Dermatologist',
      department: departments[2]._id,
      experience: 7,
      fee: 85,
      bio: 'Compassionate dermatologist specializing in skin and hair care.',
      qualifications: ['MBBS', 'MD - Dermatology'],
      availableSlots: [
        { dayOfWeek: 'Tuesday', startTime: '11:00', endTime: '15:00', slotDuration: 30 },
        { dayOfWeek: 'Thursday', startTime: '09:00', endTime: '12:00', slotDuration: 30 }
      ]
    }
  ]);

  await PatientProfile.create([
    { user: patient1._id, dob: new Date('1992-06-16'), gender: 'male', bloodGroup: 'O+', address: '123 Health St', medicalHistory: ['Seasonal allergies'] },
    { user: patient2._id, dob: new Date('1988-11-08'), gender: 'female', bloodGroup: 'A+', address: '456 Wellness Ave', medicalHistory: ['Asthma'] }
  ]);

  await Appointment.create({
    patient: patient1._id,
    doctor: doctor1._id,
    date: new Date(new Date().setDate(new Date().getDate() + 3)),
    startTime: '10:00',
    endTime: '10:30',
    status: 'confirmed',
    reason: 'General checkup',
    fee: 70
  });

  await Appointment.create({
    patient: patient2._id,
    doctor: doctor2._id,
    date: new Date(new Date().setDate(new Date().getDate() + 5)),
    startTime: '11:30',
    endTime: '12:00',
    status: 'pending',
    reason: 'Skin rash review',
    fee: 85
  });

  console.log('Seed data created successfully.');
  process.exit(0);
};

seed().catch((error) => {
  console.error('Seed error:', error);
  process.exit(1);
});
