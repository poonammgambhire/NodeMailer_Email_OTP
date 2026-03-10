const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');

const router = express.Router();

// Store OTPs temporarily { email: { otp, expiry } }
const otpStore = {};

// ── Step 1: Send OTP to email ─────────────────────────
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  try {
    if (!email)
      return res.status(400).json({ message: 'Email is required' });

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: 'No account found with this email' });

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Store OTP
    otpStore[email] = { otp, expiry };

    // Send email
    await sendEmail(
      email,
      'Password Reset OTP',
      `Your OTP for password reset is: ${otp}\n\nThis code expires in 10 minutes.\n\nIf you did not request this, please ignore this email.`
    );

    console.log(`✅ OTP sent to ${email}: ${otp}`);

    res.status(200).json({ message: 'OTP sent to your email' });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── Step 2: Verify OTP ────────────────────────────────
router.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;

  try {
    if (!email || !otp)
      return res.status(400).json({ message: 'Email and OTP are required' });

    const record = otpStore[email];

    if (!record)
      return res.status(400).json({ message: 'OTP not found. Please request a new one' });

    if (Date.now() > record.expiry) {
      delete otpStore[email];
      return res.status(400).json({ message: 'OTP has expired. Please request a new one' });
    }

    if (record.otp !== otp.toString())
      return res.status(400).json({ message: 'Invalid OTP. Please try again' });

    // OTP verified — mark as verified but don't delete yet
    otpStore[email].verified = true;

    res.status(200).json({ message: 'OTP verified successfully' });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── Step 3: Reset Password ────────────────────────────
router.post('/reset-password', async (req, res) => {
  const { email, otp, newPassword } = req.body;

  try {
    if (!email || !otp || !newPassword)
      return res.status(400).json({ message: 'All fields are required' });

    if (newPassword.length < 6)
      return res.status(400).json({ message: 'Password must be at least 6 characters' });

    const record = otpStore[email];

    if (!record || !record.verified)
      return res.status(400).json({ message: 'Please verify OTP first' });

    if (Date.now() > record.expiry) {
      delete otpStore[email];
      return res.status(400).json({ message: 'Session expired. Please start again' });
    }

    if (record.otp !== otp.toString())
      return res.status(400).json({ message: 'Invalid OTP' });

    // Hash new password
    const hashed = await bcrypt.hash(newPassword, 10);

    // Update password in database
    await User.findOneAndUpdate(
      { email },
      { password: hashed },
      { new: true }
    );

    // Clear OTP from store
    delete otpStore[email];

    console.log(`✅ Password updated for ${email}`);

    res.status(200).json({ message: 'Password updated successfully' });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;