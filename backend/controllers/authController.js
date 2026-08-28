const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendVerificationEmail, sendResetEmail } = require('../utils/emailService');

const normalizeEmail = (email = '') => email.trim().toLowerCase();
const isLocalDevelopment = () => process.env.NODE_ENV !== 'production' || process.env.AUTO_VERIFY_LOCAL === 'true';

const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

exports.registerUser = async (req, res) => {
  const { name, email, password, role, phone } = req.body;
  const normalizedEmail = normalizeEmail(email);

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    return res.status(400).json({ message: 'Email already in use' });
  }

  const autoVerifyLocal = isLocalDevelopment();
  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
    role,
    phone,
    isVerified: autoVerifyLocal
  });

  const verificationToken = crypto.randomBytes(32).toString('hex');
  user.emailVerificationToken = verificationToken;
  user.emailVerificationExpiry = Date.now() + 24 * 60 * 60 * 1000;
  await user.save();

  await sendVerificationEmail(user.email, verificationToken);

  res.status(201).json({
    message: autoVerifyLocal
      ? 'User registered successfully. You can log in immediately in local development.'
      : 'User registered successfully. Verify your email to activate the account.',
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = normalizeEmail(email);
  const user = await User.findOne({ email: normalizedEmail });

  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const localAuthBypass = isLocalDevelopment();
  if (!user.isVerified && !localAuthBypass) {
    return res.status(403).json({ message: 'Please verify your email before logging in' });
  }

  res.json({
    token: generateToken(user),
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
};

exports.verifyEmail = async (req, res) => {
  const token = req.params.token;
  const user = await User.findOne({
    emailVerificationToken: token,
    emailVerificationExpiry: { $gt: Date.now() }
  });

  if (!user) {
    return res.status(400).json({ message: 'Invalid or expired verification token' });
  }

  user.isVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpiry = undefined;
  await user.save();

  res.json({ message: 'Email verified successfully. You can now log in.' });
};

exports.requestPasswordReset = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: 'User not found' });

  const resetToken = crypto.randomBytes(32).toString('hex');
  user.resetToken = resetToken;
  user.resetTokenExpiry = Date.now() + 60 * 60 * 1000;
  await user.save();

  await sendResetEmail(user.email, resetToken);
  res.json({ message: 'Password reset link sent to email' });
};

exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  const user = await User.findOne({ resetToken: token, resetTokenExpiry: { $gt: Date.now() } });
  if (!user) return res.status(400).json({ message: 'Invalid or expired reset token' });

  user.password = password;
  user.resetToken = undefined;
  user.resetTokenExpiry = undefined;
  await user.save();

  res.json({ message: 'Password reset successful' });
};
