const User = require('../models/User');
const DoctorProfile = require('../models/DoctorProfile');
const PatientProfile = require('../models/PatientProfile');

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  const profile = req.user.role === 'doctor'
    ? await DoctorProfile.findOne({ user: req.user._id }).populate('department', 'name')
    : await PatientProfile.findOne({ user: req.user._id });

  res.json({ user, profile });
};

exports.updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const { name, phone, profilePic, bio, specialization, experience, fee, qualifications, dob, gender, bloodGroup, address, medicalHistory } = req.body;

  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (profilePic) user.profilePic = profilePic;

  await user.save();

  if (req.user.role === 'doctor') {
    let doctorProfile = await DoctorProfile.findOne({ user: req.user._id });
    if (!doctorProfile) {
      doctorProfile = new DoctorProfile({ user: req.user._id });
    }
    if (bio !== undefined) doctorProfile.bio = bio;
    if (specialization) doctorProfile.specialization = specialization;
    if (experience !== undefined) doctorProfile.experience = experience;
    if (fee !== undefined) doctorProfile.fee = fee;
    if (qualifications) doctorProfile.qualifications = qualifications;
    await doctorProfile.save();
    return res.json({ user, profile: doctorProfile });
  }

  if (req.user.role === 'patient') {
    let patientProfile = await PatientProfile.findOne({ user: req.user._id });
    if (!patientProfile) {
      patientProfile = new PatientProfile({ user: req.user._id });
    }
    if (dob) patientProfile.dob = dob;
    if (gender) patientProfile.gender = gender;
    if (bloodGroup) patientProfile.bloodGroup = bloodGroup;
    if (address) patientProfile.address = address;
    if (medicalHistory) patientProfile.medicalHistory = medicalHistory;
    await patientProfile.save();
    return res.json({ user, profile: patientProfile });
  }

  res.json({ user });
};
