const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { User, Cart } = require('../models');
const generateToken = require('../utils/generateToken');
const sendEmail = require('../utils/sendEmail');
const config = require('../config/env');

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists', error: 'BAD_REQUEST' });
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Generate 6-digit OTP
    const verificationToken = Math.floor(100000 + Math.random() * 900000).toString();
    const verificationExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    const user = await User.create({ 
      name, 
      email, 
      password: hashedPassword, 
      phone,
      verification_token: verificationToken,
      verification_token_expires: verificationExpires
    });
    await Cart.create({ user_id: user.id }); // create empty cart for new user
    
    // Send verification email
    console.log(`\n📧 [DEV] Verification OTP code for ${email}: ${verificationToken}\n`);
    
    const emailHtml = `
      <h1>Welcome to Scentara, ${name}!</h1>
      <p>Thank you for registering. Please verify your email address by entering the following 6-digit code:</p>
      <h2 style="display:inline-block;padding:15px;background-color:#f4f4f4;color:#D4AF37;letter-spacing:5px;border-radius:5px;font-size:24px;">${verificationToken}</h2>
      <p>This code will expire in 10 minutes.</p>
    `;
    
    try {
      await sendEmail({
        to: user.email,
        subject: 'Scentara - Verify Your Email Address',
        html: emailHtml
      });
    } catch (emailError) {
      console.error('Failed to send verification email:', emailError);
      // We still return success as user is created, but log the error
    }

    res.status(201).json({ 
      success: true, 
      message: 'Registration successful. Please check your email to verify your account.', 
      data: { id: user.id, name: user.name, email: user.email, role: user.role } 
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials', error: 'UNAUTHORIZED' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials', error: 'UNAUTHORIZED' });
    }
    if (!user.is_verified) {
      return res.status(403).json({ success: false, message: 'Please verify your email address to log in.', error: 'UNVERIFIED' });
    }
    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    res.json({ success: true, message: 'Login successful', token, data: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    next(error);
  }
};

exports.getMe = async (req, res, next) => {
  try {
    res.json({ success: true, data: req.user });
  } catch (error) {
    next(error);
  }
};

exports.verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    
    // Find user by email and verification token
    const user = await User.findOne({ 
      where: { email, verification_token: otp } 
    });

    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid OTP or email address.' });
    }

    // Check if token has expired
    if (user.verification_token_expires < new Date()) {
      return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
    }

    // Update user
    user.is_verified = true;
    user.verification_token = null;
    user.verification_token_expires = null;
    await user.save();

    res.json({ success: true, message: 'Email verified successfully. You can now log in.' });
  } catch (error) {
    next(error);
  }
};
