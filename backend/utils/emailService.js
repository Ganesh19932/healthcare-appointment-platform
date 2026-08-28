const nodemailer = require('nodemailer');

const hasSmtpConfig = Boolean(process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS);
const transporter = hasSmtpConfig
  ? nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT || 587),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })
  : null;

const sendMailSafely = async (email, subject, message) => {
  if (!transporter) {
    console.log(`[EmailMock] To: ${email} | Subject: ${subject} | Message: ${message}`);
    return;
  }

  const url = `${process.env.CLIENT_URL || 'http://localhost:3000'}`;
  await transporter.sendMail({
    from: process.env.EMAIL_FROM || 'Healthcare Platform <no-reply@example.com>',
    to: email,
    subject,
    html: `<p>${message} <a href="${url}">${url}</a></p>`
  });
};

exports.sendVerificationEmail = async (email, token) => {
  const url = `${process.env.CLIENT_URL || 'http://localhost:3000'}/verify/${token}`;
  await sendMailSafely(email, 'Verify your email', `Please verify your email by clicking <a href="${url}">here</a>.`);
};

exports.sendResetEmail = async (email, token) => {
  const url = `${process.env.CLIENT_URL || 'http://localhost:3000'}/reset-password/${token}`;
  await sendMailSafely(email, 'Reset your password', `Reset your password by clicking <a href="${url}">here</a>.`);
};
